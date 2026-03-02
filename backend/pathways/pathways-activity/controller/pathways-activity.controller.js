const request = require('request');
const { Client } = require("@microsoft/microsoft-graph-client");
const apm = require('../../../middleware/apm');
const speakeasy = require('speakeasy');
const crypto = require('crypto');
const qs = require('qs');
const axios = require('axios');
let config = require('../../../config/config.json');
const keycloakClient = require('../../../keycloak/client/keycloak.client');
const env = require('../../../config/env');
const keycloakConfig = config[env].keycloak;
let emailConfig = config[env].email;
const pathwaysDBController = require('../../../db_models/pathways/pathways-activity.model');
const validateInputDetails = require('../validations/pathways-activity.validation');

function pathways() {

    this.pathwaysUserSignup = async (req, res) => {
        const body = req.body;
        let username = req.body.userName;
        let password = req.body.password;
        console.log("body====> ", body);
        
        try {
                
                let result = await keycloakClient.createUserPathways(username, password);
                await pathwaysDBController.userProfileDetails(username);
                let access_token = await keycloakClient.existingPathwaysUserToken(username, password);
                result.access_token = access_token.message.accessToken;
                res.status(result.statusCode);
                res.send(result);
        } catch (err) {
            console.log("Error creating====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.checkUserKeycloak = async (req, res) => {
        const body = req.body.userId;
        console.log('userId: ' + body);
        let userId = await pathwaysDBController.getPathwaysProfileDetailsDB(body);
        console.log("userId: ", userId);
        try {
            let result = await keycloakClient.existingPathwaysUser(body);
            res.status(result.statusCode);
            res.send(result);
    
        } catch (err) {
            console.log("Error existing====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.sendOtp = async (req, res) => {
        const body = req.params.userId;
        console.log("userId-----------------senotp", body);
        try {
            console.log("body", typeof (body), body.match(/^\d{10}$/));
            if (body.match(/^\d{10}$/) == null) {
                let err = { "statusCode": 400, "message": "Invalid userId" };
                res.send(err);
            }
            
            const otp = speakeasy.totp({
                secret: speakeasy.generateSecret({ length: 20 }).base32,
                digits: 4,
                algorithm: "sha1",
                step: 60 
            });
            const expiresAt = Date.now() + 60000; 
            req.session.otp = otp;
            req.session.expiresAt = expiresAt;
            console.log("send otp====>", otp);
            console.log("sendotp expires===>", expiresAt, req.session.expiresAt);
            let result = await keycloakClient.sendOtp(body, otp);
            let dataObj = {
                body: body,
                otp: otp,
                expiresAt: expiresAt
            }
            result.data = encryptOTP(dataObj);
            res.status(result.statusCode);
            res.send(result);
        } catch (err) {
            console.log("Error in dend otp====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.pathwaysUserLogin = async (req, res) => {
        const body = req.body;
        let username = body.userName;
        let password = body.password;
         
        try {
                userId = await pathwaysDBController.getPathwaysProfileDetailsDB(username);
                if (userId.data == 0) {
                    await pathwaysDBController.userProfileDetails(username);
                    userId = await pathwaysDBController.getPathwaysProfileDetailsDB(username);
                }   
                console.log("userId", userId);
                let result = await keycloakClient.existingPathwaysUserToken(username, password);
                res.status(result.statusCode);
                res.send(result);
        } catch (err) {
            console.log("Error existing====>", err);
            res.status(err.statusCode);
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
        let username = req.body.userId;
        let response;
        try {
            let dbresult = await pathwaysDBController.getPathwaysProfileDetailsDB(username);
            //let emailId = dbresult.data[0].admin_email_id;
            console.log('dbresult username', dbresult.data[0]);
            if (dbresult.data[0] !== undefined) {
                response = await keycloakClient.resetPathwayUserPasswordKC(body);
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

    this.getPathwaysActivityDetails = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysActivityDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.getPathwaysActivityDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.updateActivityStatus = async (req, res) => {
        const body = req.body;
        let user_id = req.body.user_id;
        console.log('body: ' + body);
        console.log('user_id: ' + user_id);
        try {
            let validation = await validateInputDetails.updateActivityStatusDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.updateActivityStatusDetailsDB(body, user_id);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.updatePathwaysProfileDetails = async (req, res) => {
        const body = req.body;
        let user_id = req.body.user_id;
        console.log('body: ' + body);
        console.log('user_id: ' + user_id);
        try {
            let validation = await validateInputDetails.updatePathwaysProfileDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.updatePathwaysProfileDetailsDB(body, user_id);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.getPathwaysSummaryAssigned = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysSummaryAssignedValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.getPathwaysSummaryAssignedDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.getPathwaysSummaryInprogress = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysSummaryInprogressValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.getPathwaysSummaryInprogressDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.getPathwaysSummaryCompleted = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysSummaryCompletedValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.getPathwaysSummaryCompletedDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.getPathwaysSummary = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysSummaryValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.getPathwaysSummaryDetailsDB(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }



      this.getPathwaysById = async (req, res) => {
        const pathwayId = req.params.pathwayId;
        const user_id = req.body.user_id;
    
        try {
          let validation =
            await validateInputDetails.getPathwaysDetailsByIdValidation(user_id);
    
          if (validation.error) {
            res.status(400);
            res.send({
              statusCode: 400,
              message: validation.error.details[0].message,
            });
          } else {
            const response = await pathwaysDBController.getPathwaysDetailsById(pathwayId);
            res.status(response.statusCode);
            res.send(response);
          }
        } catch (err) {
          console.log("err====>", err);
          res.status(err.statusCode);
          res.send(err);
          //apm.captureError(err);
        }
      };
}

module.exports = new pathways();
