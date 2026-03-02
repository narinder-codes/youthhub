let config = require('../../config/config.json');
const env = require('../../config/env');
const axios = require('axios');
const https = require('https');
const profileDbController = require('../../db_models/jobseeker/jobseeker-profile.model');
const preferencesDbController = require('../../db_models/jobseeker/jobseeker-preferences.model');
const cvbuildingModel = require('../../db_models/jobseeker/cv-building.model');

const quesscorp = async (body) => {
    try{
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
            mobile_no : is10DigitNumber(responseUserProfileDetails.data[0].account_login_id)?responseUserProfileDetails.data[0].account_login_id :responseUserProfileDetails.data[0].primary_phone_number,
            dob: getFormattedDOB('01 '+responseUserProfileDetails.data[0].date_of_birth),
            experience: responseUserProfileDetails.data[0].total_work_experiance,
            education: responseUserProfileDetails.data[0].education_level,
            city: responseUserPreferencesDetails.data.preferred_work_location[0].location,
            skill: getSkill(),
            resume: responseUserResumeDetails.data[0].yuwaah_resume_url,
            role: body.message,
            job_id: body.opportunity_id
        }
         console.log('userdata is ', userData);
        const jsonString = JSON.stringify(userData);
        console.log('string type', jsonString);

        let base64String = encodeToBase64(jsonString);
        console.log('Base64-encoded JSON:', base64String);
        const link = body.link + base64String;

            let quesscorpResponse ={
                "statusCode": 200,
                "message": "Registered Successfully",
                "status": true,
                "redirect_via": 'InApp Browser',
                "link": link
            }
            console.log("QuessCorpResponse Response ", quesscorpResponse);
            return quesscorpResponse;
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

      function encodeToBase64(jsonString) {
        const base64String = Buffer.from(jsonString).toString('base64');
        console.log("base64String is", base64String);
        return base64String;
      }
      function is10DigitNumber(value) {
        return /^\d{10}$/.test(value);
      }
}

module.exports = quesscorp;