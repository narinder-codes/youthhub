const dbConnection = require('../db');
let config = require('../../config/config.json');
const env = require('../../config/env');

function volunteerDBController() {

    this.volOppRegistrationDetails = async (body) => {

        const user_id = body.user_id;
        const vol_op_id = body.vol_op_id;
        const vol_op_partner_name = body.vol_op_partner_name;
        const vol_op_title = body.vol_op_title;
        const vol_op_completion_status = body.vol_op_completion_status;
        const vol_op_subpartner_name = body.vol_op_subpartner_name;
        const vol_op_certificate_link = body.vol_op_certificate_link;
        const vol_op_certified_date = body.vol_op_certified_date;
        console.log('inside volOppRegistrationDetails---', user_id);
        try {
            await dbConnection.getClient().query(`call volunteering.create_update_volunteering_opportunity_registrations($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['INSERT', user_id, vol_op_id, vol_op_partner_name, vol_op_title, vol_op_completion_status, vol_op_subpartner_name, vol_op_certificate_link, vol_op_certified_date]);
            
            return ({ "statusCode": 200, "message": "Enrolled opportunity data saved", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw (errObj);  
        }
    }

    this.volOppBookmarkDetails = async (body) => {

        const user_id = body.user_id;
        const bookmark_opportunity_id_1 = body.bookmark_opportunity_id_1;
        const bookmark_opportunity_partner_name_1 = body.bookmark_opportunity_partner_name_1;
        const bookmark_opportunity_id_2 = null;
        const bookmark_opportunity_partner_name_2 = null;
        const bookmark_opportunity_id_3 = null;
        const bookmark_opportunity_partner_name_3 = null;
        const bookmark_opportunity_id_4 = null;
        const bookmark_opportunity_partner_name_4 = null;
        const bookmark_opportunity_id_5 = null;
        const bookmark_opportunity_partner_name_5 = null;

        try {
            await dbConnection.getClient().query(`call volunteering.create_update_vol_op_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['INSERT', `${user_id}`, `${bookmark_opportunity_id_1}`, `${bookmark_opportunity_partner_name_1}`, `${bookmark_opportunity_id_2}`, `${bookmark_opportunity_partner_name_2}`, `${bookmark_opportunity_id_3}`, `${bookmark_opportunity_partner_name_3}`, `${bookmark_opportunity_id_4}`, `${bookmark_opportunity_partner_name_4}`, `${bookmark_opportunity_id_5}`, `${bookmark_opportunity_partner_name_5}`]);
            // console.log(`Created.`, result);
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateVolOppBookmarkDetails = async (body) => {

        const user_id = body.user_id;
        const bookmark_opportunity_id_1 = body.bookmark_opportunity_id_1;
        const bookmark_opportunity_partner_name_1 = body.bookmark_opportunity_partner_name_1;
        const bookmark_opportunity_id_2 = null;
        const bookmark_opportunity_partner_name_2 = null;
        const bookmark_opportunity_id_3 = null;
        const bookmark_opportunity_partner_name_3 = null;
        const bookmark_opportunity_id_4 = null;
        const bookmark_opportunity_partner_name_4 = null;
        const bookmark_opportunity_id_5 = null;
        const bookmark_opportunity_partner_name_5 = null;

        try {
            await dbConnection.getClient().query(`call volunteering.create_update_vol_op_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['UPDATE', `${user_id}`, `${bookmark_opportunity_id_1}`, `${bookmark_opportunity_partner_name_1}`, `${bookmark_opportunity_id_2}`, `${bookmark_opportunity_partner_name_2}`, `${bookmark_opportunity_id_3}`, `${bookmark_opportunity_partner_name_3}`, `${bookmark_opportunity_id_4}`, `${bookmark_opportunity_partner_name_4}`, `${bookmark_opportunity_id_5}`, `${bookmark_opportunity_partner_name_5}`]);
            // console.log(`Updated Successfully.`, result);
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err });
        }
    }

    this.getVolOppbookmarkDetails = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
 
        try {
            const result = await dbConnection.getClient().query(`select * from volunteering.get_vol_op_bookmarks_vw WHERE account_login_id= $1`, [`${user_id}`]);
            console.log("result-------------", result);            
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

module.exports = new volunteerDBController();