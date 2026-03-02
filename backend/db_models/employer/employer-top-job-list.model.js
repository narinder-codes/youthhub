const dbConnection = require('../db');

function employerTopJobListDbController() {
    this.getEmployerTopJobListDetails = async (auth) => {
        const user_id = auth;
        try {
            const result = await dbConnection.getClient().query(`select employer_id, job_id, job_title, location, no_of_positions,
                                                                    no_of_applications,
                                                                    total_views,total_hires
                                                                    from public.get_employer_dashboard_count_details_by_job_vw
                                                                    where employer_id = $1
                                                                    limit 5`, [`${user_id}`]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details do not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        } catch (err) {
            console.log("err from db====>", err);
            throw { "statusCode": 500, "message": err, "data": {} };
        }
    }

    this.getEmployerCandidateListDetails = async () => {
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_applicants_vw limit 10;`);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details do not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        } catch (err) {
            console.log("err from db====>", err);
            throw { "statusCode": 500, "message": err, "data": {} };
        }
    }
}

module.exports = new employerTopJobListDbController();
