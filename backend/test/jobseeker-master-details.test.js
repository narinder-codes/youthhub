const masterDetailsdbController = require('../db_models/jobseeker/master-details.model');
const controller = require('../jobseeker/master-details/controller/master-details.controller');
const apm = require('../middleware/apm');
const masterRoutes = require("../jobseeker/master-details/routes/master-details.route");


let mockApp;
  beforeEach(() => {
    mockApp = {
      post: jest.fn(),
      put: jest.fn(),
      get: jest.fn(),
    };
    masterRoutes(mockApp);
  });

describe('getMasterDetails', () => {
  it('should get master details successfully', async () => {
    const req = '123';
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    masterDetailsdbController.getMasterDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.getMasterDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = '123';
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    masterDetailsdbController.getMasterDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getMasterDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('getMasterDetails1', () => {
  it('should get master details successfully', async () => {
    const req = { params: { data:'jobseeker' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    masterDetailsdbController.getMasterDetails1 = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.getMasterDetails1(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });

  it('should handle internal server error', async () => {
    const req = { params: { data: 'jobseeker' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    masterDetailsdbController.getMasterDetails1 = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getMasterDetails1(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});