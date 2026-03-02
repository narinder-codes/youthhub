// Import the modules you want to test
const adminRoutes = require('../routes/admin-routes');
const adminLogin = require('../admin/admin-login/routes/admin-login.route');
const adminNotifications = require('../admin/admin-notifications/routes/admin-notifications.route');

const versionRoutes = require('../routes/app-version-routes');
const appVersionDetails = require('../app-version/routes/app-version.routes');

const chatbotRoutes = require('../routes/chatbot-routes');
const sendChatbotDetails = require('../chatbot/routes/chatbot.route');

const adminNotificationRoutes = require('../routes/email-routes');
const sendEmailForAdminNotifications = require('../email/routes/email.route');

const employerRoutes = require('../routes/employer-routes');
const employerAboutCompany = require('../employer/employer-about-company/routes/employer-about-company.route');
const employerCompanyDetails = require('../employer/employer-company-details/routes/employer-company-details.route');
const employerProfile = require('../employer/employer-profile/routes/employer-profile.route');
const employerUploadDocuments = require('../employer/employer-upload-documents/routes/employer-upload-documents.route');
const employerAboutJob = require('../employer/employer-about-job/routes/employer-about-job.route');
const employerJobRequirements = require('../employer/employer-job-requirements/routes/employer-job-requirements.route');
const employerMasterDetails = require('../employer/employer-master-details/routes/employer-master-details.route');
const getEmployerDashboardDetails = require('../employer/employer-dashboard/routes/employer-dashboard.route');
const getEmployerTopJobListDetails = require('../employer/employer-top-job-list/routes/employer-top-job-list.route');

const jobseekerRoutes = require('../routes/jobseeker-routes');
const additionalInfo = require('../jobseeker/additional_info/routes/additional-info.route');
const jobseekerProfile = require('../jobseeker/jobseeker-profile/routes/jobseeker-profile.route');
const jobseekerPreferences = require('../jobseeker/jobseeker-preferences/routes/jobseeker-preferences.route');
const cvBuilding = require('../jobseeker/cv-building/routes/cv-building.route');
const jobs = require('../jobseeker/jobs/routes/jobs.route');
const masterDetails = require('../jobseeker/master-details/routes/master-details.route');
const webhookFlyvheel = require('../jobseeker/webhook-flyvheel/routes/webhook-flyvheel.route');
const jobViews = require('../jobseeker/job-views/routes/job-views.route');

// Import the module you want to test
const keycloakRoutes = require('../routes/keycloak-routes');
const keycloak = require('../keycloak/routes/keycloak.route');

// Import the modules you want to test
const learnerRoutes = require('../routes/learner-routes');
const certificateDetails = require('../learner/leraner-certification/routes/leraner-certification.route');
const upskillingPreferenceDetails = require('../learner/upskilling-preferences/routes/upskilling-preferences.route');
const learnerProfile = require('../learner/learner-profile/routes/learner-profile.route');

// Import the module you want to test
const notificationRoutes = require('../routes/notification-routes');
const notificationAPIs = require('../notifications/routes/notifications.routes');

const partnerRoutes = require('../routes/partner-routes');
const partnerAPIs = require('../partner/routes/partner.routes');

const landingWebPageRoutes = require('../routes/web-page-routes');
const landingWebPage = require('../web-page/landing-web-page/routes/landing-web-page.route');

const employerAboutCompanyRoutes = require('../employer/employer-about-company/routes/employer-about-company.route');
const userController = require("../employer/employer-about-company/controller/employer-about-company.controller");
const adminController = require('../admin/admin-login/controller/admin-login.controller');

// Create mock functions for the imported modules
jest.mock('../admin/admin-login/routes/admin-login.route');
jest.mock('../admin/admin-notifications/routes/admin-notifications.route');

jest.mock('../employer/employer-about-company/routes/employer-about-company.route');
jest.mock('../employer/employer-company-details/routes/employer-company-details.route');
jest.mock('../employer/employer-profile/routes/employer-profile.route');
jest.mock('../employer/employer-upload-documents/routes/employer-upload-documents.route');
jest.mock('../employer/employer-about-job/routes/employer-about-job.route');
jest.mock('../employer/employer-job-requirements/routes/employer-job-requirements.route');
jest.mock('../employer/employer-master-details/routes/employer-master-details.route');
jest.mock('../employer/employer-dashboard/routes/employer-dashboard.route');
jest.mock('../employer/employer-top-job-list/routes/employer-top-job-list.route');

jest.mock('../jobseeker/additional_info/routes/additional-info.route');
jest.mock('../jobseeker/jobseeker-profile/routes/jobseeker-profile.route');
jest.mock('../jobseeker/jobseeker-preferences/routes/jobseeker-preferences.route');
jest.mock('../jobseeker/cv-building/routes/cv-building.route');
jest.mock('../jobseeker/jobs/routes/jobs.route');
jest.mock('../jobseeker/master-details/routes/master-details.route');
jest.mock('../jobseeker/webhook-flyvheel/routes/webhook-flyvheel.route');
jest.mock('../jobseeker/job-views/routes/job-views.route');

jest.mock('../learner/master-details/routes/master-details.route');
jest.mock('../learner/leraner-certification/routes/leraner-certification.route');
jest.mock('../learner/upskilling-preferences/routes/upskilling-preferences.route');
jest.mock('../learner/learner-profile/routes/learner-profile.route');
// Create a mock app object
const mockApp = {
  get: jest.fn(),
  post: jest.fn(),
  put: jest.fn(),
};

// Test case
describe('adminRoutes', () => {
  it('should call adminLogin and adminNotifications with the app object', () => {
    // Call the module function with the mock app object
    adminRoutes(mockApp);
    // Expect the adminLogin and adminNotifications to have been called with the app object
    expect(adminLogin).toHaveBeenCalledWith(mockApp);
    expect(adminNotifications).toHaveBeenCalledWith(mockApp);
  });
});

// Test case
describe('versionRoutes', () => {
  it('should call appVersionDetails with the app object', () => {
    versionRoutes(mockApp);
    expect(appVersionDetails).toHaveBeenCalledWith(mockApp);
  });
});

// Test case
describe('chatbotRoutes', () => {
  it('should call sendChatbotDetails with the app object', () => {
    chatbotRoutes(mockApp);
    expect(sendChatbotDetails).toHaveBeenCalledWith(mockApp);
  });
});


// Test case
describe('adminNotificationRoutes', () => {
  it('should call sendEmailForAdminNotifications with the app object', () => {
    adminNotificationRoutes(mockApp);
    expect(sendEmailForAdminNotifications).toHaveBeenCalledWith(mockApp);
  });
});

// Test case

describe('employerRoutes', () => {
  it('should call the specified employer methods with the app object', () => {
    employerRoutes(mockApp);
    expect(employerAboutCompany).toHaveBeenCalledWith(mockApp);
    expect(employerCompanyDetails).toHaveBeenCalledWith(mockApp);
    expect(employerProfile).toHaveBeenCalledWith(mockApp);
    expect(employerUploadDocuments).toHaveBeenCalledWith(mockApp);
    expect(employerAboutJob).toHaveBeenCalledWith(mockApp);
    expect(employerJobRequirements).toHaveBeenCalledWith(mockApp);
    expect(employerMasterDetails).toHaveBeenCalledWith(mockApp);
    expect(getEmployerDashboardDetails).toHaveBeenCalledWith(mockApp);
    expect(getEmployerTopJobListDetails).toHaveBeenCalledWith(mockApp);
  });
});

describe('jobseekerRoutes', () => {
  it('should call the specified jobseeker methods with the app object', () => {
    jobseekerRoutes(mockApp);
    expect(additionalInfo).toHaveBeenCalledWith(mockApp);
    expect(jobseekerProfile).toHaveBeenCalledWith(mockApp);
    expect(jobseekerPreferences).toHaveBeenCalledWith(mockApp);
    expect(cvBuilding).toHaveBeenCalledWith(mockApp);
    expect(jobs).toHaveBeenCalledWith(mockApp);
    expect(masterDetails).toHaveBeenCalledWith(mockApp);
    expect(webhookFlyvheel).toHaveBeenCalledWith(mockApp);
    expect(jobViews).toHaveBeenCalledWith(mockApp);
  });
});

// Test case
describe('keycloakRoutes', () => {
  it('should call the keycloak route function with the app object', () => {
    keycloakRoutes(mockApp);
    expect(keycloak).toHaveBeenCalledWith(mockApp);
  });
});

// Test case
describe('learnerRoutes', () => {
  it('should call the specified learner route functions with the app object', () => {
    learnerRoutes(mockApp);
    expect(certificateDetails).toHaveBeenCalledWith(mockApp);
    expect(learnerProfile).toHaveBeenCalledWith(mockApp);
    expect(upskillingPreferenceDetails).toHaveBeenCalledWith(mockApp);
  });
});


describe('notificationRoutes', () => {
  it('should call the notificationAPIs route function with the app object', () => {
    notificationRoutes(mockApp);
    expect(notificationAPIs).toHaveBeenCalledWith(mockApp);
  });
});

describe('partnerRoutes', () => {
  it('should call the partnerAPIs route function with the app object', () => {
    partnerRoutes(mockApp);
    expect(partnerAPIs).toHaveBeenCalledWith(mockApp);
  });
});

describe('landingWebPageRoutes', () => {
  it('should call the landingWebPage route function with the app object', () => {
    landingWebPageRoutes(mockApp);
    expect(landingWebPage).toHaveBeenCalledWith(mockApp);
  });
});


const mockAuth = {
  decode: jest.fn(),
};

describe('employerAboutCompanyRoutes', () => {
  it('should define the expected routes and use the auth middleware', () => {
    employerAboutCompanyRoutes(mockApp);
    expect(mockApp.post).toHaveBeenCalledWith('/api/employer-about-company', mockAuth.decode, userController.employerAboutCompany);
    expect(mockApp.get).toHaveBeenCalledWith('/api/get-employer-about-company', mockAuth.decode, userController.getEmployerAboutCompany);
    expect(mockApp.put).toHaveBeenCalledWith('/api/update-employer-about-company', mockAuth.decode, userController.updateEmployerAboutCompany);
  });
});


// Test case for admin-login routes
describe('adminLoginRoutes', () => {
  it('should define the expected routes and use the adminController functions', () => {
    adminLogin(mockApp);
    expect(mockApp.post).toHaveBeenCalledWith('/api/admin-login', adminController.adminLogin);
    expect(mockApp.get).toHaveBeenCalledWith('/api/admin-sendOTPEmail/:username', adminController.sendOTPEmail);
    expect(mockApp.post).toHaveBeenCalledWith('/api/admin-verifyOTP', adminController.verifyOTP);
    expect(mockApp.put).toHaveBeenCalledWith('/api/admin-resetPassword', adminController.resetPassword);
  });
});