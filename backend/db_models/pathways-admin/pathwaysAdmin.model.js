const dbConnection = require('../db');


function PathwaysAdminDBModel() {

    this.resetPasswordDetails = async (body) => {
        const login_user_id = body.user_id;
        const old_password = body.old_password;
        const new_password = body.new_password;
        try {
            await dbConnection.getClient().query(`call public.update_password($1, $2, $3, $4)`, ['UPDATE', login_user_id, old_password, new_password]);
            return ({ "statusCode": 200, "message": "Reset password successfully", "data": {} });
        }
        catch (err) {
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getPathwaysAdminProfileDetailsDB = async (email) => {
        console.log("user_id: ", email);
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_admin_details_vw where admin_email_id = $1`, [email]);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Admin details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updatePathwaysAdminProfileDetailsDB = async (body) => {

        const admin_email_id = body.user_id;
        const admin_name = body.admin_name;
        const admin_photo_url = body.admin_photo_url;
        let active = true;
        console.log('admin_email_id', admin_photo_url);

        try {
            
            await dbConnection.getClient().query(`call pathways.create_update_admin_profile($1, $2, $3, $4, $5)`, ['UPDATE', admin_email_id, admin_name, admin_photo_url, active]);
            // console.log(`Created.`, result);
            
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            // res.status(400);
            // res.send(err);
        }
    }
}

module.exports = new PathwaysAdminDBModel();