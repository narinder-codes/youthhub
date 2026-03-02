const masterDetails = require('../learner/master-details/routes/master-details.route');
const certificateDetails = require('../learner/leraner-certification/routes/leraner-certification.route');
const upskillingPreferenceDetails = require('../learner/upskilling-preferences/routes/upskilling-preferences.route');
const learnerProfile = require('../learner/learner-profile/routes/learner-profile.route');

module.exports = app => {
    masterDetails(app)
    certificateDetails(app)
    learnerProfile(app)
    upskillingPreferenceDetails(app)
    return app
}