const activitiesController = require("../controller/activities.controller");
const auth = require("../../../middleware/pathwaysAdminAuth");

module.exports = app =>{

    //  to get Activities list
    app.get('/api/pathways-admin/get-admin-ActivitiesList', auth.decode, activitiesController.getActivities);
    
    // to get activites by acitivity Id
    app.post('/api/pathways-admin/get-admin-ActivitiesListById', auth.decode, activitiesController.getActivityById);
    
    // to get unique activity id
    app.get('/api/pathways-admin/get-activityId',auth.decode, activitiesController.getActivityId);

    //  to create Activities
    app.post('/api/pathways-admin/createActivity', auth.decode, activitiesController.createActivity);
   
    // to update Activities
    app.put ('/api/pathways-admin/updateActivity', auth.decode, activitiesController.updateActivity);

    //csv mapping
    app.post('/api/pathways-admin/CSVMappingActivity', auth.decode, activitiesController.CSVMappingActivity);

    app.put ('/api/pathways-admin/updateCSVMappingActivity', auth.decode, activitiesController.updateCSVMappingActivity);
};