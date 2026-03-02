const dbConnection = require('../db');


function PathwaysAdminDBModel() {

    this.getPathwaysProfileDetailsDB = async (phoneNumber) => {
        console.log("user_id: ", phoneNumber);
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_pathway_user_profile_vw where user_phone_number = $1`, [phoneNumber]);
            console.log("result--------------", result.rows[0]);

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

    this.createPathwaysProfileDetailsDB = async (body, userMobileNumber) => {
        console.log('mobile number', userMobileNumber);
       
        try {
            let result = await dbConnection.getClient().query(`select * from pathways.get_pathway_user_profile_vw WHERE user_phone_number= $1`, [userMobileNumber]);
            console.log("db result", result.rows[0]);
            let first_name = body.first_name;
            let last_name = body.last_name;
            let gender = body.gender;
            let date_of_birth = body.date_of_birth;
            let education_level = body.education_level;
            let monthly_family_income_range = body.monthly_family_income_range;
            let user_email = body.user_email;
            let house_no =body.house_no;
            let area_locality =body.area_locality;
            let city =body.city;
            let loc_state =  body.loc_state;
            let pin_code =  body.pin_code;
            let landmark = body.landmark;
            let profile_photo_url = body.profile_photo_url;
            if(result.rows.length === 0 ) {
                await dbConnection.getClient().query(`call pathways.create_update_pathway_user_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`, ['INSERT', userMobileNumber, first_name, last_name, gender, date_of_birth, education_level, monthly_family_income_range, user_email, house_no, area_locality, city, loc_state, pin_code, landmark, profile_photo_url]);
            } else{
                await dbConnection.getClient().query(`call pathways.create_update_pathway_user_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`, ['UPDATE', userMobileNumber, first_name, last_name, gender, date_of_birth, education_level, monthly_family_income_range, user_email, house_no, area_locality, city, loc_state, pin_code, landmark, profile_photo_url]);
            }
            console.log('inside db model');
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }  

    this.updatePathwaysProfileDetailsDB = async (body, userMobileNumber) => {
        console.log('mobile number', userMobileNumber);
       
        try {
            let result = await dbConnection.getClient().query(`select * from pathways.get_pathway_user_profile_vw WHERE user_phone_number= $1`, [userMobileNumber]);
            console.log("db result", result.rows[0]);
            let first_name = body.first_name ;
            let last_name = body.last_name;
            let gender = body.gender;
            let date_of_birth = body.date_of_birth;
            let education_level = body.education_level;
            let monthly_family_income_range = body.monthly_family_income_range;
            let user_email = body.user_email;
            let house_no = body.house_no;
            let area_locality = body.area_locality;
            let city = body.city;
            let loc_state = body.loc_state;
            let pin_code = body.pin_code;
            let landmark = body.landmark;
            let profile_photo_url = body.profile_photo_url;
            let digital_proficiency_level = body.digital_proficiency_level;
            let engilsh_proficiency_level = body.engilsh_proficiency_level;
            let program_code = body.program_code;
            let unit = body.unit;
            let user_program = body.user_program;
            let institute_district = body.institute_district;
            let institute_state = body.institute_state;
            let institute_name = body.institute_name;
            let identity_document = body.identity_document;
            let reason_for_learning_new_skills = body.reason_for_learning_new_skills;
            let earn_at_my_own_time = body.earn_at_my_own_time;
            let job_preferences_mobility = body.job_preferences_mobility;
            let job_preferences_nature_of_job = body.job_preferences_nature_of_job;
            let job_preferences_qualification = body.job_preferences_qualification;
            let job_preferences_desired_time = body.job_preferences_desired_time;
            let job_experiance = body.job_experiance;
            let run_a_business = body.run_a_business;
            
            await dbConnection.getClient().query(`call pathways.create_update_pathway_user_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19, $20, $21, $22, $23, $24, $25, $26, $27, $28, $29, $30, $31, $32, $33)`, ['UPDATE', userMobileNumber, first_name, last_name, gender, date_of_birth, education_level, monthly_family_income_range, user_email, house_no, area_locality, city, loc_state, pin_code, landmark, profile_photo_url, digital_proficiency_level, engilsh_proficiency_level, program_code, unit, user_program, institute_district, institute_state, institute_name, identity_document, reason_for_learning_new_skills, earn_at_my_own_time, job_preferences_mobility, job_preferences_nature_of_job, job_preferences_qualification, job_preferences_desired_time, job_experiance, run_a_business]);
            console.log('inside db model');
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.userProfileDetails = async (userMobileNumber) => {
        console.log('mobile number', userMobileNumber);
       
        try {
            let result = await dbConnection.getClient().query(`select * from pathways.get_pathway_user_profile_vw WHERE user_phone_number= $1`, [userMobileNumber]);
            console.log("db result", result.rows[0]);
            let first_name = (result.rows.length == 1) ? result.rows[0].first_name : null;
            let last_name = (result.rows.length == 1) ? result.rows[0].last_name : null;
            let gender = (result.rows.length == 1) ? result.rows[0].gender : null;
            let date_of_birth = (result.rows.length == 1) ? result.rows[0].date_of_birth : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].education_level : null;
            let monthly_family_income_range = (result.rows.length == 1) ? result.rows[0].monthly_family_income_range : null;
            let user_email = (result.rows.length == 1) ? result.rows[0].user_email : null;
            let house_no = (result.rows.length == 1) ? result.rows[0].house_no : null;
            let area_locality = (result.rows.length == 1) ? result.rows[0].area_locality : null;
            let city = (result.rows.length == 1) ? result.rows[0].city : null;
            let loc_state = (result.rows.length == 1) ? result.rows[0].loc_state : null;
            let pin_code = (result.rows.length == 1) ? result.rows[0].pin_code : null;
            let landmark = (result.rows.length == 1) ? result.rows[0].landmark : null;
            if(result.rows.length === 0 ) {
                await dbConnection.getClient().query(`call pathways.create_update_pathway_user_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['INSERT', userMobileNumber, first_name, last_name, gender, date_of_birth, education_level, monthly_family_income_range, user_email, house_no, area_locality, city, loc_state, pin_code, landmark]);
            } else{
                await dbConnection.getClient().query(`call pathways.create_update_pathway_user_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)`, ['UPDATE', userMobileNumber, first_name, last_name, gender, date_of_birth, education_level, monthly_family_income_range, user_email, house_no, area_locality, city, loc_state, pin_code, landmark]);
            }
            console.log('inside db model');
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }
}

module.exports = new PathwaysAdminDBModel();