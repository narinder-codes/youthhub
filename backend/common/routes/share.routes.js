const shareController = require("../controller/share.controller");
const auth = require("../../middleware/auth");

module.exports = app => {

    app.post('/api/share/enableDisableShare', auth.decode, shareController.enableDisableShare);
   

};