const pathwaysAdminController = require("../controller/master-details.controller");
const pathwaysAdminAuth = require("../../../middleware/pathwaysAdminAuth");

module.exports = app => {
        app.get('/api/pathways-admin/get-pathways-admin-masterDetails', pathwaysAdminController.getMasterDetails);
    };
