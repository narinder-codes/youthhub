const userController = require("../controller/employer-company-details.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/employer-company-details', auth.decode, userController.employerCompanyDetails);
    app.get('/api/get-employer-company-details', auth.decode, userController.getEmployerCompanyDetails);
    app.put('/api/update-employer-company-details', auth.decode, userController.updateEmployerCompanyDetails);
};