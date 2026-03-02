const dbConnection = require('../db');

function masterDetailsdbController() {
    
    this.getMasterDetails = async () => {
        let obj = {};
        try {
            let course_category = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_course_category_vw`);
            obj.course_category = course_category.rows.map(element => element.sub_category_name);

            let duration = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_duration_vw`);
            obj.duration = duration.rows.map(element => element.sub_category_name);

            let difficulty_level = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_difficulty_level_vw`);
            obj.difficulty_level = difficulty_level.rows.map(element => element.sub_category_name);

            let mode_of_course = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_mode_of_cource_vw`);
            obj.mode_of_course = mode_of_course.rows.map(element => element.sub_category_name);

            let course_fee = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_course_fee_vw`);
            obj.course_fee = course_fee.rows.map(element => element.sub_category_name);

            let course_certification = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_course_certification_vw`);
            obj.course_certification = course_certification.rows.map(element => element.sub_category_name);

            let learning_goal = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_learning_goal_vw`);
            obj.learning_goal = learning_goal.rows.map(element => element.sub_category_name);

            let education = await dbConnection.getClient().query(`select * from public.get_category_master_education_vw`);
            obj.education = education.rows.map(element => element.sub_category_name);

            let area_of_interest = await dbConnection.getClient().query(`select * from public.get_category_master_industry_vw`);
            obj.area_of_interest = area_of_interest.rows.map(element => element.sub_category_name);

            let field_of_work = await dbConnection.getClient().query(`select * from public.get_category_master_employeer_sector_vw`);
            obj.field_of_work = field_of_work.rows.map(element => element.sub_category_name);

            let language = await dbConnection.getClient().query(`select * from public.get_category_master_language_vw`);
            obj.language = language.rows.map(element => element.sub_category_name);

            let partner = await dbConnection.getClient().query(`select * from learning.get_lrn_category_master_partner_names_vw_vw`);
            obj.partner = partner.rows.map(element => element.sub_category_name);

            return { "statusCode": 200, "message": "", "data": obj };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

}

module.exports = new masterDetailsdbController();