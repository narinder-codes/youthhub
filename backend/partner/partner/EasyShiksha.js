let config = require('../../config/config.json');
const env = require('../../config/env');
const axios = require('axios');
const https = require('https');
const learnerModel = require("../../db_models/learner/learner-profile.model");

const easyShiksha = async (body) => {
    // get Authorization token
    try{
    console.log("In EasyShiksha registration");
    const AuthorizationToken = config[env]['easyshiksha'].Authorization;
    const RegisterUrl = config[env]['easyshiksha'].easyshikshaUrl;
    const httpsagents = new https.Agent({
        rejectUnauthorized: false
    });

        // payload for registering course
        const responseUserDetails = await learnerModel.getLearnerProfileDetails(body.user_id);
        console.log("User Details response ", responseUserDetails);
        const userDetails = responseUserDetails.data[0];

        const registerPayload = {
                name: userDetails.lrn_first_name,
                phone: userDetails.lrn_primary_phone_number,
                email: userDetails.lrn_primary_email,
                courseid: body.opportunity_id,
                courselink: body.link
        }
        const registerHeaders = {
            'Authorization': AuthorizationToken
        }
        console.log("Register Payload: ", registerPayload);
        console.log("Register Headers: ", registerHeaders);

         // calling Registration api
         const registerResponse =  await axios.post(RegisterUrl, registerPayload, { headers: registerHeaders });
         console.log("Register Response ", registerResponse.data);
         //console.log("Parsed link is ", JSON.parse(registerResponse.data.link));
         if(registerResponse.data.status == 200){
            let easyshikshaResponse ={
                "statusCode": 200,
                "message": "Registered Successfully",
                "status": true,
                "redirect_via": 'External Browser',
                "link": registerResponse.data.Link
            }
            console.log("EasyShiksha Response ", easyshikshaResponse);
            return easyshikshaResponse;
         } else{
              let easyshikshaResponse ={
            "statusCode": 400,
            "message": "Registeration Failed",
            "status": false,
            "redirect_via": 'External Browser',
            "link": ''
        }
        console.log("Merilife Response ", easyshikshaResponse);
        return easyshikshaResponse;
    }                     

    } catch (error) {
        console.log("Error from partner api =====> ", error);
        let errObj = {"statusCode": 400, "message": error};
        throw errObj;
    }

}

module.exports = easyShiksha;