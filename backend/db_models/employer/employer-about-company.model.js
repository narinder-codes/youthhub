const dbConnection = require('../db');

function employerAboutCompanyDbController() {

    
    this.employerAboutCompany = async (body) => {
        const user_id = body.user_id;
        const employer_account_login_id = body.user_id;
        const employer_domain_name = body.employer_domain_name;
        const employer_no_of_employees = body.employer_no_of_employees;
        const employer_company_category = body.employer_company_category;
        const employer_yearly_turn_over = body.employer_yearly_turn_over;
        const employer_company_website  = body.employer_company_website ;
        const employer_company_facebook_link = body.employer_company_facebook_link;
        const employer_company_lnkedin_link = body.employer_company_lnkedin_link;
        const employer_company_twitter_link = body.employer_company_twitter_link;
        try {
            await dbConnection.getClient().query(`call public.create_update_employer_about_company($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, ['INSERT', `${user_id}`,`${employer_account_login_id}`, `${employer_domain_name}`, `${employer_no_of_employees}`, `${employer_company_category}`, `${employer_yearly_turn_over}`, `${employer_company_website}`, `${employer_company_facebook_link}`, `${employer_company_lnkedin_link}`, `${employer_company_twitter_link}`]);
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.getEmployerAboutCompany = async (auth) => {
        const user_id = auth;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_about_company_vw WHERE employer_account_login_id= $1`, [`${user_id}`]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.updateEmployerAboutCompany = async (body) => {
        const user_id = body.user_id;
        const employer_account_login_id = body.user_id;
        const employer_domain_name = body.employer_domain_name;
        const employer_no_of_employees = body.employer_no_of_employees;
        const employer_company_category = body.employer_company_category;
        const employer_yearly_turn_over = body.employer_yearly_turn_over;
        const employer_company_website  = body.employer_company_website ;
        const employer_company_facebook_link = body.employer_company_facebook_link;
        const employer_company_lnkedin_link = body.employer_company_lnkedin_link;
        const employer_company_twitter_link = body.employer_company_twitter_link;

        try {
            await dbConnection.getClient().query(`call public.create_update_employer_about_company($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, ['UPDATE', `${user_id}`,`${employer_account_login_id}`, `${employer_domain_name}`, `${employer_no_of_employees}`, `${employer_company_category}`, `${employer_yearly_turn_over}`, `${employer_company_website}`, `${employer_company_facebook_link}`, `${employer_company_lnkedin_link}`, `${employer_company_twitter_link}`]);
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
            
        }
    }
}

module.exports = new employerAboutCompanyDbController();