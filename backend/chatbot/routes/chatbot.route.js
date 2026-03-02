const chatbotController = require("../controller/chatbot.controller");

module.exports = app => {
    app.get('/api/chatbot', chatbotController.chatbotDetails);
};