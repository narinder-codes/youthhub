const dbConnection = require('../db');

function employerAboutJobDbController() {

    
    this.employerAboutJob = async (body) => {
        const user_id = body.user_id;
        const job_id = null;
        const job_domain = body.job_domain;
        const job_title = body.job_title;
        const job_type = body.job_type;
        const work_place = body.work_place;
        const work_shift = body.work_shift;
        const work_hours = body.work_hours;
        const number_of_positions = body.number_of_positions;
        const working_days = body.working_days;
        const job_location = body.job_location;
        const job_description = body.job_description;

        try {
            await dbConnection.getClient().query(`call public.create_update_employer_about_job($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`, ['INSERT', job_id, `${user_id}`, `${job_domain}`, `${job_title}`, `${job_type}`, `${work_place}`, `${work_shift}`, `${work_hours}`, `${number_of_positions}`, `${working_days}`, `${job_location}`, `${job_description}`]);
            const jobId = await dbConnection.getClient().query(`SELECT pg_sequence_last_value('public.sequence_job_id')`);
            return ({ "statusCode": 201, "message": "Created", "data": { job_id: jobId.rows[0].pg_sequence_last_value } });
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.getEmployerAboutJob = async (auth) => {
        const user_id = auth.user_id;
        const job_id = auth.job_id;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_about_job_vw WHERE employer_id= $1 and job_id= $2`, [`${user_id}`, `${job_id}`]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Job_id doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.updateEmployerAboutJob = async (body) => {
        const user_id = body.user_id;
        const job_id = body.job_id;
        const job_domain = body.job_domain;
        const job_title = body.job_title;
        const job_type = body.job_type;
        const work_place = body.work_place;
        const work_shift = body.work_shift;
        const work_hours = body.work_hours;
        const number_of_positions = body.number_of_positions;
        const working_days = body.working_days;
        const job_location = body.job_location;
        const job_description = body.job_description;

        try {

            const result = await dbConnection.getClient().query(`call public.create_update_employer_about_job($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`, ['UPDATE', job_id, `${user_id}`, `${job_domain}`, `${job_title}`, `${job_type}`, `${work_place}`, `${work_shift}`, `${work_hours}`, number_of_positions, `${working_days}`, `${job_location}`, `${job_description}`]);
            console.log(`Updated Successfully.`, result);


            // if (result.rowCount === 0) {
            //     return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            // }

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
}

module.exports = new employerAboutJobDbController();