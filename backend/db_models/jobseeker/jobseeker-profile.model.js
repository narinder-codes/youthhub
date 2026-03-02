const dbConnection = require('../db');
let config = require('../../config/config.json');
const env = require('../../config/env');
let percentageValues = config[env].percentage;

function profileDbController() {

    
    this.jobseekerProfileDetails = async (body) => {

        const user_id = body.user_id;
        const full_name = body.full_name;
        const last_name = null;
        const email_id = body.email_id;
        const gender = body.gender;
        const education_level = body.education_level??null;
        const total_work_experiance = body.total_work_experiance??'0';
        const phone_number = body.phone_number;
        const secondary_phone_number = null;
        const current_job_title = body.current_job_title;
        const date_of_birth = null;
        const current_address = null;
        const current_city = null;
        const current_state = null;
        const current_country = null;
        const current_location_zip = body.current_location_zip;
        const last_month_salary = null;

        try {
            
            await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`, ['INSERT', user_id, full_name, last_name, email_id, gender, education_level, total_work_experiance, phone_number, secondary_phone_number, current_job_title, date_of_birth, current_address, current_city, current_state, current_country, current_location_zip, last_month_salary]);
            
          
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.getJobseekerProfileDetails = async (auth) => {

        const user_id = auth;
        console.log("user_id: ", user_id);
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [user_id]);
            console.log("result", result);


            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.updateJobseekerProfileDetails = async (body) => {
         const user_id = body.user_id;
      
        try {
             console.log('user_id', user_id);
             let result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [user_id]);
             console.log("db result", result.rows[0]);

            
             let full_name = (result.rows[0].full_name == null) ? body.full_name : result.rows[0].full_name;
             let last_name = null;
             let email_id = body.email_id;
             let gender = (result.rows[0].gender == null) ? body.gender : result.rows[0].gender;
             let total_work_experiance = body.total_work_experiance??'0';
             let education_level = body.education_level??null;
             let primary_phone_number = (result.rows.length == 1) ? result.rows[0].primary_phone_number : null;
             let secondary_phone_number = body.secondary_phone_number;
             let current_job_title = body.current_job_title;
             let date_of_birth = body.date_of_birth;
             let current_address = body.address;
             let current_city = null;
             let current_state = null;
             let current_country = null;
             let current_location_zip = (result.rows[0].current_location_zip == null) ? body.current_location_zip : result.rows[0].current_location_zip;
             let last_month_salary = result.rows[0].last_month_salary;
             console.log("last_month_salary", result.rows[0].last_month_salary);
             if(result.rows.length === 0 ) {
                 await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, ['INSERT', user_id, full_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, secondary_phone_number, current_job_title]);
             } else{
              
                let response = await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`, ['UPDATE', user_id, full_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, secondary_phone_number, current_job_title, date_of_birth, current_address, current_city, current_state, current_country, current_location_zip, last_month_salary]);
                console.log(`Updated Successfully.`, response);
            }
           
            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
          
        }
    }

    this.getProfilePercentage = async (auth) => {
        const user_id = auth;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_completion_vw WHERE account_login_id= $1`, [`${user_id}`]);
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesn't exist in DB", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    
    this.jobseekerProfileUIDDetails = async (body) => {

        const user_id = body.user_id;
        const uid_feedback = body.uid_feedback;

        try {
            
            await dbConnection.getClient().query(`call public.create_update_job_seeker_profile_uid($1, $2, $3)`, ['UPDATE', `${user_id}`, `${uid_feedback}`]);
            
          
            return ({ "statusCode": 200, "message": "UID_feedback saved in DB", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }
 
    this.jobseekerEmailVerifiedDetails = async (body, params) => {

        const user_id = body.user_id;
       
        try {
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1;`, [`${user_id}`]);
            if(params.status === 'email_updated') {
                let basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                let complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                let preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                let education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                let experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                let cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                let email_verified = 0;

                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', `${user_id}`, `${basic_profile}`, `${complete_profile}`, `${preferences}`, `${education}`, `${experience}`, `${cv}`, `${email_verified}`]);
            }   
            return ({ "statusCode": 200, "message": "Email verified percentage updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.getSSODetails = async (userName) => {
        try {
            console.log("userName", userName);
            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_social_media_mapping_vw WHERE primary_phone_number= $1`, [userName]);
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

    this.profilePercentage = async (body, params) => {
        try {
            const user_id = body.user_id;
            console.log("params.email_verification_popup----", params.email_verification_popup);
            let email_verification_flag = Number(params.email_verification_popup);
            console.log("params.email_verification_popup----", typeof(params.email_verification_popup));
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1;`, [`${user_id}`]);
            let basic_profile, complete_profile, preferences, education, experience, cv, email_verified, email_verification_popup;

            switch (params.status) {
                case 'basic_profile':
                    basic_profile = percentageValues.basic_profile;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'complete_profile':
                    console.log("inside complete profile");
                    basic_profile = percentageValues.basic_profile;
                    complete_profile = percentageValues.complete_profile;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == "null" || email_verification_flag == "undefined" || email_verification_flag == null || email_verification_flag == undefined) ? email_verification_flag : 0;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'preferences':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = percentageValues.preferences;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'profilepreferences':
                    basic_profile = percentageValues.basic_profile;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = percentageValues.preferences;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'education':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = percentageValues.education;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'experience':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = percentageValues.experience;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'cv':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = percentageValues.cv;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                case 'delete_cv':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break; 
                case 'email_verified':
                    console.log('inside email_verified');
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = percentageValues.email_verified;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
                default:
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    complete_profile = (result.rows.length == 1) ? result.rows[0].complete_profile_completion : 0;
                    preferences = (result.rows.length == 1) ? result.rows[0].preferences_completion : 0;
                    education = (result.rows.length == 1) ? result.rows[0].education_completion : 0;
                    experience = (result.rows.length == 1) ? result.rows[0].experience_completion : 0;
                    cv = (result.rows.length == 1) ? result.rows[0].cv_completion : 0;
                    email_verified = (result.rows.length == 1) ? result.rows[0].email_verified_completion : 0;
                    //email_verification_popup = (email_verification_flag == null || email_verification_flag == undefined) ? 0 : email_verification_flag;
                    if (email_verification_flag !== 1 && email_verification_flag !== 0) {
                        console.log("inside if email_verification_flag");
                        email_verification_flag = 0;
                    } else {
                        console.log("inside if else email_verification_flag");
                    }
                    break;
            }

            if (result.rowCount == 0) {
                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', `${user_id}`, `${basic_profile}`, `${complete_profile}`, `${preferences}`, `${education}`, `${experience}`, `${cv}`, `${email_verified}`, email_verification_flag]);
            }
            else {
                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['UPDATE', `${user_id}`, `${basic_profile}`, `${complete_profile}`, `${preferences}`, `${education}`, `${experience}`, `${cv}`, `${email_verified}`, email_verification_flag]);
            }
            return ({ "statusCode": 200, "message": "Profile percentage added", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.socialLoginDetails = async (userEmail) => {
      
        try {
            let result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [userEmail]);
            console.log("db result", result.rows[0]);
            let full_name = (result.rows.length == 1) ? result.rows[0].full_name : null;
            let last_name = null;
            let email_id = (result.rows.length == 1) ? result.rows[0].email_id : null;
            let gender = (result.rows.length == 1) ? result.rows[0].gender : null;
            let total_work_experiance = (result.rows.length == 1) ? result.rows[0].total_work_experiance : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].education_level : null;
            let primary_phone_number = (result.rows.length == 1) ? result.rows[0].primary_phone_number : null;
            let secondary_phone_number = (result.rows.length == 1) ? result.rows[0].secondary_phone_number : null;
            let current_job_title = (result.rows.length == 1) ? result.rows[0].current_job_title : null;
            let date_of_birth = (result.rows.length == 1) ? result.rows[0].date_of_birth : null;
            let current_street = (result.rows.length == 1) ? result.rows[0].current_address : null;
            if(result.rows.length === 0 ) {
                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', userEmail, full_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, current_job_title]);
            } else{
                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`, ['UPDATE', userEmail, full_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, secondary_phone_number, current_job_title, date_of_birth, current_street ]);
            }
            
            
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.mobileNumberDetails = async (userMobileNumber, email = null, name = null) => {
        console.log('mobile number', userMobileNumber);
       
        try {
            let result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [userMobileNumber]);
            console.log("db result", result.rows[0]);
            let first_name = (name == null && result.rows.length == 1) ? result.rows[0].full_name : name;
            let last_name = null;
            let email_id = (email == null && result.rows.length == 1) ? result.rows[0].email_id : email;
            let gender = (result.rows.length == 1) ? result.rows[0].gender : null;
            let total_work_experiance = (result.rows.length == 1) ? result.rows[0].total_work_experiance : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].education_level : null;
            let primary_phone_number = userMobileNumber;
            let secondary_phone_number = (result.rows.length == 1) ? result.rows[0].secondary_phone_number : null;
            let current_job_title = (result.rows.length == 1) ? result.rows[0].current_job_title : null;
            let date_of_birth = (result.rows.length == 1) ? result.rows[0].date_of_birth : null;
            let current_street = (result.rows.length == 1) ? result.rows[0].current_address : null;
            if(result.rows.length === 0 ) {
                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', userMobileNumber, first_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, current_job_title]);
            } else{
                await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`, ['UPDATE', userMobileNumber, first_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, secondary_phone_number, current_job_title, date_of_birth, current_street]);
            }
            console.log('inside db model');
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.verifySSOMobileNumberDetails = async (userEmail, userMobileNumber) => {
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [userEmail]);
            console.log("db result in verify sso", result.rows[0]);
            let full_name = (result.rows.length == 1) ? result.rows[0].full_name : null;
            let last_name = null;
            let email_id = (result.rows.length == 1) ? result.rows[0].email_id : null;
            let gender = (result.rows.length == 1) ? result.rows[0].gender : null;
            let total_work_experiance = (result.rows.length == 1) ? result.rows[0].total_work_experiance : null;
            let education_level = (result.rows.length == 1) ? result.rows[0].education_level : null;
            let primary_phone_number = userMobileNumber;
            let secondary_phone_number = (result.rows.length == 1) ? result.rows[0].secondary_phone_number : null;
            let current_job_title = (result.rows.length == 1) ? result.rows[0].current_job_title : null;
            let date_of_birth = (result.rows.length == 1) ? result.rows[0].date_of_birth : null;
            let current_street = (result.rows.length == 1) ? result.rows[0].current_address : null;
            await dbConnection.getClient().query(`call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`, ['UPDATE', userEmail, full_name, last_name, email_id, gender, education_level, total_work_experiance, primary_phone_number, secondary_phone_number, current_job_title, date_of_birth, current_street ]);
          
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.deleteAccountDetails = async(body) =>{

        const user_id = body.user_id;
        const closing_comments = body.closing_comments;
        console.log("delete ", body);

        try {
            let result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [user_id]);
            console.log("db result", result.rows[0]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesn't exist in DB"};
            } else{
                await dbConnection.getClient().query(`call public.delete_user_profile($1,$2,$3)`,['DELETE',user_id,closing_comments]);
                return ({ "statusCode": 200, "message": "User deleted successfully", "data": {} });
            }
            
        }
        catch(err){
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }


}

module.exports = new profileDbController();