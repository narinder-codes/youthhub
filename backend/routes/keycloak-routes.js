const keycloak = require('../keycloak/routes/keycloak.route');

module.exports = app => {
    keycloak(app)
    return app
}