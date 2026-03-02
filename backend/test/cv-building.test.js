const Joi = require('joi');
const validation = require('../jobseeker/cv-building/validations/cv-building.validation');
const cvRoutes = require('../jobseeker/cv-building/routes/cv-building.route');
const cvbuildingModel = require('../db_models/jobseeker/cv-building.model');
const profileDBModel = require('../db_models/jobseeker/jobseeker-profile.model');
const controller = require('../jobseeker/cv-building/controller/cv-building.controller');
const apm = require('../middleware/apm');

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  cvRoutes(mockApp);
});

describe('educationValidation', () => {
  it('should validate user education information', async () => {
    const user = {
      user_id: '123456',
      education: [
        {
          school: 'ABC University',
          field_of_study: 'Computer Science',
          city: 'XYZ City',
          year_of_passing: '2020',
          start_date: '2016-08-01',
          end_date: '2020-05-30',
          percentage_range: '85-90%',
        },
      ],
    };

    const result = await validation.educationValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateEducationValidation', () => {
  it('should validate updated user education information', async () => {
    const user = {
      user_id: '123456',
      education: [
        {
          school: 'ABC University',
          field_of_study: 'Computer Science',
          city: 'XYZ City',
          year_of_passing: '2020',
          start_date: '2016-08-01',
          end_date: '2020-05-30',
          percentage_range: '85-90%',
        },
      ],
    };

    const result = await validation.updateEducationValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('experienceValidation', () => {
  it('should validate user experience information', async () => {
    const user = {
      user_id: '123456',
      experiences: [
        {
          job_title: 'Software Engineer',
          company_name: 'ABC Inc',
          start_date: new Date('2018-01-01'),
          end_date: new Date('2020-12-31'),
          responsibilities: 'Developing and maintaining software applications.',
        },
      ],
    };

    const result = await validation.experienceValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateExperienceValidation', () => {
  it('should validate updated user experience information', async () => {
    const user = {
      user_id: '123456',
      experiences: [
        {
          job_title: 'Senior Software Engineer',
          company_name: 'XYZ Corp',
          start_date: '2020-01-01',
          end_date: '2022-12-31',
          responsibilities: 'Leading a team of developers and architecting software solutions.',
        },
      ],
    };

    const result = await validation.updateExperienceValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('sendEmailValidation', () => {
  it('should validate user email information', async () => {
    const user = {
      user_id: '123456',
      email: 'test@example.com',
    };

    const result = await validation.sendEmailValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('jobseekerResumeValidation', () => {
  it('should validate job seeker resume information', async () => {
    const user = {
      user_id: '123456',
      career_objective: 'Seeking a challenging position in software development',
      resume_url: 'https://example.com/resume.pdf',
      create_update_job_seeker_resume: 'yes',
      dont_show_my_profile_to_current_employer: 'no',
      receive_email_updates: 'yes',
      profile_visible_to_others: 'yes',
      profile_photo_url: 'https://example.com/profile.jpg',
      yuwaah_resume_url: 'https://example.com/yuwaah_resume.pdf',
    };

    const result = await validation.jobseekerResumeValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateJobseekerResumeValidation', () => {
  it('should validate updated job seeker resume information', async () => {
    const user = {
      user_id: '123456',
      career_objective: 'Seeking a challenging position in software development',
      resume_url: 'https://example.com/resume.pdf',
      create_update_job_seeker_resume: 'yes',
      dont_show_my_profile_to_current_employer: 'no',
      receive_email_updates: 'yes',
      profile_visible_to_others: 'yes',
      profile_photo_url: 'https://example.com/profile.jpg',
      yuwaah_resume_url: 'https://example.com/yuwaah_resume.pdf',
    };

    const result = await validation.updateJobseekerResumeValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id for getExperienceValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getExperienceValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id for getJobseekerResumeValidation', () => {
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

describe('Validation for user_id for getEducationValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getEducationValidation(user)).resolves.toEqual();
  });
});

//for controllers

describe('educationDetails', () => {
  it('should handle educationDetails validation and return the response', async () => {
    const req = { body: { user_id: '123456' }, query: { role: 'jobseeker' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.educationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.educationDetails = jest.fn().mockResolvedValue(mockResponse);
    profileDBModel.profilePercentage = jest.fn(); // Mock the profilePercentage method

    await controller.educationDetails(req, res);

    expect(validation.educationValidation).toHaveBeenCalledWith({"user_id": "123456"});
    expect(cvbuildingModel.educationDetails).toHaveBeenCalledWith({"user_id": "123456"})
    expect(profileDBModel.profilePercentage).toHaveBeenCalledWith({"user_id": "123456"},{"role": "jobseeker"});
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
  });

  it('should handle educationDetails validation error and return the error message', async () => {
    const req = { body: {user_id: '123456'}, query: {role: 'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.educationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.educationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during educationDetails processing', async () => {
    const req = { body: { user_id: '123456' }, query: { role: 'jobseeker' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.educationValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.educationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getEducationDetails', () => {
  it('should handle getEducationDetails validation and return the response', async () => {
    const req = { body: { user_id: 'exampleUserId' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getEducationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.getEducationDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.getEducationDetails(req, res);

    expect(validation.getEducationValidation).toHaveBeenCalledWith('exampleUserId');
    expect(cvbuildingModel.getEducationDetails).toHaveBeenCalledWith('exampleUserId');
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200});
  });

  it('should handle getEducationDetails validation error and return the error message', async () => {
    const req = { body: { user_id: 'exampleUserId' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.getEducationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEducationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input' });
  });

  it('should handle internal server error during getEducationDetails processing', async () => {
    const req = { body: { user_id: 'exampleUserId' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getEducationValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getEducationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateEducationDetails', () => {
  it('should handle updateEducationDetails validation and return the response', async () => {
    const req = { body: {user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateEducationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.updateEducationDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.updateEducationDetails(req, res);

    expect(validation.updateEducationValidation).toHaveBeenCalledWith(req.body);
    expect(cvbuildingModel.updateEducationDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({ "statusCode": 200 });
  });

  it('should handle updateEducationDetails validation error and return the error message', async () => {
    const req = { body: {user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.updateEducationValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEducationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during updateEducationDetails processing', async () => {
    const req = { body:{user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateEducationValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateEducationDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('experienceDetails', () => {
  it('should handle experienceDetails validation and return the response', async () => {
    const req = { body: {user_id:'1234'}, query: {role:'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.experienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.experienceDetails = jest.fn().mockResolvedValue(mockResponse);
    profileDBModel.profilePercentage = jest.fn(); // Mock the profilePercentage method

    await controller.experienceDetails(req, res);

    expect(validation.experienceValidation).toHaveBeenCalledWith(req.body);
    expect(cvbuildingModel.experienceDetails).toHaveBeenCalledWith(req.body);
    expect(profileDBModel.profilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200 });
  })

  it('should handle experienceDetails validation error and return the error message', async () => {
    const req = { body: {user_id:'1234'}, query: {role:'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }]} }; // Mock the validation error result

    validation.experienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.experienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during experienceDetails processing', async () => {
    const req = { body: {user_id:'1234'}, query: {role:'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.experienceValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.experienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getExperienceDetails', () => {
  it('should handle getExperienceDetails validation and return the response', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getExperienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.getExperienceDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.getExperienceDetails(req, res);

    expect(validation.getExperienceValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(cvbuildingModel.getExperienceDetails).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200 });
  });

  it('should handle getExperienceDetails validation error and return the error message', async () => {
    const req = { body: { user_id:'1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.getExperienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getExperienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during getExperienceDetails processing', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getExperienceValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getExperienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateExperienceDetails', () => {
  it('should handle updateExperienceDetails validation and return the response', async () => {
    const req = { body: {user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateExperienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.updateExperienceDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.updateExperienceDetails(req, res);

    expect(validation.updateExperienceValidation).toHaveBeenCalledWith(req.body);
    expect(cvbuildingModel.updateExperienceDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200 });
  });

  it('should handle updateExperienceDetails validation error and return the error message', async () => {
    const req = { body:{user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.updateExperienceValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateExperienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during updateExperienceDetails processing', async () => {
    const req = { body: {user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateExperienceValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateExperienceDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('jobseekerResume', () => {
  it('should handle jobseekerResume validation and return the response', async () => {
    const req = { body: {user_id:'1234'}, query:{role:'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.jobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.jobseekerResumeDetails = jest.fn().mockResolvedValue(mockResponse);
    profileDBModel.profilePercentage = jest.fn().mockResolvedValue(/* mock profile percentage response */);

    await controller.jobseekerResume(req, res);

    expect(validation.jobseekerResumeValidation).toHaveBeenCalledWith(req.body);
    expect(cvbuildingModel.jobseekerResumeDetails).toHaveBeenCalledWith(req.body);
    expect(profileDBModel.profilePercentage).toHaveBeenCalledWith(req.body, req.query);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode": 200});
  });

  it('should handle jobseekerResume validation error and return the error message', async () => {
    const req = { body:{user_id:'1234'}, query: {role:'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.jobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobseekerResume(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during jobseekerResume processing', async () => {
    const req = { body:{user_id:'1234'}, query:{role:'jobseeker'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.jobseekerResumeValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.jobseekerResume(req, res);

    expect(res.send).toHaveBeenCalledWith({"statusCode": 500});
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getJobseekerResume', () => {
  it('should handle getJobseekerResume validation and return the response', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.getJobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.getJobseekerResumeDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.getJobseekerResume(req, res);

    expect(validation.getJobseekerResumeValidation).toHaveBeenCalledWith(req.body.user_id);
    expect(cvbuildingModel.getJobseekerResumeDetails).toHaveBeenCalledWith(req.body.user_id);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode":200});
  });

  it('should handle getJobseekerResume validation error and return the error message', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.getJobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerResume(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during getJobseekerResume processing', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getJobseekerResumeValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getJobseekerResume(req, res);

    expect(res.send).toHaveBeenCalledWith({"statusCode": 500});
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateJobseekerResume', () => {
  it('should handle updateJobseekerResume validation and return the response', async () => {
    const req = { body:{user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result
    const mockResponse = { statusCode: 200, /* mock response data */ };

    validation.updateJobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    cvbuildingModel.updateJobseekerResumeDetails = jest.fn().mockResolvedValue(mockResponse);

    await controller.updateJobseekerResume(req, res);

    expect(validation.updateJobseekerResumeValidation).toHaveBeenCalledWith(req.body);
    expect(cvbuildingModel.updateJobseekerResumeDetails).toHaveBeenCalledWith(req.body);
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.send).toHaveBeenCalledWith({"statusCode":200});
  });

  it('should handle updateJobseekerResume validation error and return the error message', async () => {
    const req = { body: {user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid input' }] }}; // Mock the validation error result

    validation.updateJobseekerResumeValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateJobseekerResume(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid input', data: {} });
  });

  it('should handle internal server error during updateJobseekerResume processing', async () => {
    const req = { body: {user_id:'1234'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateJobseekerResumeValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.updateJobseekerResume(req, res);

    expect(res.send).toHaveBeenCalledWith({"statusCode": 500});
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getCVLink', () => {
  it('should fetch the CV URL and send a success response', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(), // Mock the status function
      send: jest.fn(), // Mock the send function
    };
    const mockBlobURL = 'http://example.com/cv'; // Mock the blob URL

    cvbuildingModel.getBlobURLCV = jest.fn().mockResolvedValue(mockBlobURL);

    await controller.getCVLink(req, res);

    expect(cvbuildingModel.getBlobURLCV).toHaveBeenCalledWith(req.body.user_id);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 200, message: 'URL fetched successfully', URL: mockBlobURL });
  });

  it('should handle error and send the error response', async () => {
    const req = { body: { user_id: '1234' } };
    const res = {
      status: jest.fn(), // Mock the status function
      send: jest.fn(), // Mock the send function
    };
    const mockError = { statusCode: 500, /* error data */ }; // Mock the error

    cvbuildingModel.getBlobURLCV = jest.fn().mockRejectedValue(mockError);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await controller.getCVLink(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith(mockError);
    expect(apm.captureError).toHaveBeenCalledWith(mockError);
  });
});