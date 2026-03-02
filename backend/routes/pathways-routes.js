const masterDetails = require('../pathways/master-details/routes/master-details.route');
const profileDetails = require('../pathways/pathways-profile/routes/pathways-profile.route');
const activityDetails = require('../pathways/pathways-activity/routes/pathways-activity.route');

module.exports = app => {
    masterDetails(app)
    profileDetails(app)
    activityDetails(app)

    
    return app
}