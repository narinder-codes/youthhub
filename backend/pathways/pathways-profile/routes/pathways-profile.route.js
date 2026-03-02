const pathwaysController = require("../controller/pathways-profile.controller");
const pathwaysAuth = require("../../../middleware/pathwaysAuth");
const rateLimit = require("express-rate-limit"); 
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

const apiLimiter = rateLimit({
    windowMs: 60 * 5000,  
    max: 5, 
    handler: (req, res) => {
      res.status(429).json({
        "message": "Too many incorrect attempts. Please try again after 5 minutes",
      });
    },
    keyGenerator: (req) => {
      console.log("keyGenerator req", req);
      console.log('username', req.params.userId);
      return req.params.userId;
    },
  });

module.exports = app => {

        app.post('/api/pathways-user/pathways-user-signup', pathwaysController.pathwaysUserSignup);
        app.post('/api/pathways-user/pathways-user/checkUserExist', pathwaysController.checkUserKeycloak);
        app.get('/api/pathways-user/pathways-user/sendOtp/:userId', apiLimiter, pathwaysController.sendOtp);
        app.post('/api/pathways-user/pathways-user-login', pathwaysController.pathwaysUserLogin);
        app.post('/api/pathways-user/pathways-user-verifyOTP', pathwaysController.verifyOTP);
        app.put('/api/pathways-user/pathways-user-resetPassword', pathwaysController.resetPassword); 
        
        //profile details
        app.get('/api/pathways-user/get-pathways-user-profile', pathwaysAuth.decode, pathwaysController.getPathwaysProfileDetails);
        app.post('/api/pathways-user/create-pathways-user-profile', pathwaysAuth.decode, pathwaysController.createPathwaysProfileDetails);
        app.put('/api/pathways-user/update-pathways-user-profile', pathwaysAuth.decode, pathwaysController.updatePathwaysProfileDetails);
        app.post('/api/pathways-user/pathway-user-attachments', uploadStrategyFile, pathwaysAuth.decode, pathwaysController.uploadAttachments);
        app.delete('/api/pathways-user/pathway-user-delete-attachments', pathwaysAuth.decode, pathwaysController.deleteAttachments);
};