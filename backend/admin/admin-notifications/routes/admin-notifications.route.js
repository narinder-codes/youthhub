const adminController = require("../controller/admin-notifications.controller");
const adminAuth = require("../../../middleware/adminAuth");
let path = require("path");

const multer = require('multer');
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../uploads/"));
      },
      filename: function (req, file, cb) {
        cb(null, file.originalname);
      },
})
const uploadStrategyFile = multer({ storage: storage, limits: { fileSize: 2000000 } }).single('file');

module.exports = app => {

        //keycloak authorization
        app.post('/api/admin-sendEmail', adminController.adminSendEmail);

        //get notifications
        app.get('/api/get-admin-notifications', adminAuth.decode, adminController.getNotifications); 
        
        //post notifications
        app.post('/api/admin-notifications', adminAuth.decode, adminController.adminNotifications);

        app.post('/api/admin-attachments', uploadStrategyFile, adminAuth.decode, adminController.uploadAdminAttachments);

        app.delete('/api/delete-attachments', adminAuth.decode, adminController.deleteAdminAttachments);

        app.get('/api/get-page-routes', adminAuth.decode, adminController.getPageRoutes)
       
};