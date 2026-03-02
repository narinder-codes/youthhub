const dbConnection = require('../db');


function AdminNotificationsDBModel() {
    
    this.getNotificationsDetails = async (auth) => {
        const user_id = auth;
        console.log("user_id: ", user_id);
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_admin_notifications_vw;`);
            console.log("result--------------admin", result.rows);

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

   this.adminNotificationsDetails = async (body) => {

    const notification_target_audience = body.notification_target_audience;
    const notification_channel = body.notification_channel;
    const notification_type = body.notification_type;
    const notification_subject = body.notification_subject;
    const notification_occassion = body.notification_occassion;
    const notification_message = body.notification_message;
    const notification_signature = body.notification_signature;
    const notification_attachments1 = body.notification_attachments1;
    const notification_attachments2 = body.notification_attachments2;
    const notification_attachments3 = body.notification_attachments3;
    const notification_attachments4 = body.notification_attachments4;
    const notification_requestor_email = body.notification_requestor_email;
    const notification_requestor_name = body.notification_requestor_name;

    try {
        
        await dbConnection.getClient().query(`call public.create_update_admin_notifications($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)`, ['INSERT', notification_target_audience, notification_channel, notification_type, notification_subject, notification_occassion, notification_message, notification_signature, notification_attachments1, notification_attachments2, notification_attachments3, notification_attachments4, notification_requestor_email, notification_requestor_name]);
        // console.log(`Created.`, result);
      
        return ({ "statusCode": 201, "message": "Created", "data": {} });
    }
    catch (err) {
        console.log("err from db====>", err);
        throw ({ "statusCode": 500, "message": err, "data": {} });
        // res.status(400);
        // res.send(err);
    }
}

this.blobURLforattchment = async (user_id, file) => {
    try {
        
        return ({ "statusCode": 200, "message": "Attchment uploaded successfully", "data": { "URL": file } });
    }
    catch (err) {
        console.log("err from db====>", err);
        let errObj = { "statusCode": 500, "message": err, "data": {} };
        throw errObj;
    }
}

this.getPageRoutesDetails = async (service) => {
    console.log("service: ", service);
    try {
        const result = await dbConnection.getClient().query(`select * from public.get_page_routes_vw where service = $1`, [service]);
        console.log("result--------------admin", result.rows);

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
}

module.exports = new AdminNotificationsDBModel();