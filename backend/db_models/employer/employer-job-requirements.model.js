const dbConnection = require('../db');

function employerJobRequirementsDbController() {

    
    this.employerJobRequirements = async (body) => {

        const user_id = body.user_id;
        const job_id = body.job_id;
        const education_qualification = body.education_qualification;
        const field_of_study = body.field_of_study;
        const skills_required = body.skills_required;
        const required_experience = body.required_experience;
        const gender  = body.gender ;
        const monthly_salary = body.monthly_salary;
        const additional_information = body.additional_information;
        const documents_required = body.documents_required;

        try {
            
            await dbConnection.getClient().query(`call public.create_update_employer_jobs_requirements($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, ['INSERT', job_id, user_id,education_qualification, field_of_study, skills_required, required_experience, gender, monthly_salary, additional_information, documents_required]);
            
          
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.getEmployerJobRequirements = async (auth) => {

        const user_id = auth;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_jobs_requirements_vw WHERE employer_id= $1`, [`${user_id}`]);
            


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

    this.updateEmployerJobRequirements = async (body) => {

        const user_id = body.user_id;
        const job_id = body.job_id;
        const education_qualification = body.education_qualification;
        const field_of_study = body.field_of_study;
        const skills_required = body.skills_required;
        const required_experience = body.required_experience;
        const gender  = body.gender ;
        const monthly_salary = body.monthly_salary;
        const additional_information = body.additional_information;
        const documents_required = body.documents_required;

        try {

            await dbConnection.getClient().query(`call public.create_update_employer_jobs_requirements($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, ['UPDATE', job_id, user_id,education_qualification, field_of_study, skills_required, required_experience, gender, monthly_salary, additional_information, documents_required]);
           

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }
}

module.exports = new employerJobRequirementsDbController();