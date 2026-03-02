const cvbuildingController = require("../controller/cv-building.controller");
const auth = require("../../../middleware/auth");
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
const uploadStrategyImage = multer({ storage: storage, limits: { fileSize: 2000000 } }).single('image');

module.exports = app => {
   
    app.post('/api/educationDetails', auth.decode, cvbuildingController.educationDetails);
    app.get('/api/get-educationDetails', auth.decode, cvbuildingController.getEducationDetails);

    
    app.post('/api/experienceDetails', auth.decode, cvbuildingController.experienceDetails);
    app.get('/api/get-experienceDetails', auth.decode, cvbuildingController.getExperienceDetails);

    
    app.post('/api/emailSend', auth.decode, cvbuildingController.sendEmail);
    app.get('/api/emailVerify', cvbuildingController.emailVerify);

   
    app.post('/api/jobseeker-resume', auth.decode, cvbuildingController.jobseekerResume);
    app.get('/api/get-jobseeker-resume', auth.decode, cvbuildingController.getJobseekerResume);
    app.put('/api/update-jobseeker-resume', auth.decode, cvbuildingController.updateJobseekerResume);

    
    app.post('/api/cv/upload', uploadStrategyFile, auth.decode, cvbuildingController.uploadCV)
    app.delete('/api/cv/delete', auth.decode, cvbuildingController.deleteCV)
    app.get('/api/cv/get-cv-link', auth.decode, cvbuildingController.getCVLink);
    app.post('/api/profileImage/upload', uploadStrategyImage, auth.decode, cvbuildingController.uploadProfileImage);
    app.delete('/api/profileImage/delete', auth.decode, cvbuildingController.deleteProfileImage);
    app.post('/api/profileImage/update', uploadStrategyImage, auth.decode, cvbuildingController.updateProfileImage);
    
    
    app.post('/api/createResume', auth.decode, cvbuildingController.createResume);
    
    app.post('/api/sendEmailResume', auth.decode, cvbuildingController.sendEmailResume);

    
    app.post('/api/fileAuthorizeAccess', auth.decode, cvbuildingController.fileAuthorizeAccess);
};