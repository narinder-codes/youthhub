const { Client, Pool } = require('pg');
const fs = require("fs");
let path = require("path");
let config = require('../config/config.json');
const env = require('../config/env');
const apm = require('../middleware/apm');
let client;
let flyvheelClient;

module.exports.connectDB = async () => {
  try {
   
    client = new Client({
      host: config[env].POSTGRE_DB.local_host,
      port: config[env].POSTGRE_DB.port,
      user: config[env].POSTGRE_DB.user,
      password: config[env].POSTGRE_DB.password,
      database: config[env].POSTGRE_DB.database,
      // ssl: config[env].POSTGRE_DB.ssl
      ssl:{rejectUnauthorized:false}
       
    });
    await client.connect();
    console.log('connected');
    client.on('error', (err, data) => {
      console.error('Unexpected Error:', err);
      //apm.captureError(err);
      
    });
    
  }
  catch (err) {
    console.log("err-----------------", err);
    //apm.captureError(err);
    
  }
};

module.exports.getClient = () => {
  return client;
}


