const userController = require("../controller/employer-job-requirements.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/employer-job-requirements', auth.decode, userController.employerJobRequirements);
    app.get('/api/get-employer-job-requirements', auth.decode, userController.getEmployerJobRequirements);
    app.put('/api/update-employer-job-requirements', auth.decode, userController.updateEmployerJobRequirements);
};