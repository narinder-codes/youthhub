const dbConnection = require('../db');
const schema = require("./schema");

function preferencesDbController() {

    //preferences details
    this.preferences = async (body) => {
        const user_id = body.user_id;
        const preferred_job_domain_array = body.preferred_job_domain;
        const preferred_job_domain1 = preferred_job_domain_array[0].domain_name;
        console.log("inside array----------------", preferred_job_domain1);
        const preferred_job_domain2 = preferred_job_domain_array[1] && preferred_job_domain_array[1].domain_name;
        const preferred_job_domain3 = preferred_job_domain_array[2] && preferred_job_domain_array[2].domain_name;
        const preferred_skill_array = body.preferred_skill;
        const preferred_skill1 = preferred_skill_array[0].preferred_skill_name;
        const preferred_skill1_proficiency = preferred_skill_array[0].preferred_skill_proficiency;
        const preferred_skill2 = preferred_skill_array[1] && preferred_skill_array[1].preferred_skill_name;
        const preferred_skill2_proficiency = preferred_skill_array[1] && preferred_skill_array[1].preferred_skill_proficiency;
        const preferred_skill3 = preferred_skill_array[2] && preferred_skill_array[2].preferred_skill_name;
        const preferred_skill3_proficiency = preferred_skill_array[2] && preferred_skill_array[2].preferred_skill_proficiency;
        const preferred_skill4 = preferred_skill_array[3] && preferred_skill_array[3].preferred_skill_name;
        const preferred_skill4_proficiency = preferred_skill_array[3] && preferred_skill_array[3].preferred_skill_proficiency;
        const preferred_skill5 = preferred_skill_array[4] && preferred_skill_array[4].preferred_skill_name;
        const preferred_skill5_proficiency = preferred_skill_array[4] && preferred_skill_array[4].preferred_skill_proficiency;
        const last_month_salary = body.last_month_salary;
        const preferred_work_location_array = body.preferred_work_location;
        const preferred_work_location1 = preferred_work_location_array[0].location;
        const preferred_work_location2 = preferred_work_location_array[1] && preferred_work_location_array[1].location;
        const preferred_work_location3 = preferred_work_location_array[2] && preferred_work_location_array[2].location;

        try {
            
            await dbConnection.getClient().query(`call public.create_update_job_seeker_preferences($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)`, [`INSERT`, `${user_id}`, `${preferred_job_domain1}`, `${preferred_job_domain2}`, `${preferred_job_domain3}`, `${preferred_skill1}`, `${preferred_skill1_proficiency}`, `${preferred_skill2}`, `${preferred_skill2_proficiency}`, `${preferred_skill3}`, `${preferred_skill3_proficiency}`, `${preferred_skill4}`, `${preferred_skill4_proficiency}`, `${preferred_skill5}`, `${preferred_skill5_proficiency}`, `${last_month_salary}`, `${preferred_work_location1}`, `${preferred_work_location2}`, `${preferred_work_location3}`]);
           
            
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getPreferences = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);

        try {
            
            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_preferences_vw WHERE account_login_id= $1`, [`${user_id}`]);
            console.log("result", result);            
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            let finalResult = await schema.preferencesSchema(result.rows);
            return { "statusCode": 200, "message": "", "data": finalResult };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updatePreferences = async (body) => {

        const user_id = body.user_id;
        const preferred_job_domain_array = body.preferred_job_domain;
        const preferred_job_domain1 = preferred_job_domain_array[0].domain_name;
        console.log("inside array----------------", preferred_job_domain1);
        const preferred_job_domain2 = preferred_job_domain_array[1] && preferred_job_domain_array[1].domain_name;
        const preferred_job_domain3 = preferred_job_domain_array[2] && preferred_job_domain_array[2].domain_name;
        const preferred_skill_array = body.preferred_skill;
        const preferred_skill1 = preferred_skill_array[0].preferred_skill_name;
        const preferred_skill1_proficiency = preferred_skill_array[0].preferred_skill_proficiency;
        const preferred_skill2 = preferred_skill_array[1] && preferred_skill_array[1].preferred_skill_name;
        const preferred_skill2_proficiency = preferred_skill_array[1] && preferred_skill_array[1].preferred_skill_proficiency;
        const preferred_skill3 = preferred_skill_array[2] && preferred_skill_array[2].preferred_skill_name;
        const preferred_skill3_proficiency = preferred_skill_array[2] && preferred_skill_array[2].preferred_skill_proficiency;
        const preferred_skill4 = preferred_skill_array[3] && preferred_skill_array[3].preferred_skill_name;
        const preferred_skill4_proficiency = preferred_skill_array[3] && preferred_skill_array[3].preferred_skill_proficiency;
        const preferred_skill5 = preferred_skill_array[4] && preferred_skill_array[4].preferred_skill_name;
        const preferred_skill5_proficiency = preferred_skill_array[4] && preferred_skill_array[4].preferred_skill_proficiency;
        const last_month_salary = body.last_month_salary;
        const preferred_work_location_array = body.preferred_work_location;
        const preferred_work_location1 = preferred_work_location_array[0].location;
        const preferred_work_location2 = preferred_work_location_array[1] && preferred_work_location_array[1].location;
        const preferred_work_location3 = preferred_work_location_array[2] && preferred_work_location_array[2].location;
        try {
            
            const result = await dbConnection.getClient().query(`call public.create_update_job_seeker_preferences($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)`, [`UPDATE`, `${user_id}`, `${preferred_job_domain1}`, `${preferred_job_domain2}`, `${preferred_job_domain3}`, `${preferred_skill1}`, `${preferred_skill1_proficiency}`, `${preferred_skill2}`, `${preferred_skill2_proficiency}`, `${preferred_skill3}`, `${preferred_skill3_proficiency}`, `${preferred_skill4}`, `${preferred_skill4_proficiency}`, `${preferred_skill5}`, `${preferred_skill5_proficiency}`, `${last_month_salary}`, `${preferred_work_location1}`, `${preferred_work_location2}`, `${preferred_work_location3}`]);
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

module.exports = new preferencesDbController();