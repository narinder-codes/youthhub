const adminController = require("../controller/admin-report-job.controller");
const adminAuth = require("../../../middleware/adminAuth");
//const adminAuth = require("../../middleware/adminAuth");

module.exports = app => {

        app.get('/api/admin-get-report-jobs', adminAuth.decode, adminController.getReportJobs);

        app.get('/api/admin-get-report-joblists', adminAuth.decode, adminController.getAdminReportJobs);

        app.post('/api/admin-report-jobs', adminAuth.decode, adminController.adminReportJobs);
     
};