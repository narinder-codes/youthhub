const volunteerController = require("../controller/master-details.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    app.get('/api/get-volunteer-masterDetails', volunteerController.getMasterDetails);
};