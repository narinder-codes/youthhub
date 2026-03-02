const emailController = require("../controller/email.controller");
const auth = require("../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/sendEmail', auth.decode, emailController.sendEmail);
};