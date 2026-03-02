const pathwaysAdminController = require("../controller/pathways-admin-login.controller");
const pathwaysAdminAuth = require("../../../middleware/pathwaysAdminAuth");

module.exports = app => {

        app.post('/api/pathways-admin/pathways-admin-login', pathwaysAdminController.pathwaysAdminLogin);
        app.post('/api/pathways-admin/pathways-admin-sendOTPEmail', pathwaysAdminController.sendOTPEmail);
        app.post('/api/pathways-admin/pathways-admin-verifyOTP', pathwaysAdminController.verifyOTP);
        app.put('/api/pathways-admin/pathways-admin-resetPassword', pathwaysAdminController.resetPassword); 
        
        //profile details
        app.get('/api/pathways-admin/get-pathways-admin-profile', pathwaysAdminAuth.decode, pathwaysAdminController.getPathwaysAdminProfileDetails);
        // app.put('/api/update-pathways-admin-profile', pathwaysAdminAuth.decode, pathwaysAdminController.updateAdminProfileDetails);
};