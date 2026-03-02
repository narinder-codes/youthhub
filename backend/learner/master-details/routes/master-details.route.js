const learnerController = require("../controller/master-details.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    app.get('/api/get-learner-masterDetails', learnerController.getMasterDetails);
};