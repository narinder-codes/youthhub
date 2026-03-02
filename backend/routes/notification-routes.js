const notificationAPIs = require('../notifications/routes/notifications.routes');


module.exports = app => {
    notificationAPIs(app)
    return app
}