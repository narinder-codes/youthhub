const dbConnection = require('../db');
const additionalInfoSchema = require("../jobseeker/schema");

function additionalInfoDbController() {

    //preferences details
    this.additionalInfo = async (body) => {
        console.log("body",body);
        const user_id = body.user_id;
        const preffered_industry1 = body.preffered_industries[0];
        const preffered_industry2 = body.preffered_industries[1];
        const preffered_industry3 = body.preffered_industries[2];
        const preferred_job_type = body.preferred_job_type;
        const preferred_mode_of_work = body.preferred_mode_of_work;
        const preffered_work_time = body.preffered_work_time;
        const additional_link = body.additional_link;
        
        try {

            await dbConnection.getClient().query(`call public.create_update_job_seeker_additional_info($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`INSERT`, `${user_id}`, `${preffered_industry1}`, `${preffered_industry2}`, `${preffered_industry3}`, `${preferred_job_type}`, `${preferred_mode_of_work}`, `${preffered_work_time}`, `${additional_link}`]);
            
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getAdditionalInfo = async (auth) => {
        const user_id = auth;

        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_additional_info_vw WHERE account_login_id= $1`, [`${user_id}`]);
            console.log(result.rows);            

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            let finalResult = await additionalInfoSchema.additionalInfoSchema(result.rows);
            console.log("finalResult====>",finalResult);
            return { "statusCode": 200, "message": "", "data": finalResult };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateAdditionalInfo = async (body) => {
        const user_id = body.user_id;
        const preffered_industry1 = body.preffered_industries[0];
        const preffered_industry2 = body.preffered_industries[1];
        const preffered_industry3 = body.preffered_industries[2];
        const preferred_job_type = body.preferred_job_type;
        const preferred_mode_of_work = body.preferred_mode_of_work;
        const preffered_work_time = body.preffered_work_time;
        const additional_link = body.additional_link;
        
        try {

            const result = await dbConnection.getClient().query(`call public.create_update_job_seeker_additional_info($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, `${user_id}`, `${preffered_industry1}`, `${preffered_industry2}`, `${preffered_industry3}`, `${preferred_job_type}`, `${preferred_mode_of_work}`, `${preffered_work_time}`, `${additional_link}`]);
            console.log(result);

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
}

module.exports = new additionalInfoDbController();