const request = require('request');
const { Client } = require("@microsoft/microsoft-graph-client");
const apm = require('../../../middleware/apm');
const speakeasy = require('speakeasy');
const crypto = require('crypto');
const qs = require('qs');
const axios = require('axios');
let config = require('../../../config/config.json');
let pathwaysAdminDBModel = require('../../../db_models/pathways-admin/pathwaysAdmin.model');
const keycloakClient = require('../../../keycloak/client/keycloak.client');
const env = require('../../../config/env');
const keycloakConfig = config[env].keycloak;
let emailConfig = config[env].email;
const pathwaysAdminDBController = require('../../../db_models/pathways-admin/pathwaysAdmin.model');
const validateInputDetails = require('../validations/pathways-admin-login.validation');

function pathwaysAdmin() {

    this.pathwaysAdminLogin = async (req, res) => {
        const data = req.body;
        console.log("Body ", data);
        try {
            request.post(keycloakConfig.base_url + keycloakConfig.pathwaysAdminUserAccessTokenURL,
                {
                    rejectUnauthorized: false,
                    // headers: {
                    //     // Authorization: keycloakConfig.youthhubPortalAuth
                    // },
                    form:
                    {
                        username: data.username,
                        password: data.password,
                        grant_type: 'password',
                        client_id: keycloakConfig.pathways_admin_client_id,
                        client_secret: keycloakConfig.pathways_admin_client_secret
                    }
                },
                async function (error, response, body) {
                    console.log("response ", response);
                    console.log("error ", error);
                    if (!error && response.statusCode === 200) {
                        let finalResponse = {
                            "statusCode": 200,
                            "message": "Admin logged in successfully",
                            "accessToken": 'Bearer ' + JSON.parse(body).access_token
                        }
                        res.send(finalResponse);
                    } else {
                        let errObject = {
                            "statusCode": 500,
                            "message": "Invalid user credentials",
                            "error": error
                        }
                        res.status(500);
                        res.send(errObject);
                        //apm.captureError(errObject);
                    }
                });
        } catch (err) {
            res.status(500);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.sendOTPEmail = async (req, res) => {
        const body = req.body.username;
        try {
            let dbresult = await pathwaysAdminDBController.getPathwaysAdminProfileDetailsDB(body);
            console.log('dbresult emailid', dbresult.data[0]);
            if (dbresult.data[0] !== undefined) {
                const otp = speakeasy.totp({
                    secret: speakeasy.generateSecret({ length: 20 }).base32,
                    digits: 4,
                    algorithm: "sha1",
                    step: 60
                });
                const expiresAt = Date.now() + 60000;
                req.session.otp = otp;
                req.session.expiresAt = expiresAt;
                let accesstoken = await sendEmailAccessToken();
                let dataObj = {
                    body: body,
                    otp: otp,
                    expiresAt: expiresAt
                }
                console.log("otp is ", dataObj);
                let data = encryptOTP(dataObj);
                const client = Client.init({
                    authProvider: (done) => {
                        done(null, accesstoken);
                    }
                });
                const message = {
                    subject: 'Forgot your password OTP',
                    toRecipients: [
                        {
                            emailAddress: {
                                address: body
                            }
                        }
                    ],
                    body: {
                        contentType: "html",
                        content: `<html><body> Hey there!  <br /> <br />Please use this OTP ${otp} to reset your password.
                    <br /> <br />Thanks!</body></html>`
                    }
                };

                client.api(`/users/${emailConfig.userId}/sendMail`)
                    .post({ message })
                    .then((response) => {
                        res.send({ "statusCode": 200, "message": "Email sent successfully!", "data": data });
                    })
                    .catch((error) => {
                        res.send({ "statusCode": 400, "message": "Error sending email:" });
                    });
            } else {
                let errObj = { "statusCode": 400, "message": "Admin details does not exist" };
                res.status(400);
                res.send(errObj);
            }
        } catch (err) {
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.verifyOTP = async (req, res) => {
        let data = decryptOTP(req.body.data);
        const otpFromSession = data.otp;
        const expiresAt = data.expiresAt;
        let userName = req.body.userName;
        const mobileNumber = data.body;
        const otpFromUser = req.body.enteredOtp;
        try {
            if (expiresAt > Date.now()) {
                if (otpFromUser == otpFromSession && userName == mobileNumber) {
                    res.send({ "statusCode": 200, "message": "OTP validated" });
                } else {
                    res.send({ "statusCode": 400, "message": "Invalid OTP" });
                }
            } else {
                res.send({ "statusCode": 400, "message": "OTP Expired" });
            }
        } catch (err) {
            res.send(err);
        }
    }

    this.resetPassword = async (req, res) => {
        const body = req.body;
        console.log('body: ', body);
        let email = req.body.userId;
        let response;
        try {
            let dbresult = await pathwaysAdminDBController.getPathwaysAdminProfileDetailsDB(email);
            //let emailId = dbresult.data[0].admin_email_id;
            console.log('dbresult emailid', dbresult.data[0]);
            if (dbresult.data[0] !== undefined) {
                response = await keycloakClient.resetPathwayAdminPasswordKC(body);
                res.status(response.statusCode);
                res.send(response);
            } else {
                let errObj = { "statusCode": 400, "message": "Admin details does not exist" };
                res.status(400);
                res.send(errObj);
            }

        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    const sendEmailAccessToken = async () => {
        try {
            const APP_ID = emailConfig.appId;
            const APP_SECERET = emailConfig.appSecret;
            const TOKEN_ENDPOINT = emailConfig.tokenEndpoint;
            const MS_GRAPH_SCOPE = emailConfig.msGraphScope;
            const postData = {
                client_id: APP_ID,
                scope: MS_GRAPH_SCOPE,
                client_secret: APP_SECERET,
                grant_type: 'client_credentials'
            };
            axios.defaults.headers.post['Content-Type'] = 'application/x-www-form-urlencoded';
            let result = await axios.post(TOKEN_ENDPOINT, qs.stringify(postData));
            let token = result.data.access_token;
            return token;
        } catch (err) {
            throw err;
        }
    }

    const encryptOTP = (data) => {

        const key = 'mysecretkey';
        const json = JSON.stringify(data);
        const cipher = crypto.createCipher('aes-256-cbc', key);
        let encrypted = cipher.update(json, 'utf8', 'hex');
        encrypted += cipher.final('hex');
        return encrypted;
    }

    const decryptOTP = (data) => {
        const key = 'mysecretkey';
        const decipher = crypto.createDecipher('aes-256-cbc', key);
        let decrypted = decipher.update(data, 'hex', 'utf8');
        decrypted += decipher.final('utf8');
        const decryptedObj = JSON.parse(decrypted);
        return decryptedObj;

    }

    this.getPathwaysAdminProfileDetails = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysAdminProfileDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysAdminDBController.getPathwaysAdminProfileDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updatePathwaysAdminProfileDetails = async (req, res) => {
        const body = req.body;
        let user_id = req.body.user_id;
        console.log('body: ' + body);
        console.log('user_id: ' + user_id);
        try {
            let validation = await validateInputDetails.updatePathwaysAdminProfileDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysAdminDBController.updatePathwaysAdminProfileDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new pathwaysAdmin();
