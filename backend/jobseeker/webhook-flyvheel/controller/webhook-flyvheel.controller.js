const { parseAsync } = require("json2csv");
const request = require('request');
const path = require("path");
const apm = require('../../../middleware/apm');

const webhookDbController = require('../../../db_models/jobseeker/webhook-flyvheel.model');
const validateInputDetails = require('../validations/webhook-flyvheel.validation');
let flyvheel = require('../partner/flyvheel');
let freshersworld = require('../partner/freshersworld');
let config = require('../../../config/config.json');
const env = require('../../../config/env');


function user() {
    this.jobListsWebhook = async (req, res) => {
        const body = req.body;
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
            let validation = await validateInputDetails.webhookFlyvheelValidation(body);
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                if (!body) {
                    console.log("err====>", err);
                    res.status(err.statusCode);
                    res.send(err);
                }

                
                const opts = { fields };
                const resultCSV = await parseAsync(body, opts);
                

                
                const response = await webhookDbController.jobListsWebhookDetails(resultCSV);
                let jobIds = [];
                let jobLists = body.forEach(element => {
                    
                    jobIds.push(element.job_id);
                });
                console.log('jobLists: ' , jobLists);

                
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
            
            request.post(config.development.userAccessTokenURL,
                {
                    rejectUnauthorized: false,
                    form:
                    {
                        username: body.username,
                        password: body.password,
                        grant_type: 'password',
                        client_id: 'YuWaah-aggregator-thirdparty-platform'
                    }
                },
                async function (error, response, data) {
                    if (!error && response.statusCode === 200) {
                        let accessToken = {
                            accessToken: JSON.parse(data).access_token
                        }
                        
                        res.send(accessToken);
                       
                    } else {
                        console.log('errerrerr ', error);
                        let errObject = {
                            statusCode: 500,
                            message: error
                        }
                        res.status(500);
                        res.send(errObject);
                        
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
                const response = await webhookDbController.getCandidates(params);
              
                res.status(response.statusCode);
                res.send(response);
                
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
                
            } else {
                const response = await webhookDbController.applicationStatusDetails(body);
                
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            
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
              
            })
        } catch (err) {
            res.status(500);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new user();