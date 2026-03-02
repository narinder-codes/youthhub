let config = require("../../config/config.json");
const env = require("../../config/env");
const axios = require("axios");
const https = require('https');
// const partnerModel = require("../../db_models/partner/partner.model");
const profileDbController = require('../../db_models/jobseeker/jobseeker-profile.model');
const cvbuildingModel = require('../../db_models/jobseeker/cv-building.model');
// process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const coms = async (body) => {
  try {
    console.log("In 2Coms");
    const comsAuthorizationUrl = config[env]["2coms"].AuthorizationUrl;
    const comsApiUrl = config[env]["2coms"].url;

    const httpsagent1 = new https.Agent({
      rejectUnauthorized: false
  });

    // calling Authorization
    const authorizationResponse = await axios.post(`${comsAuthorizationUrl}?refresh_token=${config[env]["2coms"].refresh_token}&client_id=${config[env]["2coms"].client_id}&client_secret=${config[env]["2coms"].client_secret}&grant_type=refresh_token`,
        {},
        {httpsAgent : httpsagent1});
    console.log("Authorization Response: " + authorizationResponse);
    console.log("Authorization Response: " + JSON.stringify(authorizationResponse.data));

    const AccessToken = authorizationResponse?.data.access_token;
    console.log("Access Token: " + AccessToken);
    const responseUserProfileDetails = await profileDbController.getJobseekerProfileDetails(body.user_id);
    const resumeDetails = await cvbuildingModel.getJobseekerResumeDetails(body.user_id);
    console.log("User Details response1 ", responseUserProfileDetails);
    console.log("Resume Details ", resumeDetails);
    const userData = {
        "data": [{
            "Last_Name": responseUserProfileDetails.data[0].full_name,
            "First_Name": " ",
            "Email": responseUserProfileDetails.data[0].email_id,
            "Mobile": responseUserProfileDetails.data[0].primary_phone_number,
            "City": " ",
            "Source": "YouthHub"
        }]
    }
    const userResume = resumeDetails.data[0].yuwaah_resume_url;
    // const userData = {
    //     "data": [{
    //         "Last_Name": 'S',
    //         "First_Name": "Rohith",
    //         "Email": '',
    //         "Mobile": '',
    //         "City": "Bengaluru"
    //     }]
    // }
    
    const insertResponse = await axios.post(comsApiUrl,userData,
        {headers: {
            'Authorization': 'Zoho-oauthtoken '+AccessToken,
            'Content-Type':'application/json'
        }, httpsAgent : httpsagent1});

        console.log("Insert Response: " + insertResponse);
        console.log("Insert Response: " + JSON.stringify(insertResponse.data));

        const userId = insertResponse?.data.data[0].details.id;

        const associatePayload = {
            "data": [
                {
                    "jobids": [
                        body.opportunity_id   //replace with original Job ID
                    ],
                    "ids": [
                        userId
                    ],
                    "comments": "Record successfully associated"
                }
            ]
        }
        const associateRecordResponse = await axios.put(`${comsApiUrl}/actions/associate`,associatePayload,
            {headers: {
            'Authorization': 'Zoho-oauthtoken '+AccessToken,
            'Content-Type':'application/json'
        }, httpsAgent : httpsagent1});

        
        console.log("Associate Record Response: " + associateRecordResponse);
        console.log("Associate Record Response: " + JSON.stringify(associateRecordResponse.data));

        if(associateRecordResponse.data.data[0].status != "success"){
        console.log("Error from Associate Record =====> ", associateRecordResponse.data.data[0].message);
        let errObj = { statusCode: 400, message: associateRecordResponse.data.data[0].message };
        throw errObj;
        }

        // upload Resume
        // const userResume = 'https://yuwspkuatstr3.blob.core.windows.net/uploadresume-test/1721637743544-yuwaahresume.pdf';
        const uploadResumeResponse = await axios.post(`${comsApiUrl}/${userId}/Attachments?attachments_category=Resume&attachments_category_id=25955000000017197&attachment_url=${userResume}`,{},
            {headers: {
                'Authorization': 'Zoho-oauthtoken '+AccessToken,
                'Content-Type':'application/json'
            }, httpsAgent : httpsagent1});

        console.log("Upload Resume Response: " + uploadResumeResponse);
        console.log("Upload Resume Response: " + JSON.stringify(uploadResumeResponse.data));

        if(uploadResumeResponse.data.data[0].status !== "success"){
            console.log("Error from Associate Record =====> ", uploadResumeResponse.data.data[0].message);
            let errObj = { statusCode: 400, message: uploadResumeResponse.data.data[0].message };
            throw errObj;
            }

            let comsResponse;
              comsResponse = {
                statusCode: 200,
                message: "Applied Successfully",
                status: true,
                redirect_via: "Easy Apply",
                link: body.link,
              };
              console.log("2coms Response ", comsResponse); 
            return comsResponse;

  } catch (error) {
    console.log("Error from partner api =====> ", error);
    if(error?.message === 'you are not allowed to attach more than one file to this category'){
        return {
          statusCode: 200,
          message: "Applied Successfully",
          status: true,
          redirect_via: "Easy Apply",
          link: body.link,
        };
    }else{
        let errObj = { statusCode: 400, message: error };
        throw errObj;
    }
  }
};

module.exports = coms;
