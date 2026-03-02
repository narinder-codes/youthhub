const partnerController = require("../controller/partner.controller");
const partnerAuth = require("../../middleware/partnerAuth");
const auth = require("../../middleware/learnerAuth");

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
const uploadStrategyFile = multer({ storage: storage, limits: { fileSize: 2000000 } }).array('images');

module.exports = app => {

        //keycloak authorization
        app.post('/api/login', partnerController.login);

        //webhooks
        app.post('/api/webhook/joblists', partnerAuth.ensureAuthenticated, partnerController.jobListsWebhook);
        
        //get data based on jobId
        app.get('/api/getCandidatesList', partnerAuth.ensureAuthenticated, partnerController.getCandidatesList);
    
        //application status update
        app.post('/api/applicationStatus', partnerAuth.ensureAuthenticated, partnerController.applicationStatus);
    
        //easy apply API
        app.post('/api/partner', partnerController.partnerAPI);

        // Pillar II

        // webhooks for course
        app.post('/api/webhook/courselists', partnerAuth.ensureAuthenticated, partnerController.courseListsWebhook);

         //course status update
         app.post('/api/courseStatus', partnerAuth.ensureAuthenticated, partnerController.courseStatus);

         app.post('/api/partnerFileAuthorizeAccess', partnerAuth.ensureAuthenticated, partnerController.partnerFileAuthorizeAccess);

         app.get('/api/learner-details', auth.decode, partnerController.getLearnerDetailsForPartner);

         app.post('/api/generateJwtForNIIT', auth.decode, partnerController.generateJwtForNIIT);

         app.post('/api/registerPartnerOpporturnity', auth.decode, partnerController.registerPartnerOpporturnity);
         
         app.get('/api/yomaWebHooks', partnerController.yomaWebhook);
         //Pillar III

         //webhook for volunteer
         app.post('/api/webhook/volunteerlists', partnerAuth.ensureAuthenticated, partnerController.volunteerListsWebhook);
         
          //volunteer opportunity status update
          app.post('/api/opportunityStatus', partnerAuth.ensureAuthenticated, partnerController.volOppStatus);

          app.get('/api/getJobs', partnerAuth.ensureAuthenticated, partnerController.getJobs);

          //merilife actions
          //app.post('/api/merilife/get-token', partnerController.getTokenMerilife);

          app.post('/api/merilife/get-action-list', uploadStrategyFile, partnerController.getActionList);

          app.post('/api/merilife/get-task-details', uploadStrategyFile, partnerController.getTaskDetails)

          app.post('/api/merilife/submit-action-task', uploadStrategyFile, partnerController.submitActionTask)

          // SSO Registration
          
          app.post('/api/ssoRegistration', partnerAuth.ensureAuthenticated, partnerController.ssoRegistration);

          //p2e courses
          //app.get('/api/insert-p2e-courses', partnerController.fetchAndInsertCourses);

    
};