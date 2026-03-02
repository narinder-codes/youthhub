const notificationsController = require("../controller/notifications.controller");
const auth = require("../../middleware/auth");

module.exports = app => {
 
        //get notifications
        app.get('/api/notifications', auth.decode, notificationsController.getNotifications);

        //get notifications count
        app.get('/api/notificationsCount', auth.decode, notificationsController.getnotificationsCount);

        //to store read flag in DB
        app.post('/api/updateNotificationStatus', auth.decode, notificationsController.updateNotificationStatus)
    
    
};