const dbConnection = require('../db');


function NotificationsDBModel() {

    this.getnotificationDetails = async (user_id, role, channel) => {
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_notifications_vw WHERE login_role = $1 and login_user_id = $2 and notification_channel = $3`, [role, user_id, channel]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Notification details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.getNotificationsCountDetails = async (user_id, role, channel) => {
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_notifications_dashboard_vw WHERE login_role= $1 and login_user_id = $2 and notification_channel = $3`, [role, user_id, channel]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "Notification details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.updateNotificationStatusDetails = async (body) => {

        const login_user_id = body.user_id;
        console.log("login_user_id", login_user_id);
        const notification_title = body.notification_title;
        const notification = body.notification;
        const notification_status = body.notification_status;

        try {
            
            await dbConnection.getClient().query(`call public.update_notification_status($1, $2, $3, $4, $5)`, ['UPDATE', login_user_id, notification_title, notification, notification_status]);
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

module.exports = new NotificationsDBModel();