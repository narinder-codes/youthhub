const userController = require("../controller/employer-master-details.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.get('/api/get-Employer-MasterDetails/:data', userController.getEmployerMasterDetails);
};