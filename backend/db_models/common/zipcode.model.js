const dbConnection = require('../db');

function zipcodeDBModel() {

    this.getZipcode = async (zipcode) => {
        try {
            const result = await dbConnection.getClient().query(`SELECT pin_code FROM public.get_pincode_details_vw where pin_code LIKE $1`, [`${zipcode}%`]);
            if (result.rowCount === 0) {
                return { "statusCode": 200, "message": "no record found in DB", "data": [] };
            }
            return ({ "statusCode": 200, "message": "", "data": result.rows?.map((item) => item.pin_code) });  
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
this.updateZipcode = async (body) => {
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

module.exports = new zipcodeDBModel();