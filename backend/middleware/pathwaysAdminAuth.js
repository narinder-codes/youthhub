const jwt_decode = require('jwt-decode');
const jwt = require('jsonwebtoken');
const config = require('../config/config.json');
const env = require('../config/env');
let keycloakConfig = config[env].keycloak;

const secret = `-----BEGIN CERTIFICATE-----
${keycloakConfig.pathways_admin_secret}
-----END CERTIFICATE-----`

function decode(req, res, next) {
    console.log('req.headers', req.headers);
    if (!req.headers.authorization) {
        console.log('req.headers.authorization 1');
        return res.status(401).send({ message: 'Please make sure your request has an Authorization header' });
      }
      let Fulltoken = req.header("Authorization");
      let token;
     if(Fulltoken.startsWith('Bearer ')) {
       token = Fulltoken.split(' ')[1];
     } else {
       token = Fulltoken;
     }
     let auth = null;
     console.log("Token is " + token);
    try {
        auth = jwt_decode(token);
        const verify = jwt.verify(token, secret, {algorithms: ["RS256"]});
       // console.log('auth ', auth);
        //console.log('verify ', verify);
        //console.log('token', token);
        if (auth && auth.preferred_username) {
             req.body['user_id'] = auth.preferred_username;
            //req.body['email'] = auth.email;
            next();
        } else {
            return res.send("Sorry!, your access token is invalid");
        }
    } catch (err) {
        console.log('3333333333333', err.message);
        return res.status(401).send({ statusCode: 401, message: err.message, data:{}});
    }
}

module.exports = { decode };