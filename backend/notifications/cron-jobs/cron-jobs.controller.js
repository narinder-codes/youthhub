const notificationsController = require('../controller/notifications.controller');
let config = require('../../config/config.json');
const env = require('../../config/env');
let emailConfig = config[env].email;
let contentConfig = config[env].content;
const cron = require('node-cron');


function PartnerCronJobs() {
    this.partnerNotify = () =>{
    // console.log("Function called");
    cron.schedule('0 11 * * *', () => {
        console.log("*************cron scheduler started **********")
        notificationsController.sendEmailNotifications();
        console.log("*************cron scheduler ended **********")
    },
        {
            scheduled: true,
            timezone: 'Asia/Kolkata', // Set your desired timezone
        });

}
}
module.exports = new PartnerCronJobs();