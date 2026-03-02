const userController = require("../controller/employer-dashboard.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.get('/api/get-employer-dashboard-count', auth.decode, userController.getEmployerDashboardCount);
    app.get('/api/get-employer-dashboard-applicants/:job_id', auth.decode, userController.getEmployerDashboardApplicants);
    app.get('/api/get-employer-dashboard-open-positions', auth.decode, userController.getEmployerDashboardOpenPosition);
    app.get('/api/get-employer-dashboard-applications', auth.decode, userController.getEmployerDashboardApplications);
    app.get('/api/get-employer-dashboard-total-views', auth.decode, userController.getEmployerDashboardTotalViews);
    app.get('/api/get-employer-dashboard-total-hires', auth.decode, userController.getEmployerDashboardTotalHires);
    app.get('/api/get-employer-dashboard-jobseeker-viewed-details', auth.decode, userController.getEmployerDashboardJobseekerViewedDetails);
    app.get('/api/get-employer-dashboard-jobseeker-hired-details', auth.decode, userController.getEmployerDashboardJobseekerHiredDetails);
    app.get('/api/get-jobseeker-profile/:jobseeker_id', auth.decode, userController.getJobseekerProfile);
    app.get('/api/get-jobseeker-education-details/:jobseeker_id', auth.decode, userController.getJobseekerEducationDetails);
    app.get('/api/get-jobseeker-experience-details/:jobseeker_id', auth.decode, userController.getJobseekerExperienceDetails);
    app.get('/api/get-jobseeker-skills-details/:jobseeker_id', auth.decode, userController.getJobseekerSkillDetails);
    app.get('/api/get-jobseeker-additional-info-details/:jobseeker_id', auth.decode, userController.getJobseekerAdditionalInfoDetails);
    app.get('/api/get-jobseeker-resume/:jobseeker_id', auth.decode, userController.getJobseekerResume);
    app.put('/api/employer-dashboard-job-status', userController.updateEmployerDashboardJobStatus);
    app.get('/api/get-employer-dashboard-job-status', auth.decode, userController.getEmployerDashboardJobStatus);
};