const dbConnection = require('../db');

function employerMasterDetailsdbController() {
    
    this.getEmployerMasterDetails = async (data) => { 
        let result = "";
        try {
            switch(data){
                case 'address_proof':
                   
                    let address_proof = await dbConnection.getClient().query(`select * from public.get_category_master_Address_proof_vw`);
                    result = address_proof.rows.map(element => element.sub_category_name);
                    break;
                case 'utility_bill':
                    let utility_bill = await dbConnection.getClient().query(`select * from public.get_category_master_utility_bill_vw`);
                    result = utility_bill.rows.map(element => element.sub_category_name);
                    break;
                case 'company_category':
                    let company_category = await dbConnection.getClient().query(`select * from public.get_category_master_company_category_vw`);
                    result = company_category.rows.map(element => element.sub_category_name);
                    break;
                case 'job_type':
                    let work_timing = await dbConnection.getClient().query(`select * from public.get_category_master_work_timing_vw`);
                    result = work_timing.rows.map(element => element.sub_category_name);
                    break;
                case 'work_place':
                    let work_place = await dbConnection.getClient().query(`select * from public.get_category_master_mode_of_work_vw`);
                    result = work_place.rows.map(element => element.sub_category_name);
                    break;
                case 'work_shift':
                    let job_title = await dbConnection.getClient().query(`select * from public.get_category_master_work_shift_vw`);
                    result = job_title.rows.map(element => element.sub_category_name);
                    break;
                case 'work_hours':
                    let work_hours = await dbConnection.getClient().query(`select * from public.get_category_master_work_hours_vw`);
                    result = work_hours.rows.map(element => element.sub_category_name);
                    break;
                case 'experience_required':
                    let experience_required = await dbConnection.getClient().query(`select * from public.get_category_master_experience_required_vw`);
                    result = experience_required.rows.map(element => element.sub_category_name);
                    break;
                case 'education_qualification':
                    let education_qualification = await dbConnection.getClient().query(`select * from public.get_category_master_eduction_degree_vw`);
                    result = education_qualification.rows.map(element => element.sub_category_name);
                    break;
                case 'field_of_study':
                    let field_of_study = await dbConnection.getClient().query(`select * from public.get_category_master_eduction_degree_field_of_study_vw`);
                    result= field_of_study.rows.map(element => element.sub_category_name);
                    break;
                case 'job_location':
                    let job_location = await dbConnection.getClient().query(`select * from public.get_category_master_city_vw`);
                    result = job_location.rows.map(element => element.sub_category_name);
                    break;
                case 'application_status':
                    let application_status = await dbConnection.getClient().query(`select * from public.get_category_master_application_status_vw`);
                    
                    result = application_status.rows.map(element => element.sub_category_name);
                    break;
                          
            }
            
            return { "statusCode": 200, "message": "", "data": result };
            
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

}

module.exports = new employerMasterDetailsdbController();