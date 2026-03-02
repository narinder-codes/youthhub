//const masterDetails = require('../volunteer/master-details/routes/master-details.route');
//const certificateDetails = require('../volunteer/volunteer-certification/routes/volunteer-certification.route');
const preferenceDetails = require('../volunteer/volunteer-preferences/routes/volunteer-preferences.route');
const volProfile = require('../volunteer/volunteer-profile/routes/volunteer-profile.route');
const volopportunities = require('../volunteer/volunteer-opportunities/routes/volunteer-opportunities.route');
const masterDetails = require('../volunteer/master-details/routes/master-details.route');
const volDashboard = require('../volunteer/volunteer-dashboard/routes/volunteer-dashboard.route');
module.exports = app => {
    //masterDetails(app)
    //certificateDetails(app)
    volProfile(app)
    preferenceDetails(app)
    volopportunities(app)
    masterDetails(app)
    volDashboard(app)
    return app
}