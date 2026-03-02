const volunteerController = require("../controller/volunteer-profile.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    app.post('/api/volunteer-profile', auth.decode, volunteerController.saveVolunteerProfile);
    app.put('/api/update-volunteer-profile', auth.decode, volunteerController.updateVolunteerProfile);
    app.get('/api/get-volunteer-profile', auth.decode, volunteerController.getVolunteerProfile);
    app.get('/api/get-volunteer-profile-completion', auth.decode, volunteerController.getVolunteerProfileCompletion);
    app.post('/api/volunteer-profile-completion', auth.decode, volunteerController.volunteerProfileCompletion);
};