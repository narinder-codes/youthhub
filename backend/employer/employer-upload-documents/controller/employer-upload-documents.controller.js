const path = require('path');
const { Readable } = require("stream");
const { BlobServiceClient } = require('@azure/storage-blob');
const profileDbController = require('../../../db_models/employer/employer-profile.model');
const emailDbController = require('../../../db_models/employer/email.model');

const apm = require('../../../middleware/apm');
const fs = require('fs'); 
let config = require('../../../config/config.json');
const env = require('../../../config/env');

const empUploadDocsModel = require('../../../db_models/employer/employer-upload-documents.model');
const validateInputDetails = require('../../employer-upload-documents/validations/employer-upload-documents.validation');
 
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
   

    this.employerUploadDocsImage = async (req, res) => {
        try {

            const file = req.file;
            let status = req.query.status;
  
             
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No file uploaded" });
            }
            let userName = req.body.user_id;
            const contentType = req.file.mimetype;
            const timestamp = Date.now(); 
            console.log(timestamp);
            const blobFileName = `${req.file.originalname}`; 
            const newContentType = contentType;
            const blobClient = containerClient.getBlobClient(blobFileName);
            
            async function updateContentType() {
                try {
                 
                const blobProperties = await blobClient.getProperties();
             
                blobProperties.contentType = newContentType;
             
                await blobClient.setHTTPHeaders({ blobHTTPHeaders: blobProperties });
            
                console.log(`Content-Type for blob "${blobFileName}" updated to "${newContentType}"`);
                } catch (error) {
                console.error("Error updating Content-Type:", error);
                }
            }
            
            updateContentType();
            const filePath = file.path;
            console.log("filePath------------------", filePath);
            const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
            console.log("blockBlobClientFile------------------", blockBlobClientFile);
            await blockBlobClientFile.uploadFile(filePath);
            const blobURL = blockBlobClientFile.url;
            console.log("Blob URL after upload: ", blobURL);
            const blobURLDB = await empUploadDocsModel.blobURLforEmpDocsUpload(userName, blobURL, status);
            console.log("blobURLDB--------------", blobURLDB);
            await emailDbController.updateVerificationStatus(userName);
            res.status(blobURLDB.statusCode);
            res.send(blobURLDB);
            fs.unlinkSync(filePath); 

        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getEmpUploadDocsImage = async (req, res) => {
        const body = req.body.user_id; 
        try {
            let validation = await validateInputDetails.getEmployerUploadDocsValidation(body);
            
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                 
            } else {
                const response = await empUploadDocsModel.getBlobURLforEmployerDocsUpload(body);
                 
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

    this.deleteEmpUploadDocsImage = async (req, res) => {
        try {
            let userName = req.body.user_id;
            let employer_account_login_id = req.body.user_id;
            let file_name = req.query.fileName;
            let imageURL;
            const body = req.body;
             
            const params = req.query;
             console.log("delete username=====>", userName);
            let blobURL = await empUploadDocsModel.getBlobURLforEmployerDocsUpload(userName);
             
            switch (file_name) {
                case 'pan':
                    imageURL = blobURL.data[0].employer_pan_card_image;
                    break;
                case 'telephone':
                    imageURL = blobURL.data[0].employer_telephone_bill;
                    break;
                case 'logo':
                    imageURL = blobURL.data[0].employer_company_logo;
                    break;
            }
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            let fileName = await getLastItem(imageURL); 
            let blockBlobClient = containerClient.getBlockBlobClient(fileName);
            const azureResponse = await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
            console.log(azureResponse);
            let resultObj = { statusCode: 200, message: `${file_name} Image URL deleted from azure` }
            await empUploadDocsModel.deleteBlobURLforEmployerDocsUpload(userName, employer_account_login_id, file_name);
            await profileDbController.employerProfilePercentage(body, params);
            res.send(resultObj);
            
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    
    this.updateEmpUploadDocsImage = async (req, res) => {
        try {
            const userName = req.body.user_id;
            let employer_account_login_id = req.body.user_id;
            let file_name = req.query.fileName;
            let imageURL;
             
            let blobURL = await empUploadDocsModel.getBlobURLforEmployerDocsUpload(userName);
            switch (file_name) {
                case 'pan':
                    imageURL = blobURL.data[0].employer_pan_card_image;
                    break;
                case 'telephone':
                    imageURL = blobURL.data[0].employer_telephone_bill;
                    break;
                case 'logo':
                    imageURL = blobURL.data[0].employer_company_logo;
                    break;
            }
             
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            let fileName = await getLastItem(imageURL);
            console.log('fileName', fileName);
            let blockBlobClient = containerClient.getBlockBlobClient(fileName);
            await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
            
            let result = await empUploadDocsModel.deleteBlobURLforEmployerDocsUpload(userName, employer_account_login_id, file_name);
            console.log('result', result);
            const file = req.file;
                
                if (!file) {
                    return res.status(400).send({ statusCode: 400, message: "No file uploaded" });
                }
            const extension = path.extname(req.file.originalname);
            const timestamp = Date.now();
            const blobFileName = `${timestamp}-${file_name}${extension}`;
            const filePath = file.path;
             
            const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
             
            await blockBlobClientFile.uploadFile(filePath);
             
            const imageBlobURL = blockBlobClientFile.url;
            
            const blobURLDB = await empUploadDocsModel.blobURLforEmployerDocsUpload(userName, employer_account_login_id, file_name, imageBlobURL);
            let resultObj = { statusCode: blobURLDB.statusCode, message: `${file_name} image URL updated` }
            res.send(resultObj);
            fs.unlinkSync(filePath);
             
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
 
    this.getVerificationStatus = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getVerificationStatusValidation(body);
             
            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                 
            } else {
                const response = await empUploadDocsModel.getVerificationStatusDetails(body);
                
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

module.exports = new user();