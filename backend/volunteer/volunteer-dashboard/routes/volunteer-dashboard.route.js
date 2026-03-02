const volDashboardController = require("../controller/volunteer-dashboard.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    app.get('/api/get-volunteer-opportunities-registration', auth.decode, volDashboardController.getVolunteerOpportunitiesRegistration);
    //app.get('/api/get-opportunityBookmarkDetails',auth.decode,volDashboardController.getVolOppbookmarkDetails);

};