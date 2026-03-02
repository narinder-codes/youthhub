const dbConnection = require('../db');

function upskilllingPreferencesDbController(){
    
    // upskilling preferences details
    this.upskilingPreferences = async (body) =>{
        const account_login_id = body.user_id;
        const lrn_area_of_interest_array = body.lrn_area_of_interest;
        const area_of_interest1 = lrn_area_of_interest_array[0].area_of_interest;
        console.log("inside array----------------", area_of_interest1);
        console.log("data",account_login_id,body.lrn_ongoing_education);
        const area_of_interest2 = lrn_area_of_interest_array[1] && lrn_area_of_interest_array[1].area_of_interest;
        const area_of_interest3 = lrn_area_of_interest_array[2] && lrn_area_of_interest_array[2].area_of_interest;
        let lrn_ongoing_education = body.lrn_ongoing_education;
        let lrn_current_field_of_work = body.lrn_current_field_of_work;
        let lrn_learning_goal = body.lrn_learning_goal;

        try {
            await dbConnection.getClient().query(`call learning.create_update_learner_preferences($1, $2, $3, $4, $5, $6, $7, $8)`,[`INSERT`,account_login_id, area_of_interest1, area_of_interest2, area_of_interest3, lrn_ongoing_education, lrn_current_field_of_work, lrn_learning_goal])
            return ({ "statusCode": 201, "message": "Created", "data": {} });
            } 
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateLearningPreferences = async (body) =>{
        const account_login_id = body.user_id;
        console.log("data",account_login_id,body.lrn_ongoing_education);
        const lrn_area_of_interest_array = body.lrn_area_of_interest;
        const area_of_interest1 = lrn_area_of_interest_array[0].area_of_interest;
        console.log("inside array----------------", area_of_interest1);
        const area_of_interest2 = lrn_area_of_interest_array[1] && lrn_area_of_interest_array[1].area_of_interest;
        const area_of_interest3 = lrn_area_of_interest_array[2] && lrn_area_of_interest_array[2].area_of_interest;
        let lrn_ongoing_education = body.lrn_ongoing_education;
        let lrn_current_field_of_work = body.lrn_current_field_of_work;
        let lrn_learning_goal = body.lrn_learning_goal;

        try {
            await dbConnection.getClient().query(`call learning.create_update_learner_preferences($1, $2, $3, $4, $5, $6, $7, $8)`,[`UPDATE`,account_login_id, area_of_interest1, area_of_interest2, area_of_interest3, lrn_ongoing_education, lrn_current_field_of_work, lrn_learning_goal])
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
            } 
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getLearnerPreferences = async (data) => {
        const user_id = data;

        try {       
            const result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_preferences_vw WHERE account_login_id= $1`, [`${user_id}`]);
            // console.log("skills=====>",result.rows);            
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
                let learnerSchema = {
                    "user_id": result.rows[0].account_login_id,
                    "lrn_area_of_interest": [
                        {
                            "area_of_interest": result.rows[0].lrn_area_of_interest1
                        },
                        {
                            "area_of_interest": result.rows[0].lrn_area_of_interest2
                        },
                        {
                            "area_of_interest": result.rows[0].lrn_area_of_interest3
                        }
                    ],
                    "lrn_ongoing_education": result.rows[0].lrn_ongoing_education,
                    "lrn_current_field_of_work": result.rows[0].lrn_current_field_of_work,
                    "lrn_learning_goal": result.rows[0].lrn_learning_goal,
                    
                }
            return { "statusCode": 200, "message": "", "data": learnerSchema };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getLearnerbookmarkCourses = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
 
        try {
            const result = await dbConnection.getClient().query(`select * from learning.get_learner_cource_bookmarks_vw WHERE account_login_id= $1`, [`${user_id}`]);
            console.log("result", result);            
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
 
    this.getLearnerCourseRegistration = async (auth,course_completion_status) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        let result
        try {
            console.log("completion status",course_completion_status)
            if (course_completion_status=="COMPLETED") {
                result = await dbConnection.getClient().query(`select * from  learning.get_lrn_course_registration_vw where lrn_account_login_id= $1 and course_completion_status = $2`, [user_id, course_completion_status]);   
                console.log("inside if", result);         
            }else{
                result = await dbConnection.getClient().query(`select * from learning.get_lrn_course_registration_vw WHERE lrn_account_login_id= $1`, [`${user_id}`]);
                console.log("inside else", result); 
            }
            // const result2 = await dbConnection.getClient().query(`select * from  learning.get_lrn_course_registration_vw where account_login_id= $1 and course_completion_status = $2`, [user_id, course_completion_status]);           
            console.log("result", result);            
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

    this.courseBookmarkDetails = async (body) => {

        const user_id = body.user_id;
        const bookmark_course_id_1 = body.bookmark_course_id_1;
        const bookmark_course_partner_name_1 = body.bookmark_course_partner_name_1;
        const bookmark_course_id_2 = null;
        const bookmark_course_partner_name_2 = null;
        const bookmark_course_id_3 = null;
        const bookmark_course_partner_name_3 = null;
        const bookmark_course_id_4 = null;
        const bookmark_course_partner_name_4 = null;
        const bookmark_course_id_5 = null;
        const bookmark_course_partner_name_5 = null;

        try {
            await dbConnection.getClient().query(`call learning.create_update_leaners_course_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['INSERT', `${user_id}`, `${bookmark_course_id_1}`, `${bookmark_course_partner_name_1}`, `${bookmark_course_id_2}`, `${bookmark_course_partner_name_2}`, `${bookmark_course_id_3}`, `${bookmark_course_partner_name_3}`, `${bookmark_course_id_4}`, `${bookmark_course_partner_name_4}`, `${bookmark_course_id_5}`, `${bookmark_course_partner_name_5}`]);
            // console.log(`Created.`, result);
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateCourseBookmarkDetails = async (body) => {

        const user_id = body.user_id;
        const bookmark_course_id_1 = body.bookmark_course_id_1;
        const bookmark_course_partner_name_1 = body.bookmark_course_partner_name_1;
        const bookmark_course_id_2 = null;
        const bookmark_course_partner_name_2 = null;
        const bookmark_course_id_3 = null;
        const bookmark_course_partner_name_3 = null;
        const bookmark_course_id_4 = null;
        const bookmark_course_partner_name_4 = null;
        const bookmark_course_id_5 = null;
        const bookmark_course_partner_name_5 = null;

        try {
            await dbConnection.getClient().query(`call learning.create_update_leaners_course_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['UPDATE', `${user_id}`, `${bookmark_course_id_1}`, `${bookmark_course_partner_name_1}`, `${bookmark_course_id_2}`, `${bookmark_course_partner_name_2}`, `${bookmark_course_id_3}`, `${bookmark_course_partner_name_3}`, `${bookmark_course_id_4}`, `${bookmark_course_partner_name_4}`, `${bookmark_course_id_5}`, `${bookmark_course_partner_name_5}`]);
            // console.log(`Updated Successfully.`, result);
            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err });
        }
    }

}
module.exports = new upskilllingPreferencesDbController();