const dbConnection = require('../db');

function masterDetailsdbController() {
    
    this.getMasterDetails = async () => {
        let obj = {};
        try {
           
            let location = await dbConnection.getClient().query(`select * from public.get_category_master_city_vw`);
            obj.location = location.rows.map(element => element.sub_category_name);

           

            let education = await dbConnection.getClient().query(`select * from public.get_category_master_education_vw`);
            obj.education = education.rows.map(element => element.sub_category_name);

            let education_filter = await dbConnection.getClient().query(`select * from public.get_category_master_education_filter_vw`);
            obj.education_filter = education_filter.rows.map(element => element.sub_category_name);

            

            let gender = await dbConnection.getClient().query(`select * from public.get_category_master_gender_vw`);
            obj.gender = gender.rows.map(element => element.sub_category_name);

            let industry = await dbConnection.getClient().query(`select * from public.get_category_master_industry_vw`);
            obj.industry = industry.rows.map(element => element.sub_category_name);

            let job_title = await dbConnection.getClient().query(`select * from public.get_category_master_job_title_vw`);
            obj.job_title = job_title.rows.map(element => element.sub_category_name);

            let language = await dbConnection.getClient().query(`select * from public.get_category_master_language_vw`);
            obj.language = language.rows.map(element => element.sub_category_name);

            let mode_of_work = await dbConnection.getClient().query(`select * from public.get_category_master_mode_of_work_vw`);
            obj.mode_of_work = mode_of_work.rows.map(element => element.sub_category_name);

            let job_type = await dbConnection.getClient().query(`select * from public.get_category_master_employeer_sector_vw`);
            obj.job_type = job_type.rows.map(element => element.sub_category_name);

            

            let Job_post_date = await dbConnection.getClient().query(`select * from get_category_master_job_posted_vw`);
            obj.Job_post_date = Job_post_date.rows.map(element => element.sub_category_name);

            let skills = await dbConnection.getClient().query(`select * from public.get_category_master_skills_vw`);
            obj.skills = skills.rows.map(element => element.sub_category_name);

            let work_timings = await dbConnection.getClient().query(`select * from public.get_category_master_work_timing_vw`);
            obj.work_timings = work_timings.rows.map(element => element.sub_category_name);

            let Report_the_Job = await dbConnection.getClient().query(`select * from public.get_category_master_Report_the_Job_vw`);
            obj.Report_the_Job = Report_the_Job.rows.map(element => element.sub_category_name);
 
            let partner = await dbConnection.getClient().query(`SELECT * FROM public.get_partner_vw WHERE PROVIDER = 'Job Provider'`);
            obj.partner = partner.rows.map(element => element.job_source);
          
            return { "statusCode": 200, "message": "", "data": obj };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.getMasterDetails1 = async (data) => { 
        let result = "";
        try {
            switch(data){
                case 'location':
                   
                    let location = await dbConnection.getClient().query(`select * from public.get_category_master_city_vw`);
                    result = location.rows.map(element => element.sub_category_name);
                    break;
                case 'education':
                    let education = await dbConnection.getClient().query(`select * from public.get_category_master_education_vw`);
                    result = education.rows.map(element => element.sub_category_name);
                    break;
                case 'education_filter':
                    let education_filter = await dbConnection.getClient().query(`select * from public.get_category_master_education_filter_vw`);
                    result = education_filter.rows.map(element => element.sub_category_name);
                    break;
                case 'gender':
                    let gender = await dbConnection.getClient().query(`select * from public.get_category_master_gender_vw`);
                    result = gender.rows.map(element => element.sub_category_name);
                    break;
                case 'industry':
                    let industry = await dbConnection.getClient().query(`select * from public.get_category_master_industry_vw`);
                    result = industry.rows.map(element => element.sub_category_name);
                    break;
                case 'job_title':
                    let job_title = await dbConnection.getClient().query(`select * from public.get_category_master_job_title_vw`);
                    result = job_title.rows.map(element => element.sub_category_name);
                    break;
                case 'language':
                    let language = await dbConnection.getClient().query(`select * from public.get_category_master_language_vw`);
                    result = language.rows.map(element => element.sub_category_name);
                    break;
                case 'mode_of_work':
                    let mode_of_work = await dbConnection.getClient().query(`select * from public.get_category_master_mode_of_work_vw`);
                    result = mode_of_work.rows.map(element => element.sub_category_name);
                    break;
                case 'job_type':
                    let job_type = await dbConnection.getClient().query(`select * from public.get_category_master_employeer_sector_vw`);
                    result = job_type.rows.map(element => element.sub_category_name);
                    break;
                case 'job_post_date':
                    let Job_post_date = await dbConnection.getClient().query(`select * from get_category_master_job_posted_vw`);
                    result = Job_post_date.rows.map(element => element.sub_category_name);
                    break;
                case 'skills':
                    let skills = await dbConnection.getClient().query(`select * from public.get_category_master_skills_vw`);
                    result= skills.rows.map(element => element.sub_category_name);
                    break;
                case 'work_timings':
                    let work_timings = await dbConnection.getClient().query(`select * from public.get_category_master_work_timing_vw`);
                    result = work_timings.rows.map(element => element.sub_category_name);
                    break;
                case 'report_the_job':
                    let report_the_job = await dbConnection.getClient().query(`select * from public.get_category_master_Report_the_Job_vw`);
                    result = report_the_job.rows.map(element => element.sub_category_name);
                    break;
                case 'high_school':
                    let high_school = await dbConnection.getClient().query(`select * from public.get_category_master_eduction_high_school_vw`);
                    result = high_school.rows.map(element => element.sub_category_name);
                    break;
                case 'school_field_of_study':
                    let school_field_of_study = await dbConnection.getClient().query(`select * from public.get_category_master_Eduction_high_school_field_of_study_vw`);
                    result = school_field_of_study.rows.map(element => element.sub_category_name);
                    break;
                case 'degree':
                    let degree = await dbConnection.getClient().query(`select * from public.get_category_master_eduction_degree_vw`);
                    result = degree.rows.map(element => element.sub_category_name);
                    break;
                case 'degree_field_of_study':
                    let degree_field_of_study = await dbConnection.getClient().query(`select * from public.get_category_master_eduction_degree_field_of_study_vw`);
                    result = degree_field_of_study.rows.map(element => element.sub_category_name);
                    break;
                case 'percentage_range':
                        let percentage_range = await dbConnection.getClient().query(`select * from public.get_category_master_percentage_range_vw`);
                        result = percentage_range.rows.map(element => element.sub_category_name);
                        break;
                          
            }
            console.log("obj======>", result);
            return { "statusCode": 200, "message": "", "data": result };
            
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
         
        }
    }

}

module.exports = new masterDetailsdbController();