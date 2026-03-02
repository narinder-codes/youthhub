const Joi = require('joi');
const validation = require('../jobseeker/jobseeker-profile/validations/jobseeker-profile.validation');
const profileDbController = require('../db_models/jobseeker/jobseeker-profile.model');
const apm = require('../middleware/apm');
const keycloakClient = require('../keycloak/client/keycloak.client');
const profileRoutes = require('../jobseeker/jobseeker-profile/routes/jobseeker-profile.route');
const controller = require('../jobseeker/jobseeker-profile/controller/jobseeker-profile.controller');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  profileRoutes(mockApp);
});

describe('jobseekerProfileValidation', () => {
  it('should validate job seeker profile details', async () => {
    const user = {
      user_id: '123456',
      full_name: 'John Doe',
      gender: 'Male',
      education_level: 'Bachelor',
      total_work_experiance: '5 years',
    };

    const result = await validation.jobseekerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateJobseekerProfileValidation', () => {
  it('should validate updated job seeker profile details', async () => {
    const user = {
      user_id: '123456',
      full_name: 'John Doe',
      gender: 'Male',
      education_level: 'Bachelor',
      total_work_experiance: '5 years',
      primary_phone_number: '1234567890',
    };

    const result = await validation.updateJobseekerProfileValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('jobseekerProfileUIDValidation', () => {
  it('should validate job seeker profile UID and feedback', async () => {
    const user = {
      user_id: '123456',
      uid_feedback: 5
    };

    const result = await validation.jobseekerProfileUIDValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('jobseekerEmailVerifiedValidation', () => {
  it('should validate job seeker email verification', async () => {
    const user = {
      user_id: '123456'
    };

    const result = await validation.jobseekerEmailVerifiedValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('deleteAccountValidation', () => {
  it('should validate account deletion with closing comments', async () => {
    const user = {
      user_id: '123456',
      closing_comments: 'I no longer need this account.'
    };

    const result = await validation.deleteAccountValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should validate account deletion without closing comments', async () => {
    const user = {
      user_id: '123456'
    };

    const result = await validation.deleteAccountValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id getProfilePercentageValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.getProfilePercentageValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getJobseekerProfileValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      username: '123456',
    };

    return expect(validation.getJobseekerProfileValidation(user)).resolves.toEqual();
  });
});

//for controllers

describe('jobseekerProfile', () => {
  it('should validate input details and return 400 for invalid input', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid input' }] } });

    await controller.jobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
  });

  it('should handle internal server error during profile details retrieval', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.jobseekerProfileDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });

  it('should handle internal server error during profile percentage calculation', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.jobseekerProfileDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });
    profileDbController.profilePercentage = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });

  it('should handle internal server error during profile percentage calculation', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.jobseekerProfileDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });
    profileDbController.profilePercentage = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.jobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });
});

describe('getJobseekerProfile', () => {
  it('should validate input details and return 400 for invalid input', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getJobseekerProfileValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid input' }] } });

    await controller.getJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
  });

  it('should handle internal server error during profile details retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getJobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.getJobseekerProfileDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });

  it('should handle successful profile details retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getJobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.getJobseekerProfileDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.getJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });
});

describe('updateJobseekerProfile', () => {
  it('should validate input details and return 400 for invalid input', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateJobseekerProfileValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid input' }] } });

    await controller.updateJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
  });

  it('should handle internal server error during profile details update', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateJobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.updateJobseekerProfileDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateJobseekerProfile(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });

  it('should handle successful profile details update', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateJobseekerProfileValidation = jest.fn().mockResolvedValue({}); // Simulate valid input
    profileDbController.updateJobseekerProfileDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });
    profileDbController.profilePercentage = jest.fn(); // Mock the profilePercentage method

    await controller.updateJobseekerProfile(req, res);

    expect(profileDbController.profilePercentage).toHaveBeenCalledWith('123', 'jobseeker');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });
});

describe('profilePercentage', () => {
  it('should validate input and return 400 for invalid user_id', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getProfilePercentageValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid user id' }] } });

    await controller.profilePercentage(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user id' });
  });

  it('should handle internal server error during profile percentage retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getProfilePercentageValidation = jest.fn().mockResolvedValue({}); // Simulate valid user_id
    profileDbController.getProfilePercentage = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });

    await controller.profilePercentage(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
  });

  it('should handle successful profile percentage retrieval', async () => {
    const req = { body: { user_id:'123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getProfilePercentageValidation = jest.fn().mockResolvedValue({}); // Simulate valid user_id
    profileDbController.getProfilePercentage = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.profilePercentage(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });
});

describe('jobseekerProfileUID', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileUIDValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await controller.jobseekerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details' });
  });

  it('should handle internal server error during jobseeker profile UID details retrieval', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileUIDValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    profileDbController.jobseekerProfileUIDDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobseekerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });

  it('should handle successful jobseeker profile UID details retrieval', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerProfileUIDValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    profileDbController.jobseekerProfileUIDDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.jobseekerProfileUID(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });
});

describe('jobseekerEmailVerified', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body:'123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerEmailVerifiedValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await controller.jobseekerEmailVerified(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details' });
  });

  it('should handle internal server error during jobseeker email verified details retrieval', async () => {
    const req = { body: '123', query: 'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerEmailVerifiedValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    profileDbController.jobseekerEmailVerifiedDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobseekerEmailVerified(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });

  it('should handle successful jobseeker email verified details retrieval', async () => {
    const req = { body: '123', query:'jobseeker' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerEmailVerifiedValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    profileDbController.jobseekerEmailVerifiedDetails = jest.fn().mockResolvedValue({ statusCode: 200, /* response data */ });

    await controller.jobseekerEmailVerified(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, /* response data */ });
  });
});

describe('deleteAccount', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body:'123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.deleteAccountValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await controller.deleteAccount(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details' });
  });

  it('should handle successful account deletion and user deletion from keycloak', async () => {
    const req = { body: { userId: 'user123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.deleteAccountValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    profileDbController.deleteAccountDetails = jest.fn().mockResolvedValue({ statusCode: 200 });
    keycloakClient.deleteKCUser = jest.fn().mockResolvedValue(/* mock response data */);

    await controller.deleteAccount(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalled();
    expect(keycloakClient.deleteKCUser).toHaveBeenCalledWith('user123');
  });

  it('should handle internal server error during account deletion', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.deleteAccountValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    profileDbController.deleteAccountDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.deleteAccount(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});