let request = require('request');
const axios = require("axios");
const https = require('https');
let config = require("../../config/config.json");
const env = require("../../config/env");
const profileDbController = require('../../db_models/jobseeker/jobseeker-profile.model');
const preferencesDbController = require('../../db_models/jobseeker/jobseeker-preferences.model');
const cvbuildingModel = require('../../db_models/jobseeker/cv-building.model');
// require additionalInfoDbController
const additionalInfoDbController = require('../../db_models/jobseeker/additional-info.model');

const giginEasyApply = async (body) => {
  try {
    const giginApiUrl = config[env]["gigin"].partnerURL;
    const giginAuth = config[env]["gigin"].partnerAuthorization;
    const giginAuthKey = config[env]["gigin"].authtoken;
    const giginHeaders = {
      'Content-Type': 'application/json',
      'Accept': '*/*',
      'Accept-Encoding':'gzip, deflate, br',
      'Connection': 'keep-alive',
      'Authorization': giginAuth,
      'Authtoken': giginAuthKey
    }
    const httpsagents = new https.Agent({
      rejectUnauthorized: false
    });

    // payload for Gigin job
    const responseUserProfileDetails = await profileDbController.getJobseekerProfileDetails(body.user_id);
    const responseUserPreferencesDetails = await preferencesDbController.getPreferences(body.user_id);
    const responseUserResumeDetails = await cvbuildingModel.getJobseekerResumeDetails(body.user_id);
    const responseUserExperienceDetails = await cvbuildingModel.getExperienceDetails(body.user_id);
    const responseUserAdditionalInfoDetails = await additionalInfoDbController.getAdditionalInfo(body.user_id);

    console.log("User Details response1 ", responseUserProfileDetails);
    console.log("User Details response2 ", responseUserPreferencesDetails);
    console.log("User Details response3 ", responseUserResumeDetails);
    console.log("User Details response4 ", responseUserAdditionalInfoDetails);
    console.log("User Details response5 ", responseUserExperienceDetails);

    console.log("resonse2 1", responseUserPreferencesDetails.data.preferred_job_domain);
    console.log("resonse2 2", responseUserPreferencesDetails.data.preferred_skill);
    console.log("resonse2 3", responseUserPreferencesDetails.data.preferred_work_location);

    const jobDomains = responseUserPreferencesDetails.data.preferred_job_domain.filter(item => item.domain_name !== 'undefined');
    console.log("jobdomains", jobDomains);
    const skills = responseUserPreferencesDetails.data.preferred_skill.filter(item => item.preferred_skill_name !== 'undefined');
    const locations = responseUserPreferencesDetails.data.preferred_work_location.filter(item => item.location !== 'undefined');
    const workexpiences = [];
    responseUserExperienceDetails.data.forEach(item => {
      if (item.performed_job_role) {
        const date = new Date(item.job_start_date);

        // Convert to the same string format  
        const formatted = date.toISOString();
        const date1 = new Date(item.job_end_date);

        // Convert to the same string format
        const formatted1 = date1.toISOString();

        workexpiences.push({
          "company_name": item.company_name,
          "job_title": item.performed_job_role,
          "job_start_date": formatted,
          "job_end_date": formatted1
        });
      }
    });
    // if company name is null then replace with empty string else store details in one variable
    // workexp.forEach(item => {
    //   if (item.company_name === null) {
    //     item.company_name = "";
    //   }
    // })
    console.log("workexpiences ", workexpiences);
    let modeOfWork = responseUserAdditionalInfoDetails.data.preferred_mode_of_work === null ? "" : responseUserAdditionalInfoDetails.data.preferred_mode_of_work;
    let skill = "";
    skills.forEach(skillObj => {
      skill += skillObj.skill_name + ",";
    });

    // const userDetails1 = responseUserDetails.data[0];
    // const userDetails2

    const userData = {
      "jobId": body.opportunity_id,
      "applicationStatus": "Applied",
      "resumeUrl": responseUserResumeDetails.data[0].yuwaah_resume_url,
      "mobile": responseUserProfileDetails.data[0].primary_phone_number,
      "email": responseUserProfileDetails.data[0].email_id,
      "name": responseUserProfileDetails.data[0].full_name,
      "gender": responseUserProfileDetails.data[0].gender,
      "currentLocation": "",
      "experienceLevel": responseUserProfileDetails.data[0].total_work_experiance > 0 ? responseUserProfileDetails.data[0].total_work_experiance : "Fresher",
      "highestQualification": responseUserProfileDetails.data[0].education_level,
      "yearOfGraduation": "",
      "latestExperience": workexpiences,
      "jobRoles": jobDomains,
      "preferredJobLocations": locations,
      "workMode": ""
    };

    console.log("Payload is ", userData);
    const enrolledResponse = await axios.post(giginApiUrl, userData, { headers: giginHeaders,httpsAgent : httpsagents});
    console.log("Response is ", enrolledResponse);
    let giginResponse;
    if (enrolledResponse.data.status === 'success') {
      giginResponse = {
        "statusCode": 200,
        "message": "Registered Successfully",
        "status": true,
        "redirect_via": 'Easy Apply',
        "link": body.link
      }
    } else {
      giginResponse = {
        "statusCode": 400,
        "message": "Registered Failed",
        "status": false,
        "redirect_via": 'Easy Apply',
        "link": body.link
      }
    }
    console.log("gigin Response ", giginResponse);
    return giginResponse;
  }
  catch (error) {
    console.log("Error from partner api =====> ", error);
    let errObj = { "statusCode": 400, "message": error };
    throw errObj;
  }
}
module.exports = {
  giginEasyApply
};