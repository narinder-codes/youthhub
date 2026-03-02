const adminLogin = require('../admin/admin-login/routes/admin-login.route');
const adminNotifications = require('../admin/admin-notifications/routes/admin-notifications.route');
const adminReportJobs = require('../admin/admin-report-job/routes/admin-report-job.route');

module.exports = app => {
    adminLogin(app)
    adminNotifications(app)
    adminReportJobs(app)
    return app
}