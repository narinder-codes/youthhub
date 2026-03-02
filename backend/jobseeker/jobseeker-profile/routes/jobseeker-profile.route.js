const userController = require("../controller/jobseeker-profile.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/jobseeker-profile', auth.decode, userController.jobseekerProfile);
    app.get('/api/get-jobseeker-profile', auth.decode, userController.getJobseekerProfile);
    app.put('/api/update-jobseeker-profile', auth.decode, userController.updateJobseekerProfile);

    //get profile percentage API
    app.get('/api/profile-percentage', auth.decode, userController.profilePercentage);

    app.post('/api/jobseeker-profile-completion', auth.decode, userController.jobseekerProfileCompletion);

    //to save uid_feedback in db
    app.post('/api/jobseeker-profile-uid', auth.decode, userController.jobseekerProfileUID);

    //to update email_verified in DB if email changes
    app.post('/api/jobseeker-email-verified', auth.decode, userController.jobseekerEmailVerified);

    // delete account API
    app.delete('/api/delete-account', auth.decode, userController.deleteAccount);
};