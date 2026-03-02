const dbConnection = require('../db');
let config = require('../../config/config.json');
const env = require('../../config/env');
let percentageValues = config[env].learnerPercentage;

function learnerProfileDbController() {

    
    this.learnerProfileDetails = async (userMobileNumber) => {

       

        try {
            let result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1`, [userMobileNumber]);
            console.log("db result", result.rows[0]);
            let full_name = (result.rows.length == 1) ? result.rows[0].lrn_first_name : null;
            let primary_phone_number = userMobileNumber;
            let email_id = (result.rows.length == 1) ? result.rows[0].lrn_primary_email : null;
            let gender = (result.rows.length == 1) ? result.rows[0].lrn_gender : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].lrn_highest_education_qualification : null;
            let experience = (result.rows.length == 1) ? result.rows[0].lrn_experiance : null;

            let lrn_date_of_birth = (result.rows.length == 1) ? result.rows[0].lrn_date_of_birth : null;
            let lrn_current_street = (result.rows.length == 1) ? result.rows[0].lrn_current_street : null;
            let lrn_current_city = (result.rows.length == 1) ? result.rows[0].lrn_current_city : null;
            let lrn_current_state = (result.rows.length == 1) ? result.rows[0].lrn_current_state : null;
            let lrn_current_country = (result.rows.length == 1) ? result.rows[0].lrn_current_country : null;
            let lrn_current_location_zip = (result.rows.length == 1) ? result.rows[0].lrn_current_location_zip : null;
            let app_version_used = (result.rows.length == 1) ? result.rows[0].app_version_used : null;
            
            console.log("All values ", userMobileNumber, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used);
            if(result.rows.length === 0 ) {
                await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['INSERT', userMobileNumber, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
            } else{
                await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['UPDATE', userMobileNumber, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
            }
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.learnerProfileDetailsSSO = async (userMobileNumber) => {

       

        try {
            let result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1`, [userMobileNumber]);
            console.log("db result", result.rows[0]);
            let full_name = (result.rows.length == 1) ? result.rows[0].lrn_first_name : null;
            let primary_phone_number = (result.rows.length == 1) ? result.rows[0].primary_phone_number : null;
            let email_id = (result.rows.length == 1) ? result.rows[0].lrn_primary_email : null;
            let gender = (result.rows.length == 1) ? result.rows[0].lrn_gender : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].lrn_highest_education_qualification : null;
            let experience = (result.rows.length == 1) ? result.rows[0].lrn_experiance : null;

            let lrn_date_of_birth = (result.rows.length == 1) ? result.rows[0].lrn_date_of_birth : null;
            let lrn_current_street = (result.rows.length == 1) ? result.rows[0].lrn_current_street : null;
            let lrn_current_city = (result.rows.length == 1) ? result.rows[0].lrn_current_city : null;
            let lrn_current_state = (result.rows.length == 1) ? result.rows[0].lrn_current_state : null;
            let lrn_current_country = (result.rows.length == 1) ? result.rows[0].lrn_current_country : null;
            let lrn_current_location_zip = (result.rows.length == 1) ? result.rows[0].lrn_current_location_zip : null;
            let app_version_used = (result.rows.length == 1) ? result.rows[0].app_version_used : null;
            
            console.log("All values ", userMobileNumber, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used);
            if(result.rows.length === 0 ) {
                await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['INSERT', userMobileNumber, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
            } else{
                await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['UPDATE', userMobileNumber, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
            }
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getLearnerProfileDetails = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        try {
            const result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1`, [user_id]);
            console.log("result--------------learner", result.rows);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getLearnerProfileCompletionDetails = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        try {
            const result = await dbConnection.getClient().query(`select * from learning.get_learner_profile_completion_vw WHERE account_login_id= $1`, [user_id]);
            console.log("result--------------learner profile completion", result.rows);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateLearnerProfileDetails = async (body) => {
         const user_id = body.user_id;
        try {
             console.log('user_id', user_id);
             let result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1`, [user_id]);
             console.log("db result", result.rows.length);

             let full_name = body.full_name;
             let email_id = body.email_id;
             let gender = body.gender;
             let experience = body.experience??'0';
             let education_level = body.education_level??null;
             let primary_phone_number = body.primary_phone_number;

            let lrn_date_of_birth = (result.rows.length == 1) ? result.rows[0].lrn_date_of_birth : null;
            let lrn_current_street = (result.rows.length == 1) ? result.rows[0].lrn_current_street : null;
            let lrn_current_city = (result.rows.length == 1) ? result.rows[0].lrn_current_city : null;
            let lrn_current_state = (result.rows.length == 1) ? result.rows[0].lrn_current_state : null;
            let lrn_current_country = (result.rows.length == 1) ? result.rows[0].lrn_current_country : null;
            let lrn_current_location_zip = (result.rows.length && result.rows[0].lrn_current_location_zip) ? result.rows[0].lrn_current_location_zip : body.current_location_zip;
            let app_version_used = (result.rows.length == 1) ? result.rows[0].app_version_used : null;
             
             console.log("primary_phone_number", primary_phone_number);
             if(result.rows.length === 0 ) {
                 await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['INSERT', user_id, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
             } else{
               
                let response = await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['UPDATE',user_id, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
                console.log(`Updated Successfully.`, response);
            }
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
          
        }
    }

    this.getLearnerSSODetails = async (userName) => {
        try {
            console.log("userName", userName);
            const result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_basic_vw WHERE lrn_primary_phone_number= $1`, [userName]);
            console.log("result.rows[0]", result.rows[0]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesn't exist in DB", "data": result.rowCount };
            }
            let data = result.rows[0].account_login_id;
            return data;
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.saveLearnerProfileDetails = async (body) => {

        const user_id = body.user_id;
        const full_name = body.full_name;
        const email_id = body.email_id;
        const gender = body.gender;
        const education_level = body.education_level??null;
        const experience = body.experience??'0';
        const primary_phone_number = body.primary_phone_number;

        let lrn_date_of_birth = null;
        let lrn_current_street = null;
        let lrn_current_city = null;
        let lrn_current_state = null;
        let lrn_current_country = null;
        let lrn_current_location_zip  = (result.rows.length == 1) ? result.rows[0].lrn_current_location_zip : body.current_location_zip;;
        let app_version_used = null;
       
        try {
            
            await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['INSERT', user_id, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
            
          
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.learnerProfilePercentage = async (body, params) => {
        try {
            const user_id = body.user_id;
            console.log('params:', params);
            const result = await dbConnection.getClient().query(`SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1;`, [`${user_id}`]);
            let basic_profile, preferences, mobile_number_verified;
            console.log('result---', result.rows[0]);
            switch (params.status) {
                case 'basic_profile':
                    basic_profile = percentageValues.profile;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = (result.rows.length == 1) ? result.rows[0].mobile_verification_completion : 0;
                    break;
                case 'preferences':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    preferences = percentageValues.preferences;
                    mobile_number_verified = (result.rows.length == 1) ? result.rows[0].mobile_verification_completion : 0;
                    break;
                case 'profilepreferences':
                    basic_profile = percentageValues.profile;
                    preferences = percentageValues.preferences;
                    mobile_number_verified = (result.rows.length == 1) ? result.rows[0].mobile_verification_completion : 0;
                    break;
                case 'profilepreferencesSSO':
                    console.log('inside profilepreferencesSSO');
                    basic_profile = percentageValues.profile;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = (result.rows.length == 1) ? result.rows[0].mobile_verification_completion : 0;
                    break;
                case 'profilepreferencesMob':
                    console.log('inside profilepreferencesMob');
                    basic_profile = percentageValues.profile;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = percentageValues.mobile_number_verified;
                    break;
                case 'mobile_number_verified':
                    console.log('inside mobile_number_verified');
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = percentageValues.mobile_number_verified;
                    break;
                case 'mobile_number':
                    console.log('inside mobile_number');
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = percentageValues.mobile_number_verified;
                    break;
                case 'SSO':
                    console.log('inside SSO');
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = (result.rows.length == 1) ? result.rows[0].mobile_verification_completion : 0;
                    break;
                default:
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    mobile_number_verified = (result.rows.length == 1) ? result.rows[0].mobile_verification_completion : 0;
                    break;
            }

            if (result.rowCount == 0) {
                await dbConnection.getClient().query(`call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)`, ['INSERT', `${user_id}`, `${basic_profile}`, `${preferences}`, `${mobile_number_verified}`]);
            }
            else {
                await dbConnection.getClient().query(`call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)`, ['UPDATE', `${user_id}`, `${basic_profile}`,  `${preferences}`, `${mobile_number_verified}`]);
            }
            return ({ "statusCode": 200, "message": "Profile percentage added", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.verifySSOMobileNumberDetails = async (userEmail, userMobileNumber) => {
        try {
            const result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1`, [userEmail]);
            console.log("db result in verify sso", result.rows[0]);
            let full_name = (result.rows.length == 1) ? result.rows[0].lrn_first_name : null;
            let last_name = null;
            let email_id = (result.rows.length == 1) ? result.rows[0].lrn_primary_email : null;
            let gender = (result.rows.length == 1) ? result.rows[0].lrn_gender : null;
            let experience = (result.rows.length == 1) ? result.rows[0].lrn_experiance : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].lrn_highest_education_qualification : null;
            let primary_phone_number = userMobileNumber;
            let lrn_date_of_birth = (result.rows.length == 1) ? result.rows[0].lrn_date_of_birth : null;
            let lrn_current_street = (result.rows.length == 1) ? result.rows[0].lrn_current_street : null;
            let lrn_current_city = (result.rows.length == 1) ? result.rows[0].lrn_current_city : null;
            let lrn_current_state = (result.rows.length == 1) ? result.rows[0].lrn_current_state : null;
            let lrn_current_country = (result.rows.length == 1) ? result.rows[0].lrn_current_country : null;
            let lrn_current_location_zip = (result.rows.length == 1) ? result.rows[0].lrn_current_location_zip : null;
            let app_version_used = (result.rows.length == 1) ? result.rows[0].app_version_used : null;
            await dbConnection.getClient().query(`call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['UPDATE',userEmail, full_name, primary_phone_number, email_id, gender, education_level, experience, lrn_date_of_birth, lrn_current_street, lrn_current_city, lrn_current_state, lrn_current_country, lrn_current_location_zip, app_version_used]);
          
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }
}

module.exports = new learnerProfileDbController();