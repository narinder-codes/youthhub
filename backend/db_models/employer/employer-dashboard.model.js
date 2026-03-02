const dbConnection = require('../db');
const schema = require('./schema');

function dashboardDbController() {

    
    this.getEmployerDashboardCountDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_dashboard_count_details_vw WHERE employer_id= $1`, [`${user_id}`]);
            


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

    this.getEmployerDashboardApplicantsDetails = async (data) => {

        const user_id = data.user_id;
        const job_id = data.job_id;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_applicants_vw WHERE employer_id= $1 and job_id=$2`, [`${user_id}`, `${job_id}`]);
            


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

    this.getEmployerDashboardOpenPositionDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1`, [`${user_id}`]);
            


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

    this.getEmployerDashboardApplicationsDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and no_of_applications > 0`, [`${user_id}`]);
            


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

    this.getEmployerDashboardTotalViewsDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and total_views > 0`, [`${user_id}`]);
            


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

    this.getEmployerDashboardTotalHiresDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and total_hires > 0`, [`${user_id}`]);
           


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

    this.getEmployerDashboardJobseekerViewedDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_views_by_job_seeker_vw WHERE employer_id= $1`, [`${user_id}`]);
            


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

    this.getEmployerDashboardJobseekerHiredDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_hires_by_job_seeker_vw WHERE employer_id= $1`, [`${user_id}`]);
          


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

    this.getJobseekerProfileDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [`${user_id}`]);
           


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

    this.getJobseekerEducationDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_education_vw WHERE account_login_id= $1`, [`${user_id}`]);
            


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

    this.getJobseekerExperienceDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_experience_vw WHERE account_login_id= $1`, [`${user_id}`]);
            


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

    this.getJobseekerAdditionalInfo = async (data) => {
       
        const user_id = data;

        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_additional_info_vw WHERE account_login_id= $1`, [`${user_id}`]);
                      

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            let finalResult = await schema.additionalInfoSchema(result.rows);
            
            return { "statusCode": 200, "message": "", "data": finalResult };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getJobseekerSkills = async (data) => {
        const user_id = data;

        try {
            
            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_preferences_vw WHERE account_login_id= $1`, [`${user_id}`]);
                        
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            let finalResult = await schema.skillsSchema(result.rows);
            return { "statusCode": 200, "message": "", "data": finalResult };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getJobseekerResumeDetails = async (data) => {

        const user_id = data;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`, [`${user_id}`]);
            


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

    this.employerDashboardJobStatus = async (data) => {

        const job_source = data.job_source;
        const user_name = data.user_name;
        const email_id = data.email_id;
        const mobile_no = data.mobile_no;
        const date_of_birth = data.date_of_birth; 
        const job_number = data.job_number;
        const employer_id = data.employer_id;
        const current_application_status = data.current_application_status;
        
        try {

            if ((data.current_application_status != "Applied") && (data.current_application_status != "Viewed") && (data.current_application_status != "Interviewed") && (data.current_application_status != "Rejected") && (data.current_application_status != "Hired")) {
                return ({ "statusCode": 400, "message": `Invalid Application status for JobId ${job_number}` });
            }

            const result = await dbConnection.getClient().query(`call public.update_job_seeker_application_status_from_partner($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', `${job_source}`,`${user_name}`, `${email_id}`, `${mobile_no}`,`${date_of_birth}`,`${job_number}`, `${employer_id}`, `${current_application_status}`]);
           

            return { "statusCode": 200, "message": "Updated", "data": {} };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.getEmployerDashboardJobStatus = async (data) => {

        const user_id = data.jobseeker_id;
        const job_id = data.job_id;
        const employer_id = data.user_id;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_applications_vw where user_id=$1 and job_id=$2 and employer_id=$3`, [`${user_id}`,`${job_id}`, `${employer_id}`]);
            //console.log(result);

            if(result.rows.length !=0){
                return { "statusCode": 200, "message": "", "data": result.rows[0] };
            }else{

            return { "statusCode": 400, "message": "Job_id does not exist", "data": {} };
            }
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

}

module.exports = new dashboardDbController();