const dbConnection = require('../db');

function masterDetailsdbController() {
    
    this.getMasterDetails = async () => {
        let obj = {};
        try {
            let gender = await dbConnection.getClient().query(`select * from pathways.get_category_master_gender_vw`);
            obj.gender = gender.rows.map(element => element.sub_category_name);

            let digital_proficiency_level = await dbConnection.getClient().query(`select * from pathways.get_category_master_digital_proficiency_level_vw`);
            obj.digital_proficiency_level = digital_proficiency_level.rows.map(element => element.sub_category_name);

            let english_proficiency_level = await dbConnection.getClient().query(`select * from pathways.get_category_master_english_proficiency_level_vw`);
            obj.english_proficiency_level = english_proficiency_level.rows.map(element => element.sub_category_name);

            let id_agency = await dbConnection.getClient().query(`select * from pathways.get_category_master_id_agency_vw`);
            obj.id_agency = id_agency.rows.map(element => element.sub_category_name);

            let interests = await dbConnection.getClient().query(`select * from pathways.get_category_master_interests_vw`);
            obj.interests = interests.rows.map(element => element.sub_category_name);

            let monthly_family_income_range = await dbConnection.getClient().query(`select * from pathways.get_category_master_monthly_family_income_range_vw`);
            obj.monthly_family_income_range = monthly_family_income_range.rows.map(element => element.sub_category_name);

            let pillar_category = await dbConnection.getClient().query(`select * FROM pathways.get_category_master_activity_category_vw`);
            obj.pillar_category = pillar_category.rows.map(element => element.sub_category_name);
  
            let time_measurements = await dbConnection.getClient().query(`select * from pathways.get_category_master_time_measurements_vw`);
            obj.time_measurements = time_measurements.rows.map(element => element.sub_category_name);

            let family_income_range = await dbConnection.getClient().query(`select * from pathways.get_category_master_monthly_family_income_range_vw`);
            obj.family_income_range = family_income_range.rows.map(element => element.sub_category_name);


            return { "statusCode": 200, "message": "", "data": obj };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

}

module.exports = new masterDetailsdbController();