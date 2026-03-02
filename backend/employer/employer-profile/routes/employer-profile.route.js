const userController = require("../controller/employer-profile.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/employer-profile', auth.decode, userController.employerProfile);
    app.get('/api/get-employer-profile', auth.decode, userController.getEmployerProfile);
    app.put('/api/update-employer-profile', auth.decode, userController.updateEmployerProfile);

    //get profile percentage API
    app.get('/api/employer-profile-percentage', auth.decode, userController.employerProfilePercentage);

    //to save uid_feedback in db
    app.post('/api/employer-profile-uid', auth.decode, userController.employerProfileUID);
};