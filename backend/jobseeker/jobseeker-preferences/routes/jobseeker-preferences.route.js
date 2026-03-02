const userController = require("../controller/jobseeker-preferences.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/jobseeker-preferences', auth.decode, userController.preferences);
    app.get('/api/get-jobseeker-preferences', auth.decode, userController.getPreferences);
    app.put('/api/update-jobseeker-preferences', auth.decode, userController.updatePreferences);

};