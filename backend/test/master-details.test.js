const learnerController = require('../learner/master-details/controller/master-details.controller');
const model = require('../db_models/learner/master-details.model');
const apm = require('../middleware/apm');
const masterDetailsRoutes = require("../learner/master-details/routes/master-details.route");
const Joi = require('joi');

let mockApp;
  beforeEach(() => {
    mockApp = {
      get: jest.fn(),
      post: jest.fn(),
    };
    masterDetailsRoutes(mockApp);
  });

  describe('getMasterDetails', () => {
    it('should get app version details successfully', async () => {
      const req = { body: { /* request body */ } };
      const res = {
        status: jest.fn(),
        send: jest.fn(),
      };
  
      model.getMasterDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });
  
      await learnerController.getMasterDetails(req, res);
  
      expect(res.status).toHaveBeenCalledWith(200);
      expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
    });
  
    it('should handle internal server error', async () => {
      const req = { body: { /* request body */ } };
      const res = {
        status: jest.fn(),
        send: jest.fn(),
      };
  
      model.getMasterDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
      apm.captureError = jest.fn(); // Mock the apm.captureError method
  
      await learnerController.getMasterDetails(req, res);
  
      expect(res.status).toHaveBeenCalledWith(500);
      expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
      expect(apm.captureError).toHaveBeenCalled();
    });
  });