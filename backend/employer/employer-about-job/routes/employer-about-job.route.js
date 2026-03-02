const userController = require("../controller/employer-about-job.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/employer-about-job', auth.decode, userController.employerAboutJob);
    app.get('/api/get-employer-about-job', auth.decode, userController.getEmployerAboutJob);
    app.put('/api/update-employer-about-job', auth.decode, userController.updateEmployerAboutJob);
};