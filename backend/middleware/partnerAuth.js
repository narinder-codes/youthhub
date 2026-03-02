const jwt_decode = require('jwt-decode');
const moment = require('moment');
const jwt = require('jsonwebtoken');
const config = require('../config/config.json');
const env = require('../config/env');
let keycloakConfig = config[env].keycloak;

const secret = `-----BEGIN CERTIFICATE-----
${keycloakConfig.partner_secret}
-----END CERTIFICATE-----`

function ensureAuthenticated(req, res, next) {
  if (!req.headers.authorization) {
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
  // console.log('bearerToken', bearerToken);
  // let token = bearerToken.split(" ")[1];
  console.log('token', token);

  try {
    auth = jwt_decode(token);
    const verify = jwt.verify(token, secret);
    console.log(verify);
    if (auth && auth.preferred_username) {    
      next();
    } else {
      return res.send("Sorry!, your access token is invalid");
    }
  }
  catch (err) {
    return res.status(401).send({ message: err.message });
  }
}

module.exports = { ensureAuthenticated };