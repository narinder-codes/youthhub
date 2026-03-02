const request = require('request');
const Joi = require('joi');
const apm = require('../middleware/apm'); // Import any required modules
const user = require('../web-page/landing-web-page/controller/landing-web-page.controller');
const landingWebPageDBModel = require('../db_models/web-page/landing-web-page.model')

describe('getPartner', () => {
  it('should getPartner details successfully', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    landingWebPageDBModel.getPartnerDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await user.getPartner(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    landingWebPageDBModel.getPartnerDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await user.getPartner(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getFeedback', () => {
  it('should getFeedback details successfully', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    landingWebPageDBModel.getFeedbackDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await user.getFeedback(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { body: { /* request body */ } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    landingWebPageDBModel.getFeedbackDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await user.getFeedback(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});