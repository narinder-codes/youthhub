require('isomorphic-fetch');
const axios = require('axios');
const qs = require('qs');
const { Client } = require("@microsoft/microsoft-graph-client");
const apm = require('../../../middleware/apm');
let config = require('../../../config/config.json');
const env = require('../../../config/env');
let emailConfig = config[env].email;
const validateInputDetails = require('../validations/admin-notifications.validation');
const adminDBController = require('../../../db_models/admin/admin-notifications.model');
const { BlobServiceClient } = require('@azure/storage-blob');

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


function user() {

    //email for document verification
    this.adminSendEmail = async (req, res) => {
        let user_id = req.body.user_id;
        console.log('user_id', user_id);
        try {
            let accesstoken = await sendEmailAccessToken();
            const client = Client.init({
                authProvider: (done) => {
                    done(null, accesstoken);
                }
            });
             // List of recipients
            const recipients = [
                { emailAddress: { address: 'abc@gmail.com' } },
                { emailAddress: { address: 'abc@gmail.com' } },
                // Add more recipients as needed
                //we will get recepients list from db
            ];

            let content_message = `<html><body> Exciting News: Unleash the Power of Productivity with Our Latest App 
            Update! 🚀 Experience seamless navigation, enhanced features, and 
            a sleek new design. Upgrade now for an unparalleled user experience! 
            <br /> <br />Warm regards,
            <br /> <br />Admin user</body></html>`

        // Loop through recipients and send emails
        for (const recipient of recipients) {
            const message = {
                subject: `Latest Update`,
                toRecipients: [recipient],
                body: {
                    contentType: "html",
                    content: content_message
                }
            };

            try {
                // Send the email using the sendMail method
                await client.api(`/users/${emailConfig.userId}/sendMail`).post({ message });
            } catch (error) {
                //apm.captureError(error);
            }
        }

        res.send({ "statusCode": 200, "message": "Emails sent successfully!" });
                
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
            throw err
        }
    }

    this.getNotifications = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getNotificationsValidation(body);
             console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await adminDBController.getNotificationsDetails(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.adminNotifications = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.adminNotificationsValidation(body);
             console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await adminDBController.adminNotificationsDetails(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.uploadAdminAttachments = async (req, res) => {
        try {
            const file = req.file;
  
            // Check if file exists
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No attachment uploaded" });
            }
            let userName = req.body.user_id;
            console.log("userName----------------", userName);
            //const timestamp = Date.now();
            const blobFileName = `Admin-${req.file.originalname}`;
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

    this.deleteAdminAttachments = async (req, res) => {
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

    this.getPageRoutes = async (req, res) => {
        const body = req.body.user_id;
        const service = req.query.service;
        console.log('service', service);
        try {
            let validation = await validateInputDetails.getPageRoutesValidation(body);
             console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await adminDBController.getPageRoutesDetails(service);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

}

module.exports = new user();
