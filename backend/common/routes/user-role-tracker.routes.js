const userRoleController = require("../controller/user-role-tracker.controller");
const auth = require("../../middleware/auth");

module.exports = app => {

    app.post('/api/update-user-role', auth.decode, userRoleController.updateUserRole);

};