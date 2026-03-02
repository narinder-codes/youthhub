const partnerAPIs = require('../partner/routes/partner.routes');


module.exports = app => {
    partnerAPIs(app)
    return app
}