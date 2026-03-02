const preferencesController = require("../controller/volunteer-preferences.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    app.post('/api/volunteer-preferences', auth.decode, preferencesController.volunteerPreferences);
    app.put('/api/update-volunteer-preferences', auth.decode, preferencesController.updateVolunteerPreferences);
    app.get('/api/get-volunteer-preferences',auth.decode, preferencesController.getVolunteerPreferences);

};