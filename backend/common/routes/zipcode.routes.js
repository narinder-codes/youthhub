const zipcodeController = require("../controller/zipcode.controller");
const auth = require("../../middleware/auth");

module.exports = app => {

    app.get('/api/zipcode/:zipcode', auth.decode, zipcodeController.getZipcode);
    // app.get('/api/zipcode/:zipcode', zipcodeController.getZipcode);
    app.put('/api/zipcode/update', auth.decode, zipcodeController.updateZipcode);

};