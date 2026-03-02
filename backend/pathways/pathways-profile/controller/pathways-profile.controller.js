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
const pathwaysDBController = require('../../../db_models/pathways/pathways.model');
const validateInputDetails = require('../validations/pathways-profile.validation');

const { BlobServiceClient } = require('@azure/storage-blob');
const { parseAsync } = require('json2csv');

//Azure configuration
const AZURE_STORAGE_CONNECTION_STRING = config[env].AZURE_STORAGE_CONNECTION_STRING;
const uploadOptions = { bufferSize: 4 * 1024 * 1024, maxBuffers: 20 };

if (!AZURE_STORAGE_CONNECTION_STRING) {
    throw Error('Azure Storage Connection string not found');
}

const blobServiceClient = BlobServiceClient.fromConnectionString(
    AZURE_STORAGE_CONNECTION_STRING
);

const containerName = config[env].CONTAINER_NAME;
const containerClient = blobServiceClient.getContainerClient(containerName);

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
        //let userId = await pathwaysDBController.getPathwaysProfileDetailsDB(body);
        //console.log("userId: ", userId);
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

    const verifyOtp = async (body, mobileNumber, otpFromSession, expiresAt) => {
        let userName = body.userName;
        console.log("userName", userName);
        console.log("mobileNumber", mobileNumber);
        const otpFromUser = body.enteredOtp;
        try {
            if (expiresAt > Date.now()) {
                if (otpFromUser == otpFromSession && userName == mobileNumber) {
                    return { "statusCode": 200, "message": "OTP validated" };
                } else {
                    return { "statusCode": 400, "message": "Invalid OTP" };
                }
            } else {
                return { "statusCode": 400, "message": "OTP Expired" };
            }
        } catch (err) {
            console.log("Error verify otp====>", err);
        }
    }

    this.getPathwaysProfileDetails = async (req, res) => {
        const body = req.body.user_id;
        console.log('body: ' + body);
        try {
            let validation = await validateInputDetails.getPathwaysProfileDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.getPathwaysProfileDetailsDB(body);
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

    this.createPathwaysProfileDetails = async (req, res) => {
        const body = req.body;
        let user_id = req.body.user_id;
        console.log('body: ' + body);
        console.log('user_id: ' + user_id);
        try {
            let validation = await validateInputDetails.createPathwaysProfileDetailsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysDBController.createPathwaysProfileDetailsDB(body, user_id);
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

    this.uploadAttachments = async (req, res) => {
        try {
            const file = req.file;
  
            // Check if file exists
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No attachment uploaded" });
            }
            // let userName = req.body.user_id;
            // console.log("userName----------------", userName);
            const timestamp = Date.now();
            const blobFileName = `Pathway-Admin-${timestamp}-${req.file.originalname}`;
            console.log("blobName------------------", blobFileName);
            const filePath = file.path;
            //console.log("filePath------------------", filePath);
            const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
            //console.log("blockBlobClientFile------------------", blockBlobClientFile);
            await blockBlobClientFile.uploadFile(filePath);
            const blobURL = blockBlobClientFile.url;
            console.log("Blob URL after upload: ", blobURL);
            //const blobURLDB = await adminDBController.blobURLforattchment(userName, blobURL);
            //console.log("blobURLDB--------------", blobURLDB);
            if(blobURL){
                return res.status(200).send({ statusCode: 200, message: "Attchment uploaded", URL: blobURL })
            }
            fs.unlinkSync(filePath);
            //apm.captureError(blobURLDB);
            

        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.deleteAttachments = async (req, res) => {
        try {
            let fileURL = req.query.fileURL;
            console.log('fileURL: ' + fileURL);
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            let fileName = await getLastItem(fileURL);
            console.log('filename-------------------', fileName);
            let blockBlobClient = containerClient.getBlockBlobClient(fileName);
            const azureResponse = await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
            console.log("azureresponse------------", azureResponse);
            let resultObj = { statusCode: 200, message: `Attachment URL deleted from azure` }
            res.send(resultObj);
            //apm.captureError(resultObj);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new pathways();
