const appVersionController = require("../controller/app-version.controller");
const auth = require("../../middleware/auth");

module.exports = app => {
        
        //update app version
        app.post('/api/upadteAppVersion', auth.decode, appVersionController.updateAppVersion);

        //load app version
        app.post('/api/loadAppVersion', auth.decode, appVersionController.loadAppVersion);

        //get app version
        app.get('/api/getAppVersion', appVersionController.getAppVersion);
   
};