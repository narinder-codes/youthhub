let config = require('../../config/config.json');
const env = require('../../config/env');
const apm = require('../../middleware/apm');
let chatbotConfig = config[env].chatbot;

function chatbot() {

    //chatbot configuration
    this.chatbotDetails = async (req, res) => {
        try {
            let data = {
                url : chatbotConfig.url,
                secretKey : chatbotConfig.secretKey,
                event_token : chatbotConfig.eventToken
            }
            res.send({ "statusCode": 200, "data": data });
        } catch (err) {
            res.send({ "statusCode": 500, "err": err });
            //apm.captureError(err);
        }
    }
}

module.exports = new chatbot();
