const dbConnection = require('../db');
let config = require('../../config/config.json');
const env = require('../../config/env');
let percentageValues = config[env].employerPercentage;

function ProfileDbController() {
    this.employerProfileDetails = async (body) => {
        const user_id = body.user_id;
        const employer_account_login_id = body.user_id;
        const full_name = body.full_name;
        const employer_official_email = body.employer_official_email;

        try {
            await dbConnection.getClient().query(`call public.create_update_employer_profile($1, $2, $3, $4, $5)`, ['INSERT', user_id, employer_account_login_id, full_name, employer_official_email]);
            return { "statusCode": 201, "message": "Created", "data": {} };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.employerProfileUIDDetails = async (body) => {
        const user_id = body.user_id;
        const uid_feedback = body.uid_feedback;

        try {
            await dbConnection.getClient().query(`call public.create_update_employer_profile_uid($1, $2, $3)`, ['UPDATE', user_id, uid_feedback]);
            return { "statusCode": 200, "message": "UID_feedback saved in DB", "data": {} };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.getEmployerProfileDetails = async (auth) => {
        const user_id = auth;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1`, [user_id]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.updateEmployerProfileDetails = async (body) => {
        const user_id = body.user_id;
        const employer_account_login_id = body.user_id;
        const full_name = body.full_name;
        const employer_official_email = body.employer_official_email;

        try {
            await dbConnection.getClient().query(`call public.create_update_employer_profile($1, $2, $3, $4, $5)`, ['UPDATE', user_id, employer_account_login_id, full_name, employer_official_email]);
            return { "statusCode": 200, "message": "Updated", "data": {} };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.employerProfileSignUp = async (employer_id) => {
        console.log("Employer login id====>", employer_id);
        let result = await dbConnection.getClient().query(`select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1`, [employer_id]);
        console.log("db result", result.rows[0]);

        try {
            const user_id = employer_id;
            const employer_account_login_id = employer_id;
            const full_name = (result.rows.length == 1) ? result.rows[0].full_name : null;
            const employer_official_email = (result.rows.length == 1) ? result.rows[0].employer_official_email : null;
            if (result.rows.length === 0) {
                await dbConnection.getClient().query(`call public.create_update_employer_profile($1, $2, $3, $4, $5)`, ['INSERT', user_id, employer_account_login_id, full_name, employer_official_email]);
            } else {
                await dbConnection.getClient().query(`call public.create_update_employer_profile($1, $2, $3, $4, $5)`, ['UPDATE', user_id, employer_account_login_id, full_name, employer_official_email]);
            }
            return { "statusCode": 201, "message": "Created", "data": {} };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.getEmployerSSODetails = async (userName) => {
        try {
            console.log("userName", userName);
            const result = await dbConnection.getClient().query(`select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1`, [userName]);
            console.log("result.rows", result.rows[0]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details do not exist in DB", "data": result.rowCount };
            }
            let data = result.rows[0].employer_account_login_id;
            return data;
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.getEmployerProfilePercentage = async (auth) => {
        const user_id = auth;

        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_profile_completion_vw WHERE employer_id= $1`, [user_id]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details do not exist in DB", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.employerProfilePercentage = async (body, params) => {
        try {
            const user_id = body.user_id;
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;`, [user_id]);
            let basic_profile, company_details, about_company, documents_verified, company_verification;

            switch (params.status) {
                case 'basic_profile':
                    basic_profile = percentageValues.basic_profile_completion;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = (result.rows.length == 1) ? result.rows[0].documents_verified : 0;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                case 'company_details':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = percentageValues.company_details;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = (result.rows.length == 1) ? result.rows[0].documents_verified : 0;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                case 'about_company':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = percentageValues.about_company;
                    documents_verified = (result.rows.length == 1) ? result.rows[0].documents_verified : 0;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                case 'documents_verified_pan':
                    let sumpan = result.rows[0].documents_verified + percentageValues.documents_verified_pan;
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = sumpan;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                case 'documents_verified_telephone':
                    let sumtel = result.rows[0].documents_verified + percentageValues.documents_verified_telephone;
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = sumtel;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                case 'company_verification':
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = (result.rows.length == 1) ? result.rows[0].documents_verified : 0;
                    company_verification = percentageValues.company_verification;
                    break;
                case 'delete_docs_pan':
                    let minuspan = (result.rows.length == 1) ? (result.rows[0].documents_verified - percentageValues.documents_verified_pan) : 0;
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = (minuspan < 0) ? 0 : minuspan;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                case 'delete_docs_telephone':
                    let minustel = (result.rows.length == 1) ? (result.rows[0].documents_verified - percentageValues.documents_verified_telephone) : 0;
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = (minustel < 0) ? 0 : minustel;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
                default:
                    basic_profile = (result.rows.length == 1) ? result.rows[0].basic_profile_completion : 0;
                    company_details = (result.rows.length == 1) ? result.rows[0].company_details : 0;
                    about_company = (result.rows.length == 1) ? result.rows[0].about_company : 0;
                    documents_verified = (result.rows.length == 1) ? result.rows[0].documents_verified : 0;
                    company_verification = (result.rows.length == 1) ? result.rows[0].company_verification : 0;
                    break;
            }

            if (result.rowCount == 0) {
                await dbConnection.getClient().query(`call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)`, ['INSERT', `${user_id}`, `${basic_profile}`, `${company_details}`, `${about_company}`, `${documents_verified}`, `${company_verification}`]);
            } else {
                await dbConnection.getClient().query(`call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)`, ['UPDATE', `${user_id}`, `${basic_profile}`, `${company_details}`, `${about_company}`, `${documents_verified}`, `${company_verification}`]);
            }

            return { "statusCode": 200, "message": "Profile percentage added", "data": {} };
        } catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }
}

module.exports = new ProfileDbController();
