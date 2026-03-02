const dbConnection = require('../db');

function volunteerDashboardDbController(){
    
    this.getVolunteerOpportunitiesRegistration = async (auth,vol_op_completion_status) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        let result
        try {
            console.log("completion status",vol_op_completion_status)
            if (vol_op_completion_status == "COMPLETED") {
                result = await dbConnection.getClient().query(`select * from volunteering.get_vol_op_registration_vw where vol_op_account_login_id= $1 and vol_op_completion_status = $2`, [user_id, vol_op_completion_status]);   
                console.log("inside if", result);         
            }else{
                result = await dbConnection.getClient().query(`select * from volunteering.get_vol_op_registration_vw where vol_op_account_login_id= $1`, [`${user_id}`]);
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

}
module.exports = new volunteerDashboardDbController();