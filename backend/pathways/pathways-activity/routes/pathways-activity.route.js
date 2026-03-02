const pathwaysActivityController = require("../controller/pathways-activity.controller");
const pathwaysAuth = require("../../../middleware/pathwaysAuth");


module.exports = app => {

        //profile details
        app.get('/api/pathways-user/get-pathways-user-activity', pathwaysAuth.decode, pathwaysActivityController.getPathwaysActivityDetails);
        app.post('/api/pathways-user/update-activity-status', pathwaysAuth.decode, pathwaysActivityController.updateActivityStatus);

        app.get('/api/pathways-user/get-pathways-summary-assigned', pathwaysAuth.decode, pathwaysActivityController.getPathwaysSummaryAssigned);
        app.get('/api/pathways-user/get-pathways-summary-inprogress', pathwaysAuth.decode, pathwaysActivityController.getPathwaysSummaryInprogress);
        app.get('/api/pathways-user/get-pathways-summary-completed', pathwaysAuth.decode, pathwaysActivityController.getPathwaysSummaryCompleted);
        app.get('/api/pathways-user/get-pathways-summary', pathwaysAuth.decode, pathwaysActivityController.getPathwaysSummary);

        // to get pathways list by Pathway Id
        app.get('/api/pathways-user/get-admin-PathwaysListById/:pathwayId', pathwaysAuth.decode, pathwaysActivityController.getPathwaysById);
};