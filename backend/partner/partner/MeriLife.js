let config = require('../../config/config.json');
const env = require('../../config/env');
const axios = require('axios');
const https = require('https');
const FormData = require('form-data');
const volunteerController = require('../../db_models/volunteer/volunteer-profile.model');
const meriLife = async (body) => {
        // get Authorization token
        const agent = new https.Agent({
          rejectUnauthorized: false,
      });
        try{
        console.log("In Merilife registration");
        const AuthorizationApiUrl = config[env]['merilife'].authorizationUrl;
        const JoinSocialOpportunitiesApiUrl = config[env]['merilife'].joinopportunitiesUrl;
        const username = config[env]['merilife'].username;
        const password = config[env]['merilife'].password;
       
        // const httpsagent = new https.Agent({
        //     rejectUnauthorized: false
        // });
 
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
 
            // payload for joining opportunity
            const responseUserDetails = await volunteerController.getVolunteerProfileDetails(body.user_id);
            console.log("User Details response ", responseUserDetails);
            const userDetails = responseUserDetails.data[0];
 
            const formUserData = new FormData();
            formUserData.append('user_id', userDetails.vol_primary_phone_number);
            formUserData.append('social_opportunities_id', body.opportunity_id);
            formUserData.append('joining_message', body.message);
            formUserData.append('mobile', userDetails.vol_primary_phone_number);
            formUserData.append('name', userDetails.vol_first_name);
 
            const registerHeaders = {
                'app-key' : config[env]['merilife'].appkey,
                'apitoken': token
            }
            const options1 = {
              httpsAgent: agent,
              headers: registerHeaders
          };
            console.log("Register headers: ", registerHeaders);
             // calling Registration api
             const registerResponse =  await axios.post(JoinSocialOpportunitiesApiUrl, formUserData, options1);
             console.log("Register Response ", registerResponse.data);
             if(registerResponse.data.status){
                let meriLifeResponse ={
                    "statusCode": 200,
                    "message": 'Applied',
                    "status": registerResponse.data.status,
                    "redirect_via": 'Easy Apply',
                    "link": ''
                }
                console.log("Merilife Response ", meriLifeResponse);
                return meriLifeResponse;
             } else{
                  let meriLifeResponse ={
                "statusCode": 400,
                "message": registerResponse.data.message,
                "status": registerResponse.data.status,
                "redirect_via": 'Easy Apply',
                "link": ''
            }
            console.log("Merilife Response ", meriLifeResponse);
            return meriLifeResponse;
        }                    
 
        } catch (error) {
            console.log("Error from partner api =====> ", error);
            let errObj = {"statusCode": 400, "message": error};
            throw errObj;
        }
 
}
 
module.exports = meriLife;