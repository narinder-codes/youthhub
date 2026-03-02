const dbConnection = require('../db');

function masterDetailsdbController() {
    
    this.getMasterDetails = async () => {
        let obj = {};
        try {
            let master_program_mode = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_program_mode_vw`);
            obj.master_program_mode = master_program_mode.rows.map(element => element.sub_category_name);

            let master_certification = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_certification_vw`);
            obj.master_certification = master_certification.rows.map(element => element.sub_category_name);

            let master_stiphend_vw = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_stiphend_vw`);
            obj.master_stiphend_vw = master_stiphend_vw.rows.map(element => element.sub_category_name);

            let master_skills_obtained = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_skills_obtained_vw`);
            obj.master_skills_obtained = master_skills_obtained.rows.map(element => element.sub_category_name);

            let master_field_of_interest = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_field_of_interest_vw`);
            obj.master_field_of_interest = master_field_of_interest.rows.map(element => element.sub_category_name);

            let master_volunteering_days = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_volunteering_days_vw`);
            obj.master_volunteering_days = master_volunteering_days.rows.map(element => element.sub_category_name);

            let partner = await dbConnection.getClient().query(`select * from volunteering.get_vol_category_master_Partner_names_vw`);
            obj.partner = partner.rows.map(element => element.sub_category_name);

            let language = await dbConnection.getClient().query(`select * from public.get_category_master_language_vw`);
            obj.language = language.rows.map(element => element.sub_category_name);

            let location = await dbConnection.getClient().query(`select * from public.get_category_master_city_vw`);
            obj.location = location.rows.map(element => element.sub_category_name);
            
            return { "statusCode": 200, "message": "", "data": obj };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

}

module.exports = new masterDetailsdbController();