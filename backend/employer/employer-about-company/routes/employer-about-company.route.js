const userController = require("../controller/employer-about-company.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/employer-about-company', auth.decode, userController.employerAboutCompany);
    app.get('/api/get-employer-about-company', auth.decode, userController.getEmployerAboutCompany);
    app.put('/api/update-employer-about-company', auth.decode, userController.updateEmployerAboutCompany);
};