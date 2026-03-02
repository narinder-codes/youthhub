const notificationsDBModel = require('../../db_models/notifications/notifications.model');
const validateInputDetails = require('../validations/notifications.validation');
const apm = require('../../middleware/apm');
const axios = require('axios');
const qs = require('qs');
const { Client } = require("@microsoft/microsoft-graph-client");
let config = require('../../config/config.json');
const env = require('../../config/env');
let emailConfig = config[env].emailNotification;
const emailDbController = require('../../db_models/employer/email.model');

function Notifications() {

    this.getNotifications = async (req, res) => {
        const body = req.body.user_id;
        const role = req.query.role;
        const channel = req.query.channel;
        try {
            let validation = await validateInputDetails.notificationValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await notificationsDBModel.getnotificationDetails(body, role, channel);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getnotificationsCount = async (req, res) => {
        const body = req.body.user_id;
        const role = req.query.role;
        const channel = req.query.channel;
        try {
            let validation = await validateInputDetails.notificationsCountValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await notificationsDBModel.getNotificationsCountDetails(body, role, channel);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateNotificationStatus = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateNotificationStatusValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await notificationsDBModel.updateNotificationStatusDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    this.sendEmailNotifications = async() =>{
        let accesstoken = await getEmailAccessToken();
        const client = Client.init({
            authProvider: (done) => {
                done(null, accesstoken);
            }
        });
        async function fetchDataInBatches(startLimit, increment){
        try{
            let offset = 0;
            let limit = startLimit;
            let results= [];
            let counter = 0;
            do{
                // console.log("*************Counter ***************", counter);
            results = await emailDbController.getNotificationUsers(offset, limit);
            console.log("Result ----------------- ", results.data.length);
            let emailData =[];
            emailData = results.data
            .filter(item => item.primary_email !== undefined && item.primary_email !== null && item.primary_email !== ''
                            && item.primary_email !== 'undefined' && item.primary_email !== 'null')
            .map(item => ({
                to: item?.primary_email,
                subject: item.mail_subject,
                body: item.mail_body
            }));
            // emailData = results.data.map(item => 
            //     ({
            //     to: item?.to,
            //     subject: item.subject,
            //     body: item.body
            // }))
            // console.log("************** Email Items ************");
            console.log(emailData);

           
            
            // Call the function to send emails
            if(emailData.length > 0) {
            //   console.log("**************** Sending Email ****************");
            await sendEmails(emailData);
        }
            offset +=limit;
            limit =increment;
            counter +=1;
        } while(results.data.length >0);
            }
        catch (err) {
            console.log("err====>", err);
            // res.status(err.statusCode);
            // res.send(err);
            // apm.captureError(err);
        }
    }
    fetchDataInBatches(500,500);


// Function to send emails
async function sendEmails(emailData) {
    console.log("*************sending emails****************");
    for (const email of emailData) {
        try {
            await client.api(`/users/${emailConfig.userId}/sendMail`)
                .post({
                    message: {
                        subject: email.subject,
                        body: {
                            contentType: 'Text',
                            content: email.body
                        },
                        toRecipients: [{ emailAddress: { address: email.to } }]
                    }
                });

            console.log(`Email sent to ${email.to}`);
        } catch (error) {
            console.error('Error sending email:', error);
        }
    }
}

    }

    const getEmailAccessToken = async () => {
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
            console.log("errr=======>", err);
            throw err
        }
    }
}

module.exports = new Notifications();