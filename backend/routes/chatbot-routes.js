const sendChatbotDetails = require('../chatbot/routes/chatbot.route');


module.exports = app => {
    sendChatbotDetails(app)
    return app
}