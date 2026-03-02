const dbConnection = require('../db');

function masterDetailsdbController() {
    
    this.getMasterDetails = async () => {
        let obj = {};
        try {
            let user_mobility = await dbConnection.getClient().query(`select * from pathways.get_category_master_user_mobility_vw`);
            obj.user_mobility = user_mobility.rows.map(element => element.sub_category_name);

            let education_level = await dbConnection.getClient().query(`select * from pathways.get_category_master_user_education_level_vw`);
            obj.education_level = education_level.rows.map(element => element.sub_category_name);

            let knowledge_of_english = await dbConnection.getClient().query(`select * from pathways.get_category_master_user_knowledge_of_english_vw`);
            obj.knowledge_of_english = knowledge_of_english.rows.map(element => element.sub_category_name);

            let digital_proficiency = await dbConnection.getClient().query(`select * from pathways.get_category_master_user_digital_proficiency_vw`);
            obj.digital_proficiency = digital_proficiency.rows.map(element => element.sub_category_name);

            let learning_goal = await dbConnection.getClient().query(`select * from pathways.get_category_master_learning_goal_vw`);
            obj.learning_goal = learning_goal.rows.map(element => element.sub_category_name);

            return { "statusCode": 200, "message": "", "data": obj };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.getInstitutionCode = async () => {
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_institution_code_vw`);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User activity details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getProgrammeCode = async () => {
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_programme_code_vw`);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User activity details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

}

module.exports = new masterDetailsdbController();