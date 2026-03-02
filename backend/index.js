const express = require('express'); 
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const session = require('express-session');
const app = express();
const port = 3000;
const apm = require('./middleware/apm');
const dbConnect = require('./db_models/db');
const cron = require('node-cron');
const ParnterCronJobs = require('./notifications/cron-jobs/cron-jobs.controller')
const ParnterController = require('./partner/controller/partner.controller.js')

app.use(helmet({
  cookie: {
    secure: true,  
  }
}));

app.use(helmet.contentSecurityPolicy());
app.use(helmet.hsts());
app.use(helmet.noSniff());
app.use(helmet.frameguard());

app.use(cors({
  credentials: true,
  Access_Control_Allow_Origin: "*",
  origin: "*",
  method: ['GET', 'POST', 'PATCH', 'DELETE', 'PUT', 'OPTIONS'],
  allowedHeaders: "*",
  preflightContinue: true
}));


 
app.use(bodyParser.urlencoded({ extended: false, limit: "10mb" }));
app.use(bodyParser.json({ limit: '10mb' }));


 
app.use(session({
  secret: 'my-secret-key',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: true },
}));

app.use(function (req, res, next) {
  res.setHeader('X-XSS-Protection', '1; mode=block');
  const originalSend = res.send;
  res.send = function (body) {
     
    // if ([404, 504, 503].includes(res.statusCode)) { 
    //   apm.captureError(new Error(body));
    // }
    
    res.send = originalSend;
    res.send(body);
  };
  next();
});

dbConnect.connectDB();


require("./routes/jobseeker-routes.js")(app);
require("./routes/employer-routes.js")(app);
require("./routes/keycloak-routes.js")(app);
require("./routes/email-routes.js")(app);
require("./routes/web-page-routes.js")(app);
require("./routes/partner-routes.js")(app);
require("./routes/chatbot-routes.js")(app);
require("./routes/notification-routes.js")(app);
require("./routes/app-version-routes.js")(app);
require("./routes/learner-routes.js")(app);
require("./routes/admin-routes.js")(app);
require("./routes/common-routes.js")(app);
require("./routes/pathways-admin-routes.js")(app);
require("./routes/pathways-routes.js")(app);

// app.use('/', express.static(__dirname + '/youth-hub'));

// app.get('/api/*', (req, res) => {
//       res.sendFile(path.join(__dirname, `youth-hub/index.html`));  
//   });
require("./routes/volunteer-routes.js")(app);


// cron scheduler running for YOMA Courses for Every Sunday Morning 10 Am
cron.schedule('0 10 * * 0', () => {
  console.log("*************cron scheduler started **********")
  ParnterController.yomaWebhook();
  console.log("*************cron scheduler ended **********")
}, {
  scheduled: true,
  timezone: "Asia/Kolkata"
});

app.listen(port, () => console.log(`Hello world app listening on port ${port}!`));
// ParnterCronJobs.partnerNotify();
module.exports = app;