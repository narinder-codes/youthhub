const checkEmailRequirement = require("../controller/check-partner-EmailRequirement.controller");
const auth = require("../../middleware/auth");

module.exports = app => {

    app.get('/api/check-email-requirement', auth.decode, checkEmailRequirement.getEmailRequirement);

};