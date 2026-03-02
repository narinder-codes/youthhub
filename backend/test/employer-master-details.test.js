const employerMasterDetailsdbController = require('../db_models/employer/employer-master-details.model');
const apm = require('../middleware/apm');
const routes = require('../employer/employer-master-details/routes/employer-master-details.route');
const controller = require('../employer/employer-master-details/controller/employer-master-details.controller');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  routes(mockApp);
});


describe('getEmployerMasterDetails', () => {
  it('should handle successful retrieval of master details', async () => {
    const req = { params: { data: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockResponse = { statusCode: 200, /* mock response data */ };

    employerMasterDetailsdbController.getEmployerMasterDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerMasterDetails(req, res);

    expect(employerMasterDetailsdbController.getEmployerMasterDetails).toHaveBeenCalledWith(req.params.data);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle errors during master details retrieval', async () => {
    const req = { params: { data: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    employerMasterDetailsdbController.getEmployerMasterDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerMasterDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});