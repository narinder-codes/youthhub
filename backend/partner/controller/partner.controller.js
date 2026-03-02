const { parseAsync } = require("json2csv");
const request = require('request');
const path = require("path");
const apm = require('../../middleware/apm');
const partnerDBModel = require('../../db_models/partner/partner.model');
const validateInputDetails = require('../validations/partner.validation');
let flyvheel = require('../partner/flyvheel');
let freshersworld = require('../partner/freshersworld');
let config = require('../../config/config.json');
const env = require('../../config/env');
const { BlobServiceClient } = require('@azure/storage-blob');
let keycloakConfig = config[env].keycloak;
let merilifeConfig = config[env].merilife;
const jwt = require('jsonwebtoken');
const merilife = require('../partner/MeriLife');
const FormData = require('form-data');
const fs = require('fs');
const axios = require('axios');
const https = require('https');
const keycloakClient = require('../../keycloak/client/keycloak.client');
const profileDbController = require('../../db_models/jobseeker/jobseeker-profile.model');
const learnerDBController = require('../../db_models/learner/learner-profile.model');
const volunteerDBController = require('../../db_models/volunteer/volunteer-profile.model');

const skillfy = require('../partner/Skillfy');
const easyShiksha = require('../partner/EasyShiksha');
const niit = require('../partner/NIIT');
const anudip = require("../partner/Anudip");
const yomaPartner = require('../partner/Yoma');
const freshersworldPartner = require('../partner/freshersworld');
const giginPartner = require('../partner/Gigin');
const quesscorp = require('../partner/Quesscorp');
const tmi = require('../partner/Tmi');
const coms = require('../partner/2Coms');
const edubridge = require("../partner/Edubridge");
const defaultPartners = require("../partner/defaultParnters");

const AZURE_STORAGE_CONNECTION_STRING = config[env].AZURE_STORAGE_CONNECTION_STRING;

if (!AZURE_STORAGE_CONNECTION_STRING) {
    throw Error('Azure Storage Connection string not found in partner module');
}

const blobServiceClient = BlobServiceClient.fromConnectionString(
    AZURE_STORAGE_CONNECTION_STRING
);

const containerName = config[env].CONTAINER_NAME;
const containerClient = blobServiceClient.getContainerClient(containerName);

function user() {
    this.jobListsWebhook = async (req, res) => {
        const body = req.body;
        const contentLength = req.headers['content-length'];
        console.log('Content-Length', contentLength);
        const fields = [
            "job_id",
            "job_source",
            "job_domain",
            "job_title",
            "job_role",
            "job_description",
            "job_work_location1",
            "job_work_location2",
            "job_work_location3",
            "job_work_location4",
            "job_preferred_language",
            "mode_of_work",
            "min_experience",
            "max_experience",
            "minimum_salary",
            "maximum_salary",
            "minimum_age",
            "maximum_age",
            "minimum_education",
            "skills_required",
            "employment_type",
            "job_start_date",
            "job_post_date",
            "industry",
            "communicatio1n_mail1",
            "communicatio1n_mail2",
            "communicatio1n_phone1",
            "communicatio1n_phone2",
            "link_to_apply",
            "no_of_positions",
            "current_status",
            "fulfilled_by",
            "job_comments",
            "created_by",
            "updated_by",
            "create_date",
            "update_date",
            "active",
            "gender",
            "is_contract",
            "required_experience",
            "salary_range",
            "additional_info",
            "address_city",
            "address_locality",
            "company_name",
            "company_address",
            "requirement",
            "shift_type",
            "interview_date",
            "logo_url",
            "responsibility",
            "documents_required",
            "apply_via",
            "work_place",
            "work_hours",
            "working_days",
            "created_internally",
            "field_of_study"
        ];
        try {
            let validation = await validateInputDetails.partnerJobValidation(body);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                if (!body) {
                    console.log("err====>", err);
                    res.status(err.statusCode);
                    res.send(err);
                }

                // Convert the JSON body to CSV file
                const opts = { fields };
                const resultCSV = await parseAsync(body, opts);
                //console.log('resultCSV is ', resultCSV);

                // Send CSV file to postgres
                const response = await partnerDBModel.jobListsWebhookDetails(resultCSV);
                let jobIds = [];
                let jobLists = body.forEach(element => {
                    //console.log('element: ' , element.job_id);
                    jobIds.push(element.job_id);
                });
                //console.log('jobLists: ' , jobIds);

                //console.log('Response is ', response);
                if(response.statusCode === 400){
                let lastString = response.message.where;
                const getLastItem = failedJobId => failedJobId.substring(failedJobId.lastIndexOf(' ') + 1);
                let fileName = await getLastItem(lastString);
                response.data.jobId = jobIds[Number(fileName) - 2];
                    res.status(response.statusCode);
                    res.send({ response});
                }else{
                    res.status(response.statusCode);
                    res.send(response);
                }
                //apm.captureError({ message: 'Record inserted successfully' });
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.login = async (req, res) => {
        const body = req.body;
        try {
            request.post(keycloakConfig.base_url + keycloakConfig.userAccessTokenURL,
                {
                    rejectUnauthorized: false,
                    headers: {
                        Authorization: keycloakConfig.yuwaahpartnerrealmAuth
                    },
                    form:
                    {
                        username: body.username,
                        password: body.password,
                        grant_type: 'password',
                        // client_id: keycloakConfig.partner_client_id,
                        // client_secret: keycloakConfig.partner_client_secret
                    }
                },
                async function (error, response, data) {
                    if (!error && response.statusCode === 200) {
                        let accessToken = {
                            accessToken: 'Bearer ' + JSON.parse(data).access_token
                        }
                        res.send(accessToken);
                        //apm.captureError(accessToken);
                    } else {
                        let errObject = {
                            statusCode: 500,
                            message: error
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

    this.getCandidatesList = async (req, res) => {
        const params = req.query.jobId;
        try {
                const response = await partnerDBModel.getCandidates(params);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
        } catch (err) { 
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.applicationStatus = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.applicationStatusValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await partnerDBModel.applicationStatusDetails(body);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.partnerAPI = async (req, res) => {
        const body = req.body;
        let partner = eval(req.query.partner);
        let partnerName = req.query.partner;
        let partnerConfig = config[env][partnerName];
        try {
            partner.easyApplyAPI(body, partnerConfig, async (err, result) => {
                res.send(result);
                //apm.captureError(result);
            })
        } catch (err) {
            res.status(500);
            res.send(err);
            //apm.captureError(err);
        }
    }

   

    this.courseListsWebhook = async (req, res) => {
        const body = req.body;
        const contentLength = req.headers['content-length'];
        console.log(contentLength);
        const fields = [
            "course_id",
            "course_partner_name",
            "course_subpartner_name",
            "course_partner_logo",
            "course_category",
            "course_display_image_link",
            "course_title",
            "course_synopsis",
            "course_tag",
            "course_qualification",
            "course_min_age_criteria",
            "course_field_of_study",
            "course_duration",
            "course_start_date",
            "course_end_date",
            "course_batch_size",
            "course_status",
            "course_instructor_name",
            "is_course_free",
            "course_fee",
            "course_fee_discounts",
            "course_description",
            "course_contents",
            "course_language",
            "is_course_offline",
            "is_course_intructor_lead",
            "is_course_hybrid",
            "is_course_certified_available",
            "course_held_at",
            "course_level",
            "course_link",
            "course_communication_email",
            "course_communication_phone",
            "course_certifiate_sample",
            "course_credits",
            "course_parent_code",
            "course_created_by",
            "course_created_date",
            "active"
        ];
        try {
            let validation = await validateInputDetails.partnerCourseValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                if (!body) {
                    res.status(err.statusCode);
                    res.send(err);
                }

                
                const opts = { fields };
                for (let i = 0; i < body.length; i++) {
                    body[i]['course_created_date'] = new Date();
                }
                const resultCSV = await parseAsync(body, opts);
                  console.log("Log before function is calledc", resultCSV);
                const response = await partnerDBModel.courseListsWebhookDetails(resultCSV);
                
                  console.log("Log after function is calledc", response);
                let courseIds = [];
                let courseLists = body.forEach(element => {
                    courseIds.push(element.course_id);
                });
                console.log('courseLists: ' , courseLists);
                if(response.statusCode === 400){
                let lastString = response.message.where;
                const getLastItem = failedcourseId => failedcourseId.substring(failedcourseId.lastIndexOf(' ') + 1);
                let fileName = await getLastItem(lastString);
                response.data.courseId = courseIds[Number(fileName) - 2];
                    res.status(response.statusCode);
                    res.send({ response});
                }else{
                    res.status(response.statusCode);
                    res.send(response);
                }
                //apm.captureError({ message: 'Record inserted successfully' });
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.courseStatus = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.courseStatusValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await partnerDBModel.courseStatusDetails(body);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getLearnerDetailsForPartner = async (req, res) => {
        const user_id = req.body.user_id;
        try {
                const response = await partnerDBModel.getEnrolledDetails(user_id);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.partnerFileAuthorizeAccess = async (req, res) => {
        try {
            const url = req.body.url;
            const blobFileName = url.substring(url.lastIndexOf('/') + 1);
            const blobClient = containerClient.getBlobClient(blobFileName);
            const sasTokenUrl = await blobClient.generateSasUrl({
                permissions: "r",
                expiresOn: new Date(new Date().getTime() + config[env].sasTokenUrlTimeout), 
            });
            const resultObj = { statusCode: 200, authorizedUrl: sasTokenUrl }
            res.send(resultObj);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    /*
        NIIT JWT creation API
    */
        this.generateJwtForNIIT = async (req, res) => {
            try {
                console.log("In generateJwtForNIIT");
                let partnerConfig = config[env]['niit'];
                const user_email = 'admin@niitfoundation.org'; // Replace with your actual user email
                const expiry = getExpiry();
                
                const payload = {
                    email: user_email,
                    expiry: expiry
                };

                const token = jwt.sign(payload, partnerConfig.appsecret.toString());
                console.log('Generated token:', token);

                const resultObj = { statusCode: 200, token: token }
                res.send(resultObj);
            } catch (err) {
                res.status(500);
                res.send(err);
                //apm.captureError(err);
            }

            function getExpiry() {
                const currentTime = new Date();
                // adding 24hrs for the current time
                const nextDayTime = new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);
                // getting unix timestamp for the time 24 hrs from now
                const unixTimestamp = Math.floor(nextDayTime.getTime() / 1000);
                console.log("Unix timestamp is ", unixTimestamp);
                return unixTimestamp;
            }
        }

    //Pillar III

    this.volunteerListsWebhook = async (req, res) => {
        const body = req.body;
        const contentLength = req.headers['content-length'];
        console.log('Content-Length', contentLength);
        const fields = [
            "vol_op_id",//m
            "vol_op_partner_name",//m
            "vol_op_subpartner_name",
            "vol_op_partner_logo",
            "vol_op_category",
            "vol_op_display_image_link",
            "vol_op_title",//m
            "vol_op_description",
            "vol_op_language",
            "vol_op_tag",
            "vol_op_qualification",
            "vol_op_required_experiance",
            "vol_op_min_age_criteria",
            "vol_op_social_activity_field",
            "vol_op_skills_obtained",
            "vol_op_duration",
            "vol_op_start_date",
            "vol_op_end_date",
            "vol_op_team_size",
            "vol_op_status",
            "vol_op_contact_name",
            "is_vol_op_stipend",
            "vol_op_stipend_amount",
            "vol_op_mode",
            "is_vol_op_certified_available",
            "vol_op_held_at",
            "vol_op_link",
            "Vol_op_Urban_Rural",
            "vol_op_communication_email",
            "vol_op_communication_phone",
            "vol_op_certifiate_sample",
            "vol_op_credits",
            "vol_op_parent_code",
            "vol_op_created_by",
            "vol_op_created_date",
            "active"
        ];
        try {
            let validation = await validateInputDetails.partnerVolunteerValidation(body);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                if (!body) {
                    console.log("err====>", err);
                    res.status(err.statusCode);
                    res.send(err);
                }

                // Convert the JSON body to CSV file
                const opts = { fields };
                for (let i = 0; i < body.length; i++) {
                    body[i]['vol_op_created_date'] = new Date();
                }
                console.log('Body ', body);
                const resultCSV = await parseAsync(body, opts);
                //console.log('resultCSV is ', resultCSV);

                // Send CSV file to postgres
                const response = await partnerDBModel.volunteerListsWebhookDetails(resultCSV);
                let volunteerIds = [];
                let volunteerLists = body.forEach(element => {
                    //console.log('element: ' , element.vol_op_id);
                    volunteerIds.push(element.vol_op_id);
                });
                //console.log('courseLists: ' , courseIds);

                //console.log('Response is ', response);
                if(response.statusCode === 400){
                let lastString = response.message.where;
                const getLastItem = failedVolunteerId => failedVolunteerId.substring(failedVolunteerId.lastIndexOf(' ') + 1);
                let fileName = await getLastItem(lastString);
                response.data.volunteerId = volunteerIds[Number(fileName) - 2];
                    res.status(response.statusCode);
                    res.send({ response});
                }else{
                    res.status(response.statusCode);
                    res.send(response);
                }
                //apm.captureError({ message: 'Record inserted successfully' });
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    this.volOppStatus = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.volOppStatusValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await partnerDBModel.volOppStatusDetails(body);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.yomaWebhook = async()=>{

    //     try{
    //         const body = await yomaPartner.yoma();
    //         let validation = await validateInputDetails.partnerCourseValidation(body);
    //             if (validation.error) {
    //                 res.status(400);
    //                 res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
    //             } else {
    //                 console.log("body ", body[0].course_id);
    //                 let courseIds = [];
    //                 let courseLists = body.map(element => element.course_id);
    //                 console.log("courseLists ", courseLists);
    //         res.status(200);
    //         res.send(body);
    //     }
    // }
        try{
            const body = await yomaPartner.yoma();
            const fields = [
                "course_id",
                "course_partner_name",
                "course_subpartner_name",
                "course_partner_logo",
                "course_category",
                "course_display_image_link",
                "course_title",
                "course_synopsis",
                "course_tag",
                "course_qualification",
                "course_min_age_criteria",
                "course_field_of_study",
                "course_duration",
                "course_start_date",
                "course_end_date",
                "course_batch_size",
                "course_status",
                "course_instructor_name",
                "is_course_free",
                "course_fee",
                "course_fee_discounts",
                "course_description",
                "course_contents",
                "course_language",
                "is_course_offline",
                "is_course_intructor_lead",
                "is_course_hybrid",
                "is_course_certified_available",
                "course_held_at",
                "course_level",
                "course_link",
                "course_communication_email",
                "course_communication_phone",
                "course_certifiate_sample",
                "course_credits",
                "course_parent_code",
                "course_created_by",
                "course_created_date",
                "active"
            ];
            let validation = await validateInputDetails.partnerCourseValidation(body);
            if (validation.error) {
                // res.status(400);
                // res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                console.log("Validation Error ", validation.error.details[0].message);

            } else {
                if (!body) {
                    // res.status(err.statusCode);
                    // res.send(err);
                    console.log("Error Response StatusCode ", err.statusCode);
                    console.log("Error ", err);
                }

                
                const opts = { fields };
                for (let i = 0; i < body.length; i++) {
                    body[i]['course_created_date'] = new Date();
                }
                const resultCSV = await parseAsync(body, opts);
                  console.log("Log before function is calledc", resultCSV);
                const response = await partnerDBModel.courseListsWebhookDetails(resultCSV);
                
                  console.log("Log after function is calledc", response);
                let courseIds = [];
                body.forEach(element => {
                    courseIds.push(element.course_id);
                });
                console.log('courseIds: ' , courseIds);
                if(response.statusCode === 400){
                let lastString = response.message.where;
                const getLastItem = failedcourseId => failedcourseId.substring(failedcourseId.lastIndexOf(' ') + 1);
                let fileName = await getLastItem(lastString);
                response.data.courseId = courseIds[Number(fileName) - 2];
                    // res.status(response.statusCode);
                    // res.send({ response});
                    console.log("Response StatusCode ", response.statusCode);
                    console.log("Response ", response);
                }else{
                    // res.status(response.statusCode);
                    // res.send(response);
                    console.log("Response StatusCode ", response.statusCode);
                    console.log("Response ", response);
                }
                // apm.captureError({ message: 'Record inserted successfully' });
                console.log("Record inserted successfully");
            }
        }
         catch (err) {
            console.log("err====>", err);
            // res.send(err);
            // apm.captureError(err);
        }
    }

    // Pillar II & III Partner Api 2
    this.registerPartnerOpporturnity = async (req, res) => {
        const body = req.body;
        console.log("Body: " + body);
        const defaultRedirectionPartnersList = [
            'Bhumi',
            'Captains Social Foundation',
            'Goonj',
            'Magic Bus India',
            'Pratham',
            'Quest Alliance',
            'Room to Read',
            'Rotaract India',
            'Salaam Bombay Foundation',
            'Teach For India',
            'Team Everest',
            'Urja'
        ]
        try {
            let validation  = await validateInputDetails.opportunityValidation(body);
            if(validation.error){
                res.status(400);
                res.send({"statusCode":400, "message":validation.error.details[0].message,"data":{}});
                //apm.captureError(validation.error.details[0].message);
            }else{
                const partnerName = body.partner_name;
                console.log("Partner Name: " + partnerName);
                switch(partnerName.toLowerCase()){
                    case 'meri life': {
                        const response = await merilife(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;     
                    }

                    case 'skillfy': {
                        const response = await skillfy(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case 'easyshiksha': {
                        const response = await easyShiksha(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;     
                    }
                    
                    case 'niit': {
                        const response = await niit(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case 'anudip': {
                        const response = await anudip(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case 'edubridge': {
                        const response = await edubridge(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case 'freshersworld': {
                        const response = await freshersworldPartner.freshersworldEasyApply(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;
                    }

                    case 'gigin': {
                        const response = await giginPartner.giginEasyApply(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;
                    }
                    
                    case 'quesscorp': {
                        const response = await quesscorp(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case 'hamara jobs': {
                        const response = await quesscorp(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }
                    
                    case 'tmi': {
                        const response = await tmi(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case 'yoma': {
                        const response = await yomaPartner.yoma2(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    case '2coms': {
                        const response = await coms(body);
                        console.log("Final response ", response);
                        res.status(response.statusCode);
                        res.send(response);
                        break;   
                    }

                    default: {
                        console.log("inside default");
                        if(defaultRedirectionPartnersList.map(list => list.toLowerCase()).includes(partnerName.toLowerCase())){
                            try{
                                const response = await defaultPartners(body);
                                console.log("Final response ", response);
                                res.status(response.statusCode);
                                res.send(response);
                            }
                            catch(err){
                                throw ({ "statusCode": 400, "message": 'Something wrong' })
                            }
                        }else{
                        throw ({ "statusCode": 400, "message": 'Something wrong' });
                        }
                    }
                }
                // if(partnerName.toLowerCase() === 'meri life'){
                //     const response = await merilife(body);
                //     console.log("Final response ", response);
                //     res.status(response.statusCode);
                //     res.send(response);
                // }else{
                //     throw ({ "statusCode": 400, "message": 'Something wrong' });
                // }
            }
        } catch (err) {
            console.log("Error is " + err);
                res.status(err.statusCode);
                res.send(err);
               //  apm.captureError(err);
            }

            
    }

    this.getJobs = async (req, res) => {
        try {
                const response = await partnerDBModel.getJobsDetails();
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    //merilife actions
    this.getActionList = async (req, res) => {
        console.log('inside getActionList--------------------', req.body.mobile);
        const agent = new https.Agent({
            rejectUnauthorized: false
        });
        try{
            console.log("In Merilife getActionList");
            const AuthorizationApiUrl = config[env]['merilife'].authorizationUrl;
            const actionListUrl = config[env]['merilife'].actionListUrl;
            const username = config[env]['merilife'].username;
            const password = config[env]['merilife'].password;
    
            const tokenPayload = {
                "username":username,
                "password":password
            }
            let tokenHeaders = {
                'app-key': config[env]['merilife'].appkey
            };
    
            console.log("Token payload ", tokenPayload);
            console.log("Token headers ", tokenHeaders);

            const options = {
                httpsAgent: agent,
                headers: tokenHeaders
            };
    
                // calling authorization api to get the token
                let authorizationResponse =  await axios.post(AuthorizationApiUrl, tokenPayload, options);
                console.log("Authorization Response ", authorizationResponse.data);
                const token = authorizationResponse.data.access_token;

                console.log("mobile number ", req.body.mobile);
                const files = req.files;
                console.log('images file', files);
                const formUserData = new FormData();
                formUserData.append('mobile', req.body.mobile);

                const registerHeaders = {
                    'app-key' : config[env]['merilife'].appkey,
                    'apitoken': token
                }

                const options1 = {
                  httpsAgent: agent,
                  headers: registerHeaders
                };
                 
                 const taskResponse =  await axios.post(actionListUrl, formUserData, options1);
                 console.log(" Response ", taskResponse.data);
                if(taskResponse.data.status){
                    let resultData = {
                        resultData: taskResponse.data
                        }
                      console.log('resultData-------------', resultData);
                        res.send(resultData);
                     }
                 else{
                    let errObject = {
                        "statusCode": 400,
                        "message": taskResponse.data.message,
                        "status": taskResponse.data.status,
                        }
                        res.status(400);
                        res.send(errObject);
                        //apm.captureError(errObject);
                 }               
    
            } catch (error) {
                console.log("Error from partner api =====> ", error);
                let errObj = {"statusCode": 400, "message": error};
                throw errObj;
            }
    }

    this.getTaskDetails = async (req, res) => {
        console.log('inside getTaskDetails--------------------', req.body.mobile);
        try{
            console.log("In Merilife getTaskDetails");
            const AuthorizationApiUrl = config[env]['merilife'].authorizationUrl;
            const getTaskDetailsUrl = config[env]['merilife'].getTaskDetailsUrl;
            const username = config[env]['merilife'].username;
            const password = config[env]['merilife'].password;
            
            const agent = new https.Agent({
                rejectUnauthorized: false
            });
    
            const tokenPayload = {
                "username":username,
                "password":password
            }
            let tokenHeaders = {
                'app-key': config[env]['merilife'].appkey
            };

            const options = {
                httpsAgent: agent,
                headers: tokenHeaders
            };
    
            console.log("Token payload ", tokenPayload);
            console.log("Token headers ", tokenHeaders);
    
                // calling authorization api to get the token
                let authorizationResponse =  await axios.post(AuthorizationApiUrl, tokenPayload, options);
                console.log("Authorization Response ", authorizationResponse.data);
                const token = authorizationResponse.data.access_token;

                console.log("mobile number ", req.body.mobile);
                const files = req.files;
                console.log('images file', files);
                const formUserData = new FormData();
                formUserData.append('mobile', req.body.mobile);
                formUserData.append('task_id', req.body.task_id);

                const registerHeaders = {
                    'app-key' : config[env]['merilife'].appkey,
                    'apitoken': token
                }

                const options1 = {
                  httpsAgent: agent,
                  headers: registerHeaders
                };
                 
                 const taskResponse =  await axios.post(getTaskDetailsUrl, formUserData, options1);
                 console.log(" Response ", taskResponse.data);
                if(taskResponse.data.status){
                    let resultData = {
                        resultData: taskResponse.data
                        }
                      console.log('resultData-------------', resultData);
                        res.send(resultData);
                     }
                 else{
                    let errObject = {
                        "statusCode": 400,
                        "message": taskResponse.data.message,
                        "status": taskResponse.data.status,
                        }
                        res.status(400);
                        res.send(errObject);
                        //apm.captureError(errObject);
                 }               
    
            } catch (error) {
                console.log("Error from partner api =====> ", error);
                let errObj = {"statusCode": 400, "message": error};
                throw errObj;
            }
    }

    this.submitActionTask = async (req, res) => {
        console.log('inside submitActionTask--------------------', req.body.mobile);
        try{
            console.log("In Merilife registration");
            const AuthorizationApiUrl = config[env]['merilife'].authorizationUrl;
            const submitActionTaskUrl = config[env]['merilife'].submitActionTaskUrl;
            const username = config[env]['merilife'].username;
            const password = config[env]['merilife'].password;
            
            const agent = new https.Agent({
                rejectUnauthorized: false
            });
    
            const tokenPayload = {
                "username":username,
                "password":password
            }
            let tokenHeaders = {
                'app-key': config[env]['merilife'].appkey
            };
    
            console.log("Token payload ", tokenPayload);
            console.log("Token headers ", tokenHeaders);

            const options = {
                httpsAgent: agent,
                headers: tokenHeaders
            };
    
                // calling authorization api to get the token
                let authorizationResponse =  await axios.post(AuthorizationApiUrl, tokenPayload, options);
                console.log("Authorization Response ", authorizationResponse.data);
                const token = authorizationResponse.data.access_token;

                console.log("mobile number ", req.body.mobile);
                const files = req.files;
                console.log('images file', files);
                const formUserData = new FormData();
                formUserData.append('mobile', req.body.mobile);
                formUserData.append('task_id', req.body.task_id);
                formUserData.append('name', req.body.name);
                formUserData.append('description', req.body.description);
                formUserData.append('user_id', req.body.user_id);
                files.forEach(file => { formUserData.append('images[]', fs.createReadStream(file.path), file.originalname); });

                const registerHeaders = {
                    'app-key' : config[env]['merilife'].appkey,
                    'apitoken': token
                }

                const options1 = {
                  httpsAgent: agent,
                  headers: registerHeaders
                };
                 
                 const taskResponse =  await axios.post(submitActionTaskUrl, formUserData, options1);
                 console.log(" Response ", taskResponse.data);
                if(taskResponse.data.status){
                    let resultData = {
                        resultData: taskResponse.data
                        }
                      console.log('resultData-------------', resultData);
                        res.send(resultData);
                     }
                 else{
                    let errObject = {
                        "statusCode": 400,
                        "message": taskResponse.data.message,
                        "status": taskResponse.data.status,
                        }
                        res.status(400);
                        res.send(errObject);
                        //apm.captureError(errObject);
                 }               
    
            } catch (error) {
                console.log("Error from partner api =====> ", error);
                let errObj = {"statusCode": 400, "message": error};
                throw errObj;
            }
    }

    this.ssoRegistration = async (req, res) => {
        console.log("In ssoRegistration");
        const body = req.body;
        console.log("body====> ", body);

        let name = body.name;
        let userName = body.userName;
        let email = body.email;
        const role = 'jobseeker';
        
        try {
            let userExistResp = await keycloakClient.existingUser(userName);
            if (userExistResp.user_exist) {
                res.status(200);
                res.send(userExistResp);
                return;
            }
            let result = await keycloakClient.createUser(body);
            if (role == 'jobseeker') {
                await profileDbController.mobileNumberDetails(userName, email, name);
            }
            let resp = await keycloakClient.existingUserToken(body.userName);
            const accessToken = resp.message.accessToken;
            respObj = {
                pwaUrl: keycloakConfig.redirect_pwa_endpoint + accessToken + '&PD1=true'
            }
            res.status(200);
            res.send(respObj);
        } catch (err) {
            console.log("Error creating====>", err);
            res.status(500);
            res.send(err);
            //apm.captureError(err);
        }
    }

    // this.fetchAndInsertCourses = async (req, res) => {
    //     console.log('inside fetchAndInsertCourses--------------------');
    //     let dbResponse;
    //     const agent = new https.Agent({
    //         rejectUnauthorized: false
    //     });
    //     try{
    //         const options = {
    //             httpsAgent: agent,  
    //         };

    //             const response =  await axios.post("https://lpcvp2etsicstddbj4h7eec3.blob.core.windows.net/public/yhub_courses.json", options);
    //             const courses = response.data;
    //             console.log('courses', courses);  
    //             for (let i = 0; i < courses.length; i++) {
    //                 const course = courses[i];
    //                 dbResponse = await partnerDBModel.inserCourses(course);
    //                 // console.log(`Created.`, response);
    //               }
    //               res.status(dbResponse.statusCode);
    //               res.send(dbResponse);
    //         } catch (error) {
    //             console.error('Error fetching or inserting courses:', error);
    //             let errObj = {"statusCode": 500, "message": error};
    //             throw errObj;
    //         }
    // }
}

module.exports = new user();