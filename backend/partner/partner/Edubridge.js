let config = require('../../config/config.json');
const env = require('../../config/env');
const axios = require('axios');
const https = require('https');
const learnerModel = require("../../db_models/learner/learner-profile.model");
const partnerDBModel = require('../../db_models/partner/partner.model');
const upskilllingPreferencesDbController = require('../../db_models/learner/upskilling-preferences.model')

const edubridge = async (body) => {
    // get Authorization token
    try {
        console.log("In Edubridge registration");
        // const AuthorizationToken = config[env]['anudip'].anudipAuthorization;
        const RegisterUrl = config[env]['edubridge'].edubridgeUrl;
        const httpsagents = new https.Agent({
            rejectUnauthorized: false
        });

        // payload for registering course
        const responseUserDetails = await learnerModel.getLearnerProfileDetails(body.user_id);
        console.log("User Details edubridge response ", responseUserDetails);
        const userDetails = responseUserDetails.data[0];
        const registerPayload = {
            "data": [
                {
                    //convert courseid str to integer
                    "courseId": typeof body.opportunity_id === "number" ? body.opportunity_id : parseInt(body.opportunity_id, 10),
                    "email": userDetails.lrn_primary_email,
                    "mobile": userDetails.lrn_primary_phone_number,
                    "name": userDetails.lrn_first_name,
                    "state": ""
                }
            ]
        };
        // const registerHeaders = {
        //     'Authorization': AuthorizationToken
        // }
        console.log("Register Payload: ", registerPayload);
        // console.log("Register Headers: ", registerHeaders);

        // calling Registration api
        // const registerResponse = await axios.get(RegisterUrl, registerPayload, { httpsagent: httpsagents });
        const registerResponse = await axios.post(RegisterUrl , registerPayload, {httpsAgent : httpsagents});
        console.log("edubridge Register Response ", registerResponse);
        console.log("cjhecking response ",registerResponse.data)

        if (registerResponse.data.success) {
            await updateEnrollStatus();
            let edubridgeResponse = {
                "statusCode": 200,
                "message": "Registered Successfully",
                "status": true,
                "redirect_via": 'External Browser',
                "link": registerResponse.data.data.link
            }
            console.log("edubridge Response ", edubridgeResponse);
            return edubridgeResponse;
        } 
        else {
            let edubridgeResponse = {
                "statusCode": 400,
                "message": "Registeration Failed",
                "status": false,
                "redirect_via": 'External Browser',
                "link": ''
            }
            console.log("edubridge Response ", edubridgeResponse);
            return edubridgeResponse;
        }
        async function updateEnrollStatus(){
            const learnerResponse = await upskilllingPreferencesDbController.getLearnerCourseRegistration(body.user_id,''); 
            console.log("learner course details ", learnerResponse);
            const filterIddetails = learnerResponse.data.filter((course)=>course.course_id == body.opportunity_id && course.course_completion_status == 'Request sent to Enroll');
            console.log("edubridge present course details", filterIddetails);
            if(filterIddetails.length == 1){
                const edubridgeStatus = [
                    {
                        "user_name": userDetails.lrn_first_name,
                        "email_id": userDetails.lrn_primary_email,
                        "mobile_no": userDetails.lrn_primary_phone_number,
                        "course_id": filterIddetails[0].course_id,
                        "course_partner_name": filterIddetails[0].course_partner_name,
                        "course_name": filterIddetails[0].course_name,
                        "course_completion_status": "Enrolled",
                        "course_subpartner_name": filterIddetails[0].course_subpartner_name,
                        "course_certificate_link": filterIddetails[0].course_certificate_link
                    }
                ];
                
                const response = await partnerDBModel.courseStatusDetails(edubridgeStatus);
                console.log("status response ", response)

            }
        }
    } catch (error) {
        console.log("Error from partner api =====> ", error);
        console.log("Error from partner api message =====> ", error.response.data);
        if(error?.response?.success == 0) {
            let edubridgeResponse = {
                "statusCode": 400,
                "message": "Registeration Failed",
                "status": false,
                "redirect_via": 'Easy Apply',
                "link": ''
            }
            console.log("edubridge Response ", edubridgeResponse);
            return edubridgeResponse;
        }
        let errObj = { "statusCode": 400, "message": error };
        throw errObj;
    }

}
module.exports = edubridge;