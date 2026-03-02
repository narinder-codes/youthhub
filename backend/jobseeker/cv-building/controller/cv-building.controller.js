require('isomorphic-fetch');
const nodemailer = require('nodemailer');
const axios = require('axios');
const qs = require('qs');
const jwt = require('jsonwebtoken');
const fsExtra = require('fs-extra');
const path = require("path");
const fs = require('fs');
const { Readable } = require("stream");
const { BlobServiceClient } = require('@azure/storage-blob');
const { Client } = require("@microsoft/microsoft-graph-client");
const docxConverter = require('docx-pdf');
const mime = require('mime-types');
const ejs = require('ejs');
const pdf = require('html-pdf');
const puppeteer = require('puppeteer');
const apm = require('../../../middleware/apm');
const jwt_decode = require('jwt-decode');

// let config = require(path.join(__dirname, '../../', 'config', 'config.js'));
let config = require('../../../config/config.json');
const env = require('../../../config/env');
let imageValues = config[env].imageURLs;
let emailConfig = config[env].email;

const cvbuildingModel = require('../../../db_models/jobseeker/cv-building.model');
const profileDBModel = require('../../../db_models/jobseeker/jobseeker-profile.model');
const validateInputDetails = require('../validations/cv-building.validation');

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

// const connectAzureBlob = async () => {
//     try {
//         let props = await blobServiceClient.getProperties();
//         console.error('111111 ', props);
//         props.cors.push({
//             allowedOrigins: '*',
//             allowedMethods: 'GET,OPTIONS',
//             allowedHeaders: '',
//             exposedHeaders: '',
//             maxAgeInSeconds: 3600
//         });
//         console.error('22222222222222');
//         const result = await blobServiceClient.setProperties(props);
//         console.error('result Storage account', result);
//     } catch(err) {
//         console.error('ERROR Storage account', err);
//     }
// }

// connectAzureBlob();


function user() {
    //education
    this.educationDetails = async (req, res) => {
        const body = req.body;
        const params = req.query;
         console.log("body------>",body);

        try {
            let validation = await validateInputDetails.educationValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.educationDetails(body);
                await profileDBModel.profilePercentage(body, params);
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
    this.getEducationDetails = async (req, res) => {
        // const body = req.body;
        // const phone_number = req.auth.preferred_username;
        const body = req.body.user_id;

        try {
            let validation = await validateInputDetails.getEducationValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.getEducationDetails(body);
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
    this.updateEducationDetails = async (req, res) => {
        const body = req.body;
        // req.body.phone_number = req.auth.preferred_username;

        try {
            let validation = await validateInputDetails.updateEducationValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.updateEducationDetails(body);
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

    //experience
    this.experienceDetails = async (req, res) => {
        const body = req.body;
        const params = req.query;
         console.log("body------>", body);

        try {
            let validation = await validateInputDetails.experienceValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.experienceDetails(body);
                await profileDBModel.profilePercentage(body, params);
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
    this.getExperienceDetails = async (req, res) => {
        // const body = req.body;
        // const phone_number = req.auth.preferred_username;
        const body = req.body.user_id;

        try {
            let validation = await validateInputDetails.getExperienceValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.getExperienceDetails(body);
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
    this.updateExperienceDetails = async (req, res) => {
        const body = req.body;
        // req.body.phone_number = req.auth.preferred_username;

        try {
            let validation = await validateInputDetails.updateExperienceValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.updateExperienceDetails(body);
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

    //email
    this.sendEmail = async (req, res) => {
        const body = req.body;
        console.log('body is ', body.email);
        try {

            let validation = await validateInputDetails.sendEmailValidation(body);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                let accesstoken = await sendEmailAccessToken();
                //console.log("microsoft accesstoken========>",accesstoken);
                const client = Client.init({
                    authProvider: (done) => {
                        done(null, accesstoken);
                    }
                });

                const token = jwt.sign({
                    user_id: body.user_id
                }, 'ourSecretKey', { expiresIn: '2880m' }
                );
                //console.log("token=======>", token);
                // Create a new email message object
                const message = {
                    subject: config[env].GMAIL.subject,
                    toRecipients: [
                        {
                            emailAddress: {
                                address: body.email
                            }
                        }
                    ],
                    body: {
                        contentType: "html",
                        content: `<html><body> Hey there!  <br /> <br />We see that you recently visited our website and provided your email. To proceed further, we need to verify your email address. Please click on the link provided to complete the verification process. <br /> <br /> The link will remain active for the next two days.<br />
                        ${emailConfig.baseUrl}?status=email_verified&token=${token}
                        <br /> <br />Thanks!</body></html>`
                    }
                };

                // Send the email using the sendMail method
                client.api(`/users/${emailConfig.userId}/sendMail`)
                    .post({ message })
                    .then((response) => {
                        //console.log("Email sent successfully!");
                        res.send({ "statusCode": 200, "message":"Email sent successfully!", "token":token});
                    })
                    .catch((error) => {
                        console.log("Error sending email:", error);
                        res.send({ "statusCode": 400, "message":"Error sending email:"});
                        //apm.captureError(error);
                    });
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.emailVerify = async (req, res) => {
        //const body = req.params;
        //const data = req.body;
        const params = req.query;
         //console.log('body is ', req.query.token);
        try {
            const token = req.query.token;
            let userData = jwt_decode(token);
            //console.log('user data is ', userData);

            // Verifying the JWT token
            jwt.verify(token, 'ourSecretKey', async function (err, decoded) {
                if (err) {
                    console.log(err);
                    res.send({ "statusCode": 400, "message":`mail verification failed, possibly the link is invalid or expired`});
                }
                else {
                    //store "email verified" in DB
                    res.send({ "statusCode": 200, "message":"Email verified successfully"});
                    const result = await profileDBModel.profilePercentage(userData, params);
                    console.log("result:", result);
                }
            });
        } catch (err) {
            console.log("err====>", err);
            //res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    //job seeker resume
    this.jobseekerResume = async (req, res) => {
        const body = req.body;
        const params = req.query;
        try {
            let validation = await validateInputDetails.jobseekerResumeValidation(body);
            // console.log(validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.jobseekerResumeDetails(body);
                await profileDBModel.profilePercentage(body, params);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            //res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    this.getJobseekerResume = async (req, res) => {
        const body = req.body.user_id;
        // logging.level.info(body);
        //console.log(req.auth);
        // const phone_number = req.auth.preferred_username;
        try {
            let validation = await validateInputDetails.getJobseekerResumeValidation(body);
            // console.log(validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.getJobseekerResumeDetails(body);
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
    this.updateJobseekerResume = async (req, res) => {
        const body = req.body;
        // req.body.phone_number = req.auth.preferred_username;
        try {
            let validation = await validateInputDetails.updateJobseekerResumeValidation(body);
            // console.log(validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await cvbuildingModel.updateJobseekerResumeDetails(body);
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

    //blob storage resume apis
    this.uploadCV = async (req, res) => {
        try {

            const file = req.file;
  
            // Check if file exists
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No file uploaded" });
            }
            let userName = req.body.user_id;
            const contentType = req.file.mimetype;
            //const timestamp = Date.now();
            //console.log("userName----------------", userName);
            const blobFileName = `${req.file.originalname}`;
            //console.log("blobName------------------", blobFileName);
            const newContentType = contentType;
            const blobClient = containerClient.getBlobClient(blobFileName);
            // Update the content type for the blob
            async function updateContentType() {
                try {
                // Get the current blob properties
                const blobProperties = await blobClient.getProperties();
            
                // Update the Content-Type header in the blob properties
                blobProperties.contentType = newContentType;
            
                // Set the updated properties back to the blob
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
            const blobURLDB = await cvbuildingModel.blobURLforCV(userName, blobURL);
            console.log("blobURLDB--------------", blobURLDB);
            res.status(blobURLDB.statusCode);
            res.send(blobURLDB);
            fs.unlinkSync(filePath);
            //apm.captureError(blobURLDB);

        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    // this.uploadCV = async (req, res) => {
    //     try {
    //         let { buffer, mimetype } = req.file;
    //         console.log("buffer---------------", buffer);
    //         let userName = req.body.user_id;
    //         //console.log("userName----------------", req.body);
    //         const blobFileName = `${req.body.user_id}-${req.file.originalname}`;
    //         console.log("blobName------------------", blobFileName);
    //         let streamFile = Readable.from(buffer);
    //         console.log("streamFile------------", streamFile);
    //         const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
    //         await blockBlobClientFile.uploadStream(
    //             streamFile,
    //             uploadOptions.bufferSize,
    //             uploadOptions.maxBuffers,
    //             { blobHTTPHeaders: { blobContentType: mimetype } }
    //         );
    //         //console.log("fileResponse------------", fileResponse);
    //         const blobURL = blockBlobClientFile.url;
    //         console.log("Blob URL after upload: ", blobURL);
    //         const blobURLDB = await cvbuildingModel.blobURLforCV(userName, blobURL);
    //         console.log("blobURLDB--------------", blobURLDB);
    //         res.status(blobURLDB.statusCode);
    //         res.send(blobURLDB);
    //         apm.captureError(blobURLDB);

    //     } catch (err) {
    //         res.status(err.statusCode);
    //         res.send(err);
    //         apm.captureError(err);
    //     }
    // }

    this.deleteCV = async (req, res) => {
        try {
            let userName = req.body.user_id;
            const body = req.body;
            const params = req.query;
             //console.log("userName====>", userName);
            let blobURL = await cvbuildingModel.getBlobURLCV(userName);
             //console.log("blobURL====>", blobURL);
            if (blobURL == '') {
                res.status(404).send({ statusCode: 404, message: "No URL for the user to delete", "data": {} });
                //apm.captureError('No URL for the user to delete');
            } else {
                const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
                let fileName = await getLastItem(blobURL);
                 //console.log("fileName====>", fileName);
                let blockBlobClient = containerClient.getBlockBlobClient(fileName);
                await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
                //let resultObj = { statusCode: 200, message: `File deleted from azure` }
                let resultObj = await cvbuildingModel.deleteBlobURLCV(userName, blobURL);
                await profileDBModel.profilePercentage(body, params);
                res.send(resultObj);
                //apm.captureError(resultObj);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getCVLink = async (req, res) => {
        try {
            let userName = req.body.user_id;
            //console.log("userName----------------", userName);
            let blobURL = await cvbuildingModel.getBlobURLCV(userName);
            let resultObj = { statusCode: 200, message: `URL fetched successfully`, URL: blobURL }
            res.send(resultObj);
            //apm.captureError(resultObj);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.createResume = async (req, res) => {
        try {
            // Figure out from where the actual data...
            const userName = req.body.user_id;
            // console.log("profileurl==>",req.body.resume[0].profile_photo_url);
            // console.log("profileurl==>",typeof(req.body.resume[0].profile_photo_url));
            for (const element of req.body.education) {
                let grade_start_date = element.grade_start_date;
                let grade_end_date = element.grade_end_date;
                element.grade_start_date = grade_start_date.slice(0, 4);
                element.grade_end_date = grade_end_date.slice(0, 4)
            }
            if (req.body.experience.length > 0) {
                for (const element of req.body.experience) {
                    let job_start_date = element.job_start_date;
                    let job_end_date = element.job_end_date;
                    element.job_start_date = (job_start_date != null) ? job_start_date.slice(-4) : job_start_date;
                    element.job_end_date = (job_end_date != null) ? job_end_date.slice(-4) : job_end_date;
                }
            }

            let imageObject = {
                email: imageValues.email,
                call: imageValues.call,
                location: imageValues.location,
                dob: imageValues.dob,
                star: imageValues.star,
                icon: imageValues.icon
            }
            //console.log("req.body===?", req.body);
            ejs.renderFile(path.join(__dirname, "../templates/", "resume1.template.ejs"), { data: req.body, link: imageObject }, async (err, data) => {
                if (err) {
                    console.log('1111111111 ', err);
                    res.send(err);
                } else {
                    //console.log('Data ', data);
                    console.log('before puppeteer........');
                    const browser = await puppeteer.launch({
                        headless: true,
                        executablePath: '/usr/bin/google-chrome-stable',
                        args: ["--no-sandbox", "--disabled-setupid-sandbox"]
                    })
                    console.log('after puppeteer........');
                    const page = await browser.newPage();
                    console.log('after page........');
                    //   await page.addStyleTag({path: 'https://fonts.googleapis.com/css?family=Inter'})
                    await page.setContent(data, {
                        waitUntil: 'domcontentloaded'
                    })
                    await page.pdf({
                        format: 'A4'
                    })
                    await page.emulateMediaType('screen');
                    console.log('after screen........');
                    await page.waitForNetworkIdle();
                    console.log('after network idle........');
                    await page.pdf({
                        format: 'A4',
                        path: path.join(__dirname, "../uploads/", `${req.body.user_id}-yuwaahresume1.pdf`)
                    })
                    console.log('pdf-----');
                    await browser.close()
                    console.log('55555555 sdas');
                    const timestamp = Date.now();
                    let mimetype = mime.lookup(path.join(__dirname, "../uploads/", `${timestamp}-yuwaahresume1.pdf`));
                    //console.log("mimetype--------------", mimetype);


                    fs.readFile(path.join(__dirname, "../uploads/", `${req.body.user_id}-yuwaahresume1.pdf`), async (error, filedata) => {
                        if (error) {
                            console.log('ERROR in UPLOADING ', error);
                            res.status(500);
                            res.send(error);
                        }
                        console.log('666666666 sdas');
                        const blobFileName = `${timestamp}-yuwaahresume.pdf`;
                        let streamFile = Readable.from(filedata);
                        const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
                        await blockBlobClientFile.uploadStream(
                            streamFile, uploadOptions.bufferSize, uploadOptions.maxBuffers,
                            { blobHTTPHeaders: { blobContentType: mimetype } });
                        // console.log("fileResponse--------------", fileResponse);
                        const blobURL = blockBlobClientFile.url;
                        //console.log("blobURL--------------", blobURL);
                        const URLDBResult = await cvbuildingModel.createResumeURL(userName, blobURL);
                        //console.log("response from DB Docx--------", URLDBResult);
                        res.status(URLDBResult.statusCode);
                        res.send(URLDBResult);
                        //apm.captureError(URLDBResult);
                    })
                    console.log('77777 sdas');
                }
            });
        } catch (err) {
            console.log('55555555 ', err);
            res.status(500);
            res.send(err);
            apm.captureError(err);
        }
        // } catch (err) {
        //     console.log('55555555 ', err);
        //     res.status(err.statusCode);
        //     res.send(err);
        // }
    }

    //send resume to employer via email
    this.sendEmailResume = async (req, res) => {
        let user_id = req.body.user_id;
        console.log("user_id: ", user_id);
        let body = req.body;
        console.log("body: ", body);
        let subject = req.body.subject;
        let companyEmail = req.body.companyEmail;
        let content = req.body.content;
        let resumeFileName;
        let resumeBase64Data;
        try {
            let resumeURL = req.body.resumeURL;
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            console.log('Resume URL: ', resumeURL);
            resumeFileName = await getLastItem(resumeURL);
            console.log('resumeFileName: ', resumeFileName);
            resumeBase64Data = await convertPublicLinkToBase64(resumeURL);
            let accesstoken = await sendEmailAccessToken();
            console.log("microsoft accesstoken========>", accesstoken);
            const client = Client.init({
                authProvider: (done) => {
                    done(null, accesstoken);
                }
            });
            const message = {
                subject: `${subject}`,
                toRecipients: [
                    {
                        emailAddress: {
                            address: `${companyEmail}`
                        }
                    }
                ],
                attachments: [
                    {
                        "@odata.type": "#microsoft.graph.fileAttachment",
                        name: resumeFileName,
                        contentBytes: resumeBase64Data
                    }
                ],
                body: {
                    contentType: "html",
                    content: `${content}`
                }
            };

            // Send the email using the sendMail method
            client.api(`/users/${emailConfig.userId}/sendMail`)
                .post({ message })
                .then(async(response) => {
                    console.log("Email sent successfully!");
                    res.send({ "statusCode": 200, "message": "Email sent successfully!" });
                })
                .catch((error) => {
                    console.log("Error sending email:", error);
                    res.send({ "statusCode": 400, "message": "Error sending email:" });
                    //apm.captureError(error);
                });
                
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    //convert- to base64
    async function convertPublicLinkToBase64(resume) {
        try {
            console.log('inside convertPublicLinkToBase64', resume);
            const response = await axios.get(resume, { responseType: 'arraybuffer' });
            const base64Data = Buffer.from(response.data, 'binary').toString('base64');
            return base64Data;
        } catch (error) {
            console.error('Error fetching file:', error);
            throw error;
        }
    }

    this.uploadProfileImage = async (req, res) => {
        try {
            const file = req.file;
  
            // Check if file exists
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No file uploaded" });
            }
            let userName = req.body.user_id;
            //console.log("userName----------------", userName);
            const timestamp = Date.now();
            const blobFileName = `${timestamp}-${req.file.originalname}`;
            //console.log("blobName------------------", blobFileName);
            const filePath = file.path;
            //console.log("filePath------------------", filePath);
            const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
            //console.log("blockBlobClientFile------------------", blockBlobClientFile);
            await blockBlobClientFile.uploadFile(filePath);
            const blobURL = blockBlobClientFile.url;
            //console.log("Blob URL after upload: ", blobURL);
            const blobURLDB = await cvbuildingModel.blobURLforImage(userName, blobURL);
            //console.log("blobURLDB--------------", blobURLDB);
            res.status(blobURLDB.statusCode);
            res.send(blobURLDB);
            fs.unlinkSync(filePath);
            //apm.captureError(blobURLDB);
            

        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    // this.uploadProfileImage = async (req, res) => {
    //     try {

    //         const file = req.file;
  
    //         // Check if file exists
    //         if (!file) {
    //             return res.status(400).send({ statusCode: 400, message: "No file uploaded" });
    //         }
    //         let userName = req.body.user_id;
    //         const contentType = req.file.mimetype;
    //         //const timestamp = Date.now();
    //         //console.log("userName----------------", userName);
    //         const blobFileName = `${req.file.originalname}`;
    //         //console.log("blobName------------------", blobFileName);
    //         const newContentType = contentType;
    //         const blobClient = containerClient.getBlobClient(blobFileName);
    //         // Update the content type for the blob
    //         async function updateContentType() {
    //             try {
    //             // Get the current blob properties
    //             const blobProperties = await blobClient.getProperties();
            
    //             // Update the Content-Type header in the blob properties
    //             blobProperties.contentType = newContentType;
            
    //             // Set the updated properties back to the blob
    //             await blobClient.setHTTPHeaders({ blobHTTPHeaders: blobProperties });
            
    //             console.log(`Content-Type for blob "${blobFileName}" updated to "${newContentType}"`);
    //             } catch (error) {
    //             console.error("Error updating Content-Type:", error);
    //             }
    //         }
            
    //         updateContentType();
    //         const filePath = file.path;
    //         console.log("filePath------------------", filePath);
    //         const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
    //         console.log("blockBlobClientFile------------------", blockBlobClientFile);
    //         await blockBlobClientFile.uploadFile(filePath);
    //         const blobURL = blockBlobClientFile.url;
    //         console.log("Blob URL after upload: ", blobURL);
    //         const blobURLDB = await cvbuildingModel.blobURLforImage(userName, blobURL);
    //         console.log("blobURLDB--------------", blobURLDB);
    //         res.status(blobURLDB.statusCode);
    //         res.send(blobURLDB);
    //         fs.unlinkSync(filePath);
    //         //apm.captureError(blobURLDB);

    //     } catch (err) {
    //         res.status(err.statusCode);
    //         res.send(err);
    //         apm.captureError(err);
    //     }
    // }

    // this.uploadProfileImage = async (req, res) => {
    //     try {

    //         let { buffer, mimetype } = req.file;
    //         console.log("buffer---------------", buffer);
    //         let userName = req.body.user_id;
    //         //console.log("userName----------------", req.body);
    //         const blobFileName = `${req.body.user_id}-${req.file.originalname}`;
    //         console.log("blobName------------------", blobFileName);
    //         let streamFile = Readable.from(buffer);
    //         console.log("streamFile------------", streamFile);
    //         const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
    //         await blockBlobClientFile.uploadStream(
    //             streamFile,
    //             uploadOptions.bufferSize,
    //             uploadOptions.maxBuffers,
    //             { blobHTTPHeaders: { blobContentType: mimetype } }
    //         );
    //         //console.log("fileResponse------------", fileResponse);
    //         const blobURL = blockBlobClientFile.url;
    //         console.log("Blob URL after upload: ", blobURL);
    //         const blobURLDB = await cvbuildingModel.blobURLforImage(userName, blobURL);
    //         console.log("blobURLDB--------------", blobURLDB);
    //         res.status(blobURLDB.statusCode);
    //         res.send(blobURLDB);
    //         apm.captureError(blobURLDB);

    //     } catch (err) {
    //         res.status(err.statusCode);
    //         res.send(err);
    //         apm.captureError(err);
    //     }
    // }

    this.deleteProfileImage = async (req, res) => {
        try {
            let userName = req.body.user_id;
            //console.log(userName);
            let blobURL = await cvbuildingModel.getBlobURLImage(userName);
            //console.log("blobURL------------------", blobURL);
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            let fileName = await getLastItem(blobURL);
            //console.log('filename-------------------', fileName);
            let blockBlobClient = containerClient.getBlockBlobClient(fileName);
            const azureResponse = await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
            console.log("azureresponse------------", azureResponse);
            let resultObj = { statusCode: 200, message: `Profile Image URL deleted from azure` }
            await cvbuildingModel.deleteBlobURLImage(userName, blobURL);
            res.send(resultObj);
            //apm.captureError(resultObj);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateProfileImage = async (req, res) => {
        try {
            const userName = req.body.user_id;
            //console.log("fileURL------------------------", userName);
            let blobURL = await cvbuildingModel.getBlobURLImage(userName);
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            let fileName = await getLastItem(blobURL);
            let blockBlobClient = containerClient.getBlockBlobClient(fileName);
            await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
            await cvbuildingModel.deleteBlobURLImage(userName, blobURL);
            const file = req.file;
            // Check if file exists
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No file uploaded" });
            }
            const contentType = req.file.mimetype;
            //const timestamp = Date.now();
            //console.log("userName----------------", userName);
            const blobFileName = `${req.file.originalname}`;
            //console.log("blobName------------------", blobFileName);
            const newContentType = contentType;
            const blobClient = containerClient.getBlobClient(blobFileName);
            // Update the content type for the blob
            async function updateContentType() {
                try {
                // Get the current blob properties
                const blobProperties = await blobClient.getProperties();
            
                // Update the Content-Type header in the blob properties
                blobProperties.contentType = newContentType;
            
                // Set the updated properties back to the blob
                await blobClient.setHTTPHeaders({ blobHTTPHeaders: blobProperties });
            
                console.log(`Content-Type for blob "${blobFileName}" updated to "${newContentType}"`);
                } catch (error) {
                console.error("Error updating Content-Type:", error);
                }
            }
            
            updateContentType();
            const filePath = file.path;
            //console.log("filePath------------------", filePath);
            const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
            //console.log("blockBlobClientFile------------------", blockBlobClientFile);
            await blockBlobClientFile.uploadFile(filePath);
            const blobURLFile = blockBlobClientFile.url;
            await cvbuildingModel.blobURLforImage(userName, blobURLFile);
            let resultObj = { statusCode: 200, nmessage: `Profile image URL updated in azure` }
            res.send(resultObj);
            fs.unlinkSync(filePath);
            //apm.captureError(resultObj);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.fileAuthorizeAccess = async (req, res) => {
        // test change
        try {
            console.log(" In getFileAccessToken ");
            if (req.body.url) {
                const url = req.body.url;
                const blobFileName = url.substring(url.lastIndexOf('/') + 1);
                const blobClient = containerClient.getBlobClient(blobFileName);
                const sasTokenUrl = await blobClient.generateSasUrl({
                    permissions: "r",
                    expiresOn: new Date(new Date().getTime() + config[env].sasTokenTimeout), // 20 seconds
                });
                console.log("SAS Token ", sasTokenUrl);
                const resultObj = { statusCode: 200, authorizedUrl: sasTokenUrl }
                res.send(resultObj);
            } else {
                res.status(400);
                res.send({ "statusCode": 400, "message": "Bad request" });
            }
        } catch (err) {
            console.log('Error ', err);
            res.status(500);
            res.send(err);
            //apm.captureError(err);
        }
    }

}

module.exports = new user();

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
        //console.log("email token=====>",result.data);
        return token;
    } catch (err) {
        console.log("errr=======>",err);
        // let errObject = {
        //     statusCode: err.response.status,
        //     message: (err.response.data.errorMessage != undefined) ? err.response.data.errorMessage : err.response.statusText
        // }
        // console.log("87==>", err.response.data.errorMessage);
        throw err
    }


}