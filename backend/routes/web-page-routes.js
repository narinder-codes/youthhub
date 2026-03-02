const landingWebPage = require('../web-page/landing-web-page/routes/landing-web-page.route');

module.exports = app => {
    landingWebPage(app)
    return app
}