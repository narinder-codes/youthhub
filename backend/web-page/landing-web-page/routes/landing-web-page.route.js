const webPageController = require("../controller/landing-web-page.controller");

module.exports = app => {

    //partner API
    app.get('/api/get-partner', webPageController.getPartner);

    //feedback API
    app.get('/api/get-feedback', webPageController.getFeedback);

};