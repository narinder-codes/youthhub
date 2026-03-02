const volOppController = require("../controller/volunteer-opportunities.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    app.post('/api/opportunity-registration', auth.decode, volOppController.volOppRegistration);

    app.post('/api/opportunityBookmarkDetails', auth.decode, volOppController.volOppBookmarkDetails);
    app.put('/api/update-opportunityBookmarkDetails', auth.decode, volOppController.updateVolOppBookmarkDetails);
    app.get('/api/get-opportunityBookmarkDetails',auth.decode,volOppController.getVolOppbookmarkDetails);

};