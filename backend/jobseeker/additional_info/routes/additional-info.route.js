const additionalnfoController = require("../controller/additional-info.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //postgreDB APIs
    app.post('/api/additional-info', auth.decode, additionalnfoController.additionalInfo);
    app.get('/api/get-additional-info', auth.decode, additionalnfoController.getAdditionalInfo);
    app.put('/api/update-additional-info', auth.decode, additionalnfoController.updateAdditionalInfo);
};