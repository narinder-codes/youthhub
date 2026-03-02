let request = require('request');
const axios = require("axios");
const https = require('https');
let config = require("../../config/config.json");
const env = require("../../config/env");
const profileDbController = require('../../db_models/jobseeker/jobseeker-profile.model');
const preferencesDbController = require('../../db_models/jobseeker/jobseeker-preferences.model');
const cvbuildingModel = require('../../db_models/jobseeker/cv-building.model');

const easyApplyAPI = async (body, partnerConfig, callback) => {
    try {
        request.post(partnerConfig.partnerURL,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': partnerConfig.partnerAuth
                },
                json:
                {
                    user_name: body.user_name,
                    email_id: body.email_id,
                    mobile_no: body.mobile_no,
                    dob: body.dob,
                    city: body.city,
                    experience: body.experience,
                    education: body.education,
                    skill: body.skill,
                    role: body.role,
                    resume: body.resume,
                    job_id: body.job_id
                }
            },
            function (error, response, body) {
                if (!error) {
                    return callback(null, body);
                } else if(response && response.statusCode != 200){
                    return callback(error, null);
                } else{
                    return callback(error, null);
                }
            });
    } catch (err) {
        console.log(err);
        throw err;
    }
}

const freshersworldEasyApply = async (body) =>{
        try{
            
    const freshersworldApiUrl = config[env]["freshersworld"].partnerURL;
    const freshersworldAuth = config[env]["freshersworld"].partnerAuth;
    const username = config[env]["freshersworld"].userName;
    const password = config[env]["freshersworld"].password;
    const auth = Buffer.from(`${username}:${password}`).toString('base64');
    const freshersworldHeaders = {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${auth}`
    }
        const httpsagents = new https.Agent({
            rejectUnauthorized: false
        });
    
            // payload for Quesscorp job
            const responseUserProfileDetails = await profileDbController.getJobseekerProfileDetails(body.user_id);
            const responseUserPreferencesDetails = await preferencesDbController.getPreferences(body.user_id);
            const responseUserResumeDetails = await cvbuildingModel.getJobseekerResumeDetails(body.user_id);
            console.log("User Details response1 ", responseUserProfileDetails);
            console.log("User Details response2 ", responseUserPreferencesDetails);
            console.log("User Details response3 ", responseUserResumeDetails);
    
            // const userDetails1 = responseUserDetails.data[0];
            // const userDetails2
    
            const userData = {
                user_name: responseUserProfileDetails.data[0].full_name,
                email_id : responseUserProfileDetails.data[0].email_id,
                mobile_no : is10DigitNumber(responseUserProfileDetails.data[0].account_login_id)?responseUserProfileDetails.data[0].account_login_id :responseUserProfileDetails.data[0].primary_phone_number, //need to check whether we will get phone numer & email id both
                dob: getFormattedDOB('01 '+responseUserProfileDetails.data[0].date_of_birth),
                city: responseUserPreferencesDetails.data.preferred_work_location[0].location,
                experience: responseUserProfileDetails.data[0].total_work_experiance,
                education: responseUserProfileDetails.data[0].education_level,
                skill: getSkill(responseUserPreferencesDetails.data.preferred_skill),
                resume: responseUserResumeDetails.data[0].yuwaah_resume_url,
                role: body.message,
                job_id: body.opportunity_id
            }
          console.log("Payload is ", userData);
    const enrolledResponse = await axios.post(freshersworldApiUrl, userData, {headers: freshersworldHeaders, httpsAgent : httpsagents});  
    console.log("Response is ", enrolledResponse);
    let freshersworldResponse;
    if(enrolledResponse.data.status === 1){
        freshersworldResponse ={
                "statusCode": 200,
                "message": "Registered Successfully",
                "status": true,
                "redirect_via": 'Easy Apply',
                "link": body.link
            } 
        }else{
                 freshersworldResponse ={
                    "statusCode": 400,
                    "message": "Registered Failed",
                    "status": false,
                    "redirect_via": 'Easy Apply',
                    "link": body.link
                }
        }
        console.log("Freshersworld Response ", freshersworldResponse);
        return freshersworldResponse;
    }                     
         catch (error) {
            console.log("Error from partner api =====> ", error);
            let errObj = {"statusCode": 400, "message": error};
            throw errObj;
        }
       function getFormattedDOB(date){
    
        const inputDate = new Date(date);
        const year = inputDate.getFullYear();
        const month = String(inputDate.getMonth() + 1).padStart(2, '0');
        const day = String(inputDate.getDate()).padStart(2, '0');
        const formattedDate = `${year}-${month}-${day}`;
        console.log("formattedDate is", formattedDate);
        return formattedDate;
          }
    
          function getSkill(skills){
            let skillsObject = [];
            for (let i in skills) {
              if (
                skills[i].preferred_skill_name !== 'undefined' &&
                skills[i].preferred_skill_name !== undefined
              )
                skillsObject.push(skills[i].preferred_skill_name);
            }
            console.log('Skillls Obect is ', skillsObject);
            return skillsObject.join(',');
          }
         function is10DigitNumber(value) {
            return /^\d{10}$/.test(value);
          }
}
module.exports = {
    easyApplyAPI,
    freshersworldEasyApply
};