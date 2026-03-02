const appVersionDetails = require('../app-version/routes/app-version.routes');


module.exports = app => {
    appVersionDetails(app)
    return app
}