const pathwaysAdminLogin = require('../pathways-admin/pathways-admin-login/routes/pathways-admin-login.route');
const pathwaysAdminDetails = require('../pathways-admin/pathways/routes/pathways.route');
const activitiesAdminDetails = require('../pathways-admin/activities/routes/activities.route');
const masterDetails = require('../pathways-admin/master-details/routes/master-details.route');

module.exports = app => {
    pathwaysAdminLogin(app)
    pathwaysAdminDetails(app)
    activitiesAdminDetails(app)
    masterDetails(app)
    
    return app
}