require('isomorphic-fetch');
const axios = require('axios');
const qs = require('qs');
const { Client } = require("@microsoft/microsoft-graph-client");
const apm = require('../../middleware/apm');
let config = require('../../config/config.json');
const env = require('../../config/env');
let emailConfig = config[env].email;
const emailDbController = require('../../db_models/employer/email.model');
const profileDbController = require('../../db_models/employer/employer-profile.model');
const employerCompanyDetailsDbController = require('../../db_models/employer/employer-company-details.model');

function user() {

    
    this.sendEmail = async (req, res) => {
        let user_id = req.body.user_id;
        let body = req.body;
        console.log('user_id', user_id);
        let PANfileName;
        let PANbase64Data;
        let telephoneName;
        let telephonebase64Data;
        let panStatus = {
            status : 'documents_verified_pan'
        }
        let telephoneStatus = {
            status : 'documents_verified_telephone'
        }
        try {

            let result = await emailDbController.getDocumentURLs(user_id);
            
            let employer_pan_card_image = result.data[0].employer_pan_card_image;
            let employer_telephone_bill = result.data[0].employer_telephone_bill;
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
           
            PANfileName = await getLastItem(employer_pan_card_image);
            
            PANbase64Data = await convertPublicLinkToBase64(employer_pan_card_image);
            telephoneName = await getLastItem(employer_telephone_bill);
            
            telephonebase64Data = await convertPublicLinkToBase64(employer_telephone_bill);
            let company = await employerCompanyDetailsDbController.getEmployerCompanyDetails(user_id);
            console.log("company.data[0]", company.data[0]);
            let companyName = company.data[0].employer_company_name;
            let companyMobile = company.data[0].employer_account_login_id;
            let companyEmail = company.data[0].employer_company_email_id;
            let companyAddress = company.data[0].employer_office_address;
            let accesstoken = await sendEmailAccessToken();
            
            const client = Client.init({
                authProvider: (done) => {
                    done(null, accesstoken);
                }
            });
            let content_message = `<html><body> Hi Admin, <br /> <br />Please find the documents related to Employer : ${companyName} for verification. 
            <br /> <br />The Company Profiles details are here for your reference:
            <br /> <br />Company Name : ${companyName}<br />Company Mobile Number : ${companyMobile}<br />Company Email ID : ${companyEmail}<br />Company Address : ${companyAddress}
            <br /> <br />Regards</body></html>`
            const message = {
                subject: `${companyName} - ${emailConfig.subject}`,
                toRecipients: [
                    {
                        emailAddress: {
                            address: emailConfig.emailAddress
                        }
                    }
                ],
                attachments: [
                    {
                        "@odata.type": "#microsoft.graph.fileAttachment",
                        name: PANfileName,
                        contentBytes: PANbase64Data
                    },
                    {
                        "@odata.type": "#microsoft.graph.fileAttachment",
                        name: telephoneName,
                        contentBytes: telephonebase64Data
                    }
                ],
                body: {
                    contentType: "html",
                    content: content_message
                }
            };

            
            client.api(`/users/${emailConfig.userId}/sendMail`)
                .post({ message })
                .then(async(response) => {
                    console.log("Email sent successfully!",response);
                    await emailDbController.updateVerificationStatusEmail(user_id);
                    await profileDbController.employerProfilePercentage(body, panStatus);
                    await profileDbController.employerProfilePercentage(body, telephoneStatus);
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

    async function convertPublicLinkToBase64(employer_documents) {
        try {
            const response = await axios.get(employer_documents, { responseType: 'arraybuffer' });
            const base64Data = Buffer.from(response.data, 'binary').toString('base64');
            return base64Data;
        } catch (error) {
            console.error('Error fetching file:', error);
            throw error;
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
            console.log("errr=======>", err);
            throw err
        }
    }

}

module.exports = new user();
