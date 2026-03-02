let config = require('../../config/config.json');
const env = require('../../config/env');
const axios = require('axios');
const https = require('https');
const learnerModel = require("../../db_models/learner/learner-profile.model");
const partnerDBModel = require('../../db_models/partner/partner.model');
const upskilllingPreferencesDbController = require('../../db_models/learner/upskilling-preferences.model')


const anudip = async (body) => {
    // get Authorization token
    try {
        console.log("In Anudip registration");
        const AuthorizationToken = config[env]['anudip'].anudipAuthorization;
        const RegisterUrl = config[env]['anudip'].anudipUrl;
        // const username = config[env]['merilife'].username;
        // const password = config[env]['merilife'].password;

        const httpsagents = new https.Agent({
            rejectUnauthorized: false
        });

        // payload for registering course
        const responseUserDetails = await learnerModel.getLearnerProfileDetails(body.user_id);
        console.log("User Details anudip response ", responseUserDetails);
        const userDetails = responseUserDetails.data[0];

        const registerPayload = {
            unique_id: userDetails.lrn_primary_phone_number,
            firstname: userDetails.lrn_first_name,
            lastname: ' ',
            gender: userDetails.lrn_gender,
            age: ' ',
            education_qualification: userDetails.lrn_highest_education_qualification,
            pincode: ' ',
            mobile_no: userDetails.lrn_primary_phone_number,
            email_id: userDetails.lrn_primary_email,
            course_code: body.opportunity_id
        }
        const registerHeaders = {
            'Authorization': AuthorizationToken
        }
        console.log("Register Payload: ", registerPayload);
        console.log("Register Headers: ", registerHeaders);

        const learnerResponse = await upskilllingPreferencesDbController.getLearnerCourseRegistration(body.user_id,''); 
        console.log("learner course details ", learnerResponse);
        const filterCoursedetails = learnerResponse.data.filter((course)=>course.course_id == body.opportunity_id && course.course_completion_status == 'Enrolled');
        if(filterCoursedetails.length ==1){
            let anudipResponse = {
                "statusCode": 200,
                "message": "Registered Successfully",
                "status": true,
                "redirect_via": 'External Browser',
                "link": body.link
            }
            console.log("anudip Response ", anudipResponse);
            return anudipResponse;
        }else{
        // console.log("anudip present course details", filterIddetails);
        // calling Registration api
        const registerResponse = await axios.post(RegisterUrl, registerPayload, { headers: registerHeaders, httpsagent: httpsagents });
        console.log("anudip Register Response ", registerResponse.data);
        const learnerResponse = await upskilllingPreferencesDbController.getLearnerCourseRegistration(body.user_id,''); 
        console.log("learner course details ", learnerResponse);
        const filterIddetails = learnerResponse.data.filter((course)=>course.course_id == body.opportunity_id && course.course_completion_status == 'Request Initiated');
        console.log("anudip present course details", filterIddetails);
        if(filterIddetails.length ==1){

            const anudipApi3 = [
                {
                    "user_name": userDetails.lrn_first_name,
                    "email_id": userDetails.lrn_primary_email,
                    "mobile_no": userDetails.lrn_primary_phone_number,
                    "course_id": filterIddetails[0].course_id,
                    "course_partner_name": filterIddetails[0].course_partner_name,
                    "course_name": filterIddetails[0].course_name,
                    "course_completion_status": "Request sent to Enroll",
                    "course_subpartner_name": filterIddetails[0].course_subpartner_name,
                    "course_certificate_link": filterIddetails[0].course_certificate_link
                }
            ];
            
            const response = await partnerDBModel.courseStatusDetails(anudipApi3);
            console.log("api3 ", response)
        }
        
        if (registerResponse.data.status == 1) {
            let anudipResponse = {
                "statusCode": 200,
                "message": "Registered Successfully",
                "status": true,
                "redirect_via": 'Easy Apply',
                "link": body.link
            }
            console.log("anudip Response ", anudipResponse);
            return anudipResponse;
        } 
    }
        // else {
        //     let anudipResponse = {
        //         "statusCode": 400,
        //         "message": "Registeration Failed",
        //         "status": false,
        //         "redirect_via": 'Easy Apply',
        //         "link": ''
        //     }
        //     console.log("anudip Response ", anudipResponse);
        //     return anudipResponse;
        // }

    } catch (error) {
        console.log("Error from partner api =====> ", error);
        console.log("Error from partner api message =====> ", error.response.data);
        if(error?.response?.data?.status == 0) {
            let anudipResponse = {
                "statusCode": 400,
                "message": "Registeration Failed",
                "status": false,
                "redirect_via": 'Easy Apply',
                "link": ''
            }
            console.log("anudip Response ", anudipResponse);
            return anudipResponse;
        }
        let errObj = { "statusCode": 400, "message": error };
        throw errObj;
    }

}
module.exports = anudip;


