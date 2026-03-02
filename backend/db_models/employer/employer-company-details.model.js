const dbConnection = require('../db');

function employerCompanyDetailsDbController() {

    
    this.employerCompanyDetails = async (body) => {
        

        const user_id = body.user_id;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1`, [`${user_id}`]);

            const employer_account_login_id = body.user_id;
            const employer_company_name = (result.rows[0].employer_company_name == null) ? body.employer_company_name : result.rows[0].employer_company_name;
            const employer_company_phone_number = body.employer_company_phone_number;
            const employer_company_email_id = (result.rows[0].employer_company_email_id == null) ? body.employer_company_email_id : result.rows[0].employer_company_email_id;
            const employer_office_address = body.employer_office_address;
            const employer_company_pan_number  = (result.rows[0].employer_company_pan_number == null) ? body.employer_company_pan_number : result.rows[0].employer_company_pan_number;
            const employer_address_proof = body.employer_address_proof;
            const employer_utility_bill = body.employer_utility_bill;

            await dbConnection.getClient().query(`call public.create_update_employer_company_details($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', `${user_id}`,`${employer_account_login_id}`, `${employer_company_name}`, `${employer_company_phone_number}`, `${employer_company_email_id}`, `${employer_office_address}`, `${employer_company_pan_number}`, `${employer_address_proof}`, `${employer_utility_bill}`]);
            
          
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.getEmployerCompanyDetails = async (auth) => {

        const user_id = auth;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_company_details_vw WHERE employer_account_login_id= $1`, [`${user_id}`]);
           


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

    this.updateEmployerCompanyDetails = async (body) => {

        const user_id = body.user_id;
        const employer_account_login_id = body.user_id;
        const employer_company_name = body.employer_company_name;
        const employer_company_phone_number = body.employer_company_phone_number;
        const employer_company_email_id = body.employer_company_email_id;
        const employer_office_address = body.employer_office_address;
        const employer_company_pan_number  = body.employer_company_pan_number ;
        const employer_address_proof = body.employer_address_proof;
        const employer_utility_bill = body.employer_utility_bill;

        try {

            await dbConnection.getClient().query(`call public.create_update_employer_company_details($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['UPDATE', `${user_id}`,`${employer_account_login_id}`, `${employer_company_name}`, `${employer_company_phone_number}`, `${employer_company_email_id}`, `${employer_office_address}`, `${employer_company_pan_number}`, `${employer_address_proof}`, `${employer_utility_bill}`]);
            

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }
}

module.exports = new employerCompanyDetailsDbController();