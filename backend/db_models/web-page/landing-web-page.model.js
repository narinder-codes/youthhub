const dbConnection = require('../db');


function landingWebPageDBModel() {

    this.getPartnerDetails = async () => {
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_partner_vw;`);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Partner details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.getFeedbackDetails = async () => {
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_feedback_vw;`);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
}

module.exports = new landingWebPageDBModel();