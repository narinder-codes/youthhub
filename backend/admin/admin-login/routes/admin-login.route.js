const adminController = require("../controller/admin-login.controller");
const adminAuth = require("../../../middleware/adminAuth");

module.exports = app => {

        app.post('/api/admin-login', adminController.adminLogin);
        app.post('/api/admin-sendOTPEmail', adminController.sendOTPEmail);
        app.post('/api/admin-verifyOTP', adminController.verifyOTP);
        app.put('/api/admin-resetPassword', adminController.resetPassword); 
        
        //profile details
        app.get('/api/get-admin-profile', adminAuth.decode, adminController.getAdminProfileDetails);
        app.put('/api/update-admin-profile', adminAuth.decode, adminController.updateAdminProfileDetails);
};