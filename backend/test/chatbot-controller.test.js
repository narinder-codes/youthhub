let config = require('../config/config.json');
const env = require('../config/env');
const apm = require('../middleware/apm');
let chatbotConfig = config[env].chatbot;
const chatbotDetails= require('../chatbot/controller/chatbot.controller');

test('Test chatbotDetails function - Success case', async () => {
  const mockReq = {}; // Mock the request object
  const mockRes = {
    send: jest.fn() // Mock the send method of the response object
  };
  await chatbotDetails.chatbotDetails(mockReq, mockRes);
  const expectedData = {
    "statusCode": 200,
    "data": {
      url: chatbotConfig.url,
      secretKey: chatbotConfig.secretKey,
      event_token: chatbotConfig.eventToken
    }
  };
  expect(mockRes.send).toHaveBeenCalledWith(expectedData);
});

