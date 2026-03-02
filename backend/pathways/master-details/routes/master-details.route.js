const pathwaysController = require("../controller/master-details.controller");
const pathwaysAuth = require("../../../middleware/pathwaysAdminAuth");

module.exports = app => {
        app.get('/api/pathways-user/get-pathways-masterDetails', pathwaysController.getMasterDetails);
        app.get('/api/pathways-user/get-institution-code', pathwaysController.getInstitutionCode);
        app.get('/api/pathways-user/get-programme-code', pathwaysController.getProgrammeCode);

    };
