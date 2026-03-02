const sendEmailForAdminNotifications = require('../email/routes/email.route');


module.exports = app => {
    sendEmailForAdminNotifications(app)
    return app
}