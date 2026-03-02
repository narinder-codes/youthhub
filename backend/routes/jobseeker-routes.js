const additionalInfo = require('../jobseeker/additional_info/routes/additional-info.route');
const jobseekerProfile = require('../jobseeker/jobseeker-profile/routes/jobseeker-profile.route');
const jobseekerPreferences = require('../jobseeker/jobseeker-preferences/routes/jobseeker-preferences.route');
const cvBuilding = require('../jobseeker/cv-building/routes/cv-building.route');
const jobs = require('../jobseeker/jobs/routes/jobs.route');
const masterDetails = require('../jobseeker/master-details/routes/master-details.route');
const webhookFlyvheel = require('../jobseeker/webhook-flyvheel/routes/webhook-flyvheel.route');
const jobViews = require('../jobseeker/job-views/routes/job-views.route');

module.exports = app => {
    additionalInfo(app)
    jobseekerProfile(app)
    jobseekerPreferences(app)
    cvBuilding(app)
    jobs(app)
    masterDetails(app)
    webhookFlyvheel(app)
    jobViews(app)
    return app
}