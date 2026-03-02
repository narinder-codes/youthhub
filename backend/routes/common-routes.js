const userRole = require('../common/routes/user-role-tracker.routes');
const partnerEmailRequirementStatus = require('../common/routes/check-partner-EmailRequirement.routes');
const zipcode = require('../common/routes/zipcode.routes');
const share = require('../common/routes/share.routes');

module.exports = app => {
    userRole(app)
    partnerEmailRequirementStatus(app)
    zipcode(app)
    share(app)
    return app
}