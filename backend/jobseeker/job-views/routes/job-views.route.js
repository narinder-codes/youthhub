const userController = require("../controller/job-views.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    
    app.post('/api/job-views', auth.decode, userController.jobView);

};