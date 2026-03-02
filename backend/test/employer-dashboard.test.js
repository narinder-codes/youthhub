const Joi = require('joi');
const validation = require('../employer/employer-dashboard/validations/employer-dashboard.validation');
const dashboardDbController = require('../db_models/employer/employer-dashboard.model');
const controller = require('../employer/employer-dashboard/controller/employer-dashboard.controller');
const routes = require('../employer/employer-dashboard/routes/employer-dashboard.route');
const apm = require('../middleware/apm');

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


describe('Validation for user_id getEmployerDashboardValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEmployerDashboardValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerProfileValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getJobseekerProfileValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerEducationValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getJobseekerEducationValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerExperienceValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getJobseekerExperienceValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerSkillsValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getJobseekerSkillsValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerAdditionalInfoValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getJobseekerAdditionalInfoValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerResumeValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getJobseekerResumeValidation(user)).resolves.toEqual();
  });
});

describe('getEmployerDashboardApplicantsValidation', () => {
  it('should validate employer dashboard applicants request', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
    };

    const result = await validation.getEmployerDashboardApplicantsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('employerDashboardJobStatusValidation', () => {
  it('should validate employer dashboard job status', async () => {
    const user = {
      job_source: 'Internal',
      user_name: 'John Doe',
      email_id: 'john.doe@example.com',
      mobile_no: '123-456-7890',
      date_of_birth: '1990-01-01',
      job_number: '7890',
      employer_id: '123456',
      current_application_status: 'In Review',
    };

    const result = await validation.employerDashboardJobStatusValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('getEmployerDashboardJobStatus', () => {
  it('should validate employer dashboard job status request', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
      jobseeker_id: '9876',
    };

    const result = await validation.getEmployerDashboardJobStatus(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controller
describe('getEmployerDashboardCount', () => {
  it('should handle valid input', async () => {
    const req = { body: { user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardCountDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardCount(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid user_id' }] }}; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardCount(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user_id' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during dashboard count details retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardCountDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardCount(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardApplicants', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123'},
      params: { job_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardApplicantsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardApplicantsDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardApplicants(req, res);

    expect(validation.getEmployerDashboardApplicantsValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123'},
      params: { job_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardApplicantsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardApplicants(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during dashboard applicants details retrieval', async () => {
    const req = {
      body: { user_id:'123'},
      params: { job_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardApplicantsValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardApplicantsDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardApplicants(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardOpenPosition', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardOpenPositionDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardOpenPosition(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardOpenPosition(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during open position details retrieval', async () => {
    const req = {
      body: { user_id: '123' }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardOpenPositionDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardOpenPosition(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardApplications', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id:'123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardApplicationsDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardApplications(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id:'123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardApplications(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during applications details retrieval', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardApplicationsDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardApplications(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardTotalViews', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardTotalViewsDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardTotalViews(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardTotalViews(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during total views details retrieval', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardTotalViewsDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardTotalViews(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardTotalHires', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123'},
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardTotalHiresDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardTotalHires(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardTotalHires(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during total hires details retrieval', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardTotalHiresDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardTotalHires(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardJobseekerViewedDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123'},
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardJobseekerViewedDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobseekerViewedDetails(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobseekerViewedDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker viewed details retrieval', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardJobseekerViewedDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobseekerViewedDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardJobseekerHiredDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardJobseekerHiredDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobseekerHiredDetails(req, res);

    expect(validation.getEmployerDashboardValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobseekerHiredDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker hired details retrieval', async () => {
    const req = {
      body: { user_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardJobseekerHiredDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobseekerHiredDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerProfile', () => {
  it('should handle valid input', async () => {
    const req = {
      params: { jobseeker_id: '1234' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerProfileValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getJobseekerProfileDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerProfile(req, res);

    expect(validation.getJobseekerProfileValidation).toHaveBeenCalledWith(req.params.jobseeker_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      params: { jobseeker_id: '1234' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getJobseekerProfileValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker profile details retrieval', async () => {
    const req = {
      params: { jobseeker_id: '1234' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getJobseekerProfileValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getJobseekerProfileDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerEducationDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      params: { jobseeker_id: '1234' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerEducationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getJobseekerEducationDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerEducationDetails(req, res);

    expect(validation.getJobseekerEducationValidation).toHaveBeenCalledWith(req.params.jobseeker_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      params: { jobseeker_id: '1234' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getJobseekerEducationValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerEducationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker education details retrieval', async () => {
    const req = {
      params: { jobseeker_id: '1234' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getJobseekerEducationValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getJobseekerEducationDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerEducationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerExperienceDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      params: { jobseeker_id: '123'},
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerExperienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getJobseekerExperienceDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerExperienceDetails(req, res);

    expect(validation.getJobseekerExperienceValidation).toHaveBeenCalledWith(req.params.jobseeker_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getJobseekerExperienceValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerExperienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker experience details retrieval', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getJobseekerExperienceValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getJobseekerExperienceDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerExperienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerSkillDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerSkillsValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getJobseekerSkills = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerSkillDetails(req, res);

    expect(validation.getJobseekerSkillsValidation).toHaveBeenCalledWith(req.params.jobseeker_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getJobseekerSkillsValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerSkillDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker skill details retrieval', async () => {
    const req = {
      params: { jobseeker_id:'123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getJobseekerSkillsValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getJobseekerSkills = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerSkillDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerAdditionalInfoDetails', () => {
  it('should handle valid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerAdditionalInfoValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getJobseekerAdditionalInfo = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerAdditionalInfoDetails(req, res);

    expect(validation.getJobseekerAdditionalInfoValidation).toHaveBeenCalledWith(req.params.jobseeker_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getJobseekerAdditionalInfoValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerAdditionalInfoDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker additional info retrieval', async () => {
    const req = {
      params: { jobseeker_id: '123' }
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getJobseekerAdditionalInfoValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getJobseekerAdditionalInfo = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerAdditionalInfoDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerResume', () => {
  it('should handle valid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getJobseekerResumeDetails = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerResume(req, res);

    expect(validation.getJobseekerResumeValidation).toHaveBeenCalledWith(req.params.jobseeker_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getJobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerResume(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during jobseeker resume retrieval', async () => {
    const req = {
      params: { jobseeker_id: '123' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getJobseekerResumeValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getJobseekerResumeDetails = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerResume(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateEmployerDashboardJobStatus', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id:'123' },
      query: { role:'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.employerDashboardJobStatusValidation = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.employerDashboardJobStatus = jest.fn().mockResolvedValue(mockResponse);
    // profileDbController.employerProfilePercentage = jest.fn().mockResolvedValue(/* mock profile percentage response */);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerDashboardJobStatus(req, res);

    expect(validation.employerDashboardJobStatusValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
    // expect(profileDbController.employerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id:'123' },
      query: { role: 'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.employerDashboardJobStatusValidation = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerDashboardJobStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during employer dashboard job status update', async () => {
    const req = {
      body: { user_id:'123' },
      query: { role: 'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.employerDashboardJobStatusValidation = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.employerDashboardJobStatus = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEmployerDashboardJobStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEmployerDashboardJobStatus', () => {
  it('should handle valid input', async () => {
    const req = {
      query: { jobseeker_id: 'mockJobseekerId', job_id: 'mockJobId' },
      body: { jobseeker_id: 'mockJobseekerId', job_id: 'mockJobId',user_id: 'mockUserId' },
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authentication data if needed
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEmployerDashboardJobStatus = jest.fn().mockResolvedValue(mockValidationResult);
    dashboardDbController.getEmployerDashboardJobStatus = jest.fn().mockResolvedValue(mockResponse);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobStatus(req, res);

    expect(validation.getEmployerDashboardJobStatus).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockResponse);
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for successful processing
  });

  it('should handle invalid input', async () => {
    const req = {
      query: { jobseeker_id: 'mockInvalidJobseekerId', job_id: 'mockInvalidJobId' },
      body: { user_id: 'mockInvalidUserId' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationError = { error: { details: [{ message: 'Invalid input' }] } }; // Mock the validation error for invalid input

    validation.getEmployerDashboardJobStatus = jest.fn().mockResolvedValue(mockValidationError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
    expect(apm.captureError).not.toHaveBeenCalled(); // Ensure apm.captureError is not called for validation errors
  });

  it('should handle errors during employer dashboard job status retrieval', async () => {
    const req = {
      query: { jobseeker_id: 'mockJobseekerId', job_id: 'mockJobId' },
      body: { user_id: 'mockUserId' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockError = { statusCode: 500, /* mock error data */ };

    validation.getEmployerDashboardJobStatus = jest.fn().mockResolvedValue({ error: null });
    dashboardDbController.getEmployerDashboardJobStatus = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEmployerDashboardJobStatus(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalled();
  });
});