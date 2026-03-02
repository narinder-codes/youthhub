const Joi = require('joi');
const validation = require('../employer/employer-about-company/validations/employer-about-company.validation');
const employerAboutCompanyDbController = require('../db_models/employer/employer-about-company.model');
const controller = require('../employer/employer-about-company/controller/employer-about-company.controller');
const routes = require('../employer/employer-about-company/routes/employer-about-company.route');
const profileDbController = require('../db_models/employer/employer-profile.model');
const apm = require('../middleware/apm');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
  };
  routes(mockApp);
});

// for validation

describe('employerAboutCompanyValidation', () => {
  it('should validate employer company information', async () => {
    const user = {
      user_id: '123456',
      employer_domain_name: 'example.com',
      employer_no_of_employees: '100',
      employer_company_category: 'Technology',
      employer_yearly_turn_over: '10M+',
      employer_company_website: 'https://example.com',
      employer_company_facebook_link: 'https://facebook.com/example',
      employer_company_lnkedin_link: 'https://linkedin.com/company/example',
      employer_company_twitter_link: 'https://twitter.com/example',
    };

    const result = await validation.employerAboutCompanyValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEmployerAboutCompanyValidation(user)).resolves.toEqual();
  });
});

describe('updateEmployerAboutCompanyValidation', () => {
  it('should validate updated employer company information', async () => {
    const user = {
      user_id: '123456',
      employer_domain_name: 'example.com',
      employer_no_of_employees: '100',
      employer_company_category: 'Technology',
      employer_yearly_turn_over: '10M+',
      employer_company_website: 'https://example.com',
      employer_company_facebook_link: 'https://facebook.com/example',
      employer_company_lnkedin_link: 'https://linkedin.com/company/example',
      employer_company_twitter_link: 'https://twitter.com/example',
    };

    const result = await validation.updateEmployerAboutCompanyValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

//for controllers

describe('getEmployerAboutCompany', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: 'mockUserId' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockGetEmployerAboutCompanyResponse = { statusCode: 200, /* mock response data for employerAboutCompanyDbController.getEmployerAboutCompany */ };

    validation.getEmployerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerAboutCompanyDbController.getEmployerAboutCompany = jest.fn().mockResolvedValue(mockGetEmployerAboutCompanyResponse);

    await controller.getEmployerAboutCompany(req, res);

    expect(validation.getEmployerAboutCompanyValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(employerAboutCompanyDbController.getEmployerAboutCompany).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockGetEmployerAboutCompanyResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: 'mockInvalidUserId' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'mockErrorDetail' }] } }; // Mock the validation result for invalid input

    validation.getEmployerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.getEmployerAboutCompany(req, res);

    expect(validation.getEmployerAboutCompanyValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "mockErrorDetail" });
  });

  it('should handle errors during employer about company retrieval', async () => {
    const req = {
      body: { user_id: 'mockUserId' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockError = new Error('mockError');
    mockError.statusCode = 500; // Set mock error status code
    employerAboutCompanyDbController.getEmployerAboutCompany = jest.fn().mockRejectedValue(mockError);

    validation.getEmployerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.getEmployerAboutCompany(req, res);

    expect(validation.getEmployerAboutCompanyValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(employerAboutCompanyDbController.getEmployerAboutCompany).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalledWith(mockError);
  });
});

describe('updateEmployerAboutCompany', () => {
  it('should handle valid input', async () => {
    // Mock request and response objects
    const req = {
      body: { user_id: '123' },
      auth: { preferred_username: 'mockedPhoneNumber' } // Mock the auth object
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    // Mock validation result for valid input
    const mockValidationResult = { error: null };
    validation.updateEmployerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    // Mock response data for employerAboutCompanyDbController.updateEmployerAboutCompany
    const mockUpdateEmployerAboutCompanyResponse = { statusCode: 200, /* mock response data */ };
    employerAboutCompanyDbController.updateEmployerAboutCompany = jest.fn().mockResolvedValue(mockUpdateEmployerAboutCompanyResponse);

    // Call the function and assert the expected behavior
    await controller.updateEmployerAboutCompany(req, res);

    expect(validation.updateEmployerAboutCompanyValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutCompanyDbController.updateEmployerAboutCompany).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockUpdateEmployerAboutCompanyResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: '123' },
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'mockErrorDetail' }] } }; // Mock the validation result for invalid input

    validation.updateEmployerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.updateEmployerAboutCompany(req, res);

    expect(validation.updateEmployerAboutCompanyValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "mockErrorDetail" });
  });

  it('should handle errors during employer about job retrieval', async () => {
    const req = {
      body: { user_id: '123' },
      auth: { preferred_username: 'mockPhoneNumber' }, // Mock the authenticated user's phone number
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockError = new Error('mockError');
    mockError.statusCode = 500; // Set mock error status code
    employerAboutCompanyDbController.updateEmployerAboutCompany = jest.fn().mockRejectedValue(mockError);

    validation.updateEmployerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.updateEmployerAboutCompany(req, res);

    expect(validation.updateEmployerAboutCompanyValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutCompanyDbController.updateEmployerAboutCompany).toHaveBeenCalledWith({ ...req.body, job_id: req.query.job_id });
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalledWith(mockError); // Ensure apm.captureError is called for error during employer about job retrieval
  });

});

describe('employerAboutCompany', () => {
  it('should handle valid input', async () => {
    const req = {
      body: { user_id: 'mockUserId' },
      query: { role: 'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockEmployerAboutCompanyResponse = { statusCode: 200, /* mock response data for employerAboutCompanyDbController.employerAboutCompany */ };
    const mockProfilePercentageResponse = { /* mock response data for profileDbController.employerProfilePercentage */ };

    validation.employerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);
    employerAboutCompanyDbController.employerAboutCompany = jest.fn().mockResolvedValue(mockEmployerAboutCompanyResponse);
    profileDbController.employerProfilePercentage = jest.fn().mockResolvedValue(mockProfilePercentageResponse);

    await controller.employerAboutCompany(req, res);

    expect(validation.employerAboutCompanyValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutCompanyDbController.employerAboutCompany).toHaveBeenCalledWith(req.body);
    expect(profileDbController.employerProfilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith(mockEmployerAboutCompanyResponse);
  });

  it('should handle invalid input', async () => {
    const req = {
      body: { user_id: 'mockUserId' },
      query: { role: 'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'mockErrorDetail' }] } }; // Mock the validation result for invalid input

    validation.employerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.employerAboutCompany(req, res);

    expect(validation.employerAboutCompanyValidation).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 400, "message": "mockErrorDetail" });

  });

  it('should handle errors during employer about company retrieval', async () => {
    const req = {
      body: { user_id: 'mockUserId' },
      query: { role: 'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockError = new Error('mockError');
    mockError.statusCode = 500; // Set mock error status code
    employerAboutCompanyDbController.employerAboutCompany = jest.fn().mockRejectedValue(mockError);

    validation.employerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.employerAboutCompany(req, res);

    expect(validation.employerAboutCompanyValidation).toHaveBeenCalledWith(req.body);
    expect(employerAboutCompanyDbController.employerAboutCompany).toHaveBeenCalledWith(req.body);
    expect(profileDbController.employerProfilePercentage).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
  });

  it('should handle errors during employer profile percentage retrieval', async () => {
    const req = {
      body: { user_id: 'mockUserId' },
      query: { role: 'employer' },
    };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result for valid input
    const mockEmployerAboutCompanyResponse = { statusCode: 200, /* mock response data for employerAboutCompanyDbController.employerAboutCompany */ };
    const mockError = new Error('mockError');
    mockError.statusCode = 500; // Set mock error status code
    employerAboutCompanyDbController.getEmployerAboutCompany = jest.fn().mockRejectedValue(mockError);

    validation.employerAboutCompanyValidation = jest.fn().mockResolvedValue(mockValidationResult);

    await controller.employerAboutCompany(req, res);

    expect(validation.employerAboutCompanyValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(employerAboutCompanyDbController.employerAboutCompany).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
  });

});