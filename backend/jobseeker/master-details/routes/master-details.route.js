const userController = require("../controller/master-details.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.get('/api/get-masterDetails', userController.getMasterDetails);
    app.get('/api/get-masterDetails1/:data', userController.getMasterDetails1);
};