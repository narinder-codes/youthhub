const employerAboutCompany = require('../employer/employer-about-company/routes/employer-about-company.route');
const employerCompanyDetails = require('../employer/employer-company-details/routes/employer-company-details.route');
const employerProfile = require('../employer/employer-profile/routes/employer-profile.route');
const employerUploadDocuments = require('../employer/employer-upload-documents/routes/employer-upload-documents.route');
const employerAboutJob = require('../employer/employer-about-job/routes/employer-about-job.route');
const employerJobRequirements = require('../employer/employer-job-requirements/routes/employer-job-requirements.route');
const employerMasterDetails = require('../employer/employer-master-details/routes/employer-master-details.route');
const getEmployerDashboardDetails = require('../employer/employer-dashboard/routes/employer-dashboard.route');
const getEmployerTopJobListDetails = require('../employer/employer-top-job-list/routes/employer-top-job-list.route');

module.exports = app => {
    employerAboutCompany(app)
    employerCompanyDetails(app) 
    employerProfile(app)
    employerUploadDocuments(app)
    employerAboutJob(app)
    employerJobRequirements(app)
    employerMasterDetails(app)
    getEmployerDashboardDetails(app)
    getEmployerTopJobListDetails(app)
    return app
}