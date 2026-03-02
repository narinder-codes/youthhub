const dbConnection = require('../db');


function AdminReportJobsDBModel() {
    
    this.getReportJobsDetails = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_report_jobs_admin_view_vw;`);
            console.log("result--------------admin reprt jobs", result.rows);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Admin details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getAdminReportJobsDetails = async (auth, job_id) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_report_jobs_vw where job_id = $1`, [job_id]);
            console.log("result--------------admin report jobs", result.rows);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Admin details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }
 
    this.adminReportJobsDetails = async (body) => {

        const user_id = body.user_id;
        const job_id = body.job_id;
        const job_source = body.job_source;
        const job_title = body.job_title;
        const account_login_id_of_initiator = body.account_login_id_of_initiator;
        const first_name = body.first_name;
        const primary_email = body.primary_email;
        const primary_phone_number = body.primary_phone_number;
        const report_comments = body.report_comments;
        const report_status = body.report_status;
        const attachment = body.attachment;
        console.log('report_status', report_status);

        try {
            
            await dbConnection.getClient().query(`call public.create_update_report_a_job($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['UPDATE', user_id, job_id, job_source, job_title, account_login_id_of_initiator, first_name, primary_email, primary_phone_number, report_comments, report_status, attachment]);
            // console.log(`Created.`, result);
            
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            // res.status(400);
            // res.send(err);
        }
    }
}

module.exports = new AdminReportJobsDBModel();