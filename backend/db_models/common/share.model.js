const dbConnection = require('../db');

function shareDBModel() {

this.enableDisableShare = async (body) => {
        try {
            const user_id = body.user_id;
            let result = await dbConnection.getClient().query(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [user_id]);
            console.log("db result", result.rows[0]);
            const current_location_zip = (result.rows[0].current_location_zip == null) ? body.current_location_zip : result.rows[0].current_location_zip;
            let response = await dbConnection.getClient().query(`call public.update_pincode_prc($1, $2)`, [user_id, current_location_zip]);
            console.log(`Zipcode updated Successfully.`, response);
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
}

module.exports = new shareDBModel();