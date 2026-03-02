const dbConnection = require('../db');
let config = require('../../config/config.json');
const env = require('../../config/env');


function learnerDBController() {

    this.getCertificateDetails = async (auth) => {

        const user_id = auth;
        
        console.log("user_id: ", user_id);
        try {

            const result = await dbConnection.getClient().query(`select * from learning.get_lrn_profile_certification_vw where lrn_account_login_id = $1`, [user_id]);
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

    this.courseRegistrationDetails = async (body) => {

        const user_id = body.user_id;
        const course_id = body.course_id;
        const course_partner_name = body.course_partner_name;
        const course_name = body.course_name;
        const course_completion_status = body.course_completion_status;
        const course_subpartner_name = body.course_subpartner_name;
        const course_certificate_link = body.course_certificate_link;
        const course_certified_date = body.course_certified_date;
        console.log('inside courseRegistration---', user_id);
        try {
            
            await dbConnection.getClient().query(`call learning.create_update_course_registrations($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['INSERT', user_id, course_id, course_partner_name, course_name, course_completion_status, course_subpartner_name, course_certificate_link, course_certified_date]);
            
          
            return ({ "statusCode": 200, "message": "Enrolled course data saved", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.courseFeedbackDetails = async (body) => {

        const account_login_id = body.user_id;
        const course_id = body.course_id;
        const course_partner_name = body.course_partner_name;
        const course_name = body.course_name;
        const course_rating = body.course_rating;
        const course_subpartner_name = body.course_subpartner_name;
        const course_feedback_comments = body.course_feedback_comments;

        try {
            
            await dbConnection.getClient().query(`call learning.update_course_feedback($1, $2, $3, $4, $5, $6, $7, $8)`, ['UPDATE', account_login_id, course_id, course_partner_name, course_name, course_rating, course_subpartner_name, course_feedback_comments]);
            // console.log(`Created.`, result);
          
            return ({ "statusCode": 200, "message": "Course feedback updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.courseCompletionStatus = async (body) => {

        const user_id = body.user_id;
        const course_id = body.course_id;
        const course_partner_name = body.course_partner_name;
        const course_name = body.course_name;
        const course_completion_status = body.course_completion_status;
        const course_subpartner_name = body.course_subpartner_name;
        const course_certificate_link = body.course_certificate_link;
        const course_certified_date = body.course_certified_date;
        const append_in_cv = body.append_in_cv;
        console.log('inside courseCompletion---', user_id);
        try {
            
            await dbConnection.getClient().query(`call learning.create_update_course_registrations($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['UPDATE', user_id, course_id, course_partner_name, course_name, course_completion_status, course_subpartner_name, course_certificate_link, course_certified_date, append_in_cv]);
            
          
            return ({ "statusCode": 200, "message": "completed course status updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

}

module.exports = new learnerDBController();