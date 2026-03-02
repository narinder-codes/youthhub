const userController = require("../controller/employer-top-job-list.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs/employer-profile', auth.decode, userController.employerProfile);
    app.get('/api/get-employer-top-job-list', auth.decode, userController.getEmployerTopJobListDetails);

    app.get('/api/get-employer-candidate-list', auth.decode, userController.getEmployerCandidateList);
    
};