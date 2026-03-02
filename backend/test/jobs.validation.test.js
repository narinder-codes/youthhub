const Joi = require('joi');
const validation = require('../jobseeker/jobs/validations/jobs.validation');
const jobsRoutes = require("../jobseeker/jobs/routes/jobs.route");
const auth = require("../middleware/auth");
const userController = require('../jobseeker/jobs/controller/jobs.controller');
const jobsDbController = require('../db_models/jobseeker/jobs.model');
const apm = require('../middleware/apm');

describe('bookmarkValidation', () => {
  it('should validate bookmark with one job', async () => {
    const user = {
      user_id: '123456',
      bookmark_job1: '7890',
    };

    const result = await validation.bookmarkValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should validate bookmark with multiple jobs', async () => {
    const user = {
      user_id: '123456',
      bookmark_job1: '7890',
      bookmark_job2: '7891',
      bookmark_job3: '7892',
      bookmark_job4: '7893',
      bookmark_job5: '7894',
    };

    const result = await validation.bookmarkValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateBookmarkValidation', () => {
  it('should validate bookmark with one job', async () => {
    const user = {
      user_id: '123456',
      bookmark_job1: '7890',
    };

    const result = await validation.updateBookmarkValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });

  it('should validate bookmark with multiple jobs', async () => {
    const user = {
      user_id: '123456',
      bookmark_job1: '7890',
      bookmark_job2: '7891',
      bookmark_job3: '7892',
      bookmark_job4: '7893',
      bookmark_job5: '7894',
    };

    const result = await validation.updateBookmarkValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id getBookmarkValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getBookmarkValidation(user)).resolves.toEqual();
  });
});

describe('getFilterValidation', () => {
  it('should validate user ID for filter', async () => {
    const user = {
      user_id: '123456',
    };

    const result = await validation.getFilterValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('Validation for user_id getAppliedJobsValidation', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getAppliedJobsValidation(user)).resolves.toEqual();
  });
});

describe('Validation for user_id getReportJobs', () => {
  it('should validate user_id', () => {
    const mockValidate = jest.fn();
    const mockRequired = jest.fn().mockReturnValueOnce({ validate: mockValidate });
    const mockString = jest.spyOn(Joi, 'string').mockReturnValueOnce({ required: mockRequired });

    const user = {
      user_id: '123456',
    };

    return expect(validation.getReportJobs(user)).resolves.toEqual();
  });
}); 

describe('appliedJobsValidation', () => {
  it('should validate applied jobs', async () => {
    const user = {
      user_id: '123456',
      jobs: [
        {
          job_id: '7890',
          employer_id: '5678',
          applied_date: '2022-01-01',
          recruting_status: 'pending',
          status_of_job: 'active',
        },
        {
          job_id: '7891',
          employer_id: '5679',
          applied_date: '2022-01-02',
          recruting_status: 'approved',
          status_of_job: 'inactive',
        },
      ],
    };

    const result = await validation.appliedJobsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateAppliedJobsValidation', () => {
  it('should validate updated applied jobs', async () => {
    const user = {
      user_id: '123456',
      jobs: [
        {
          job_id: '7890',
          employer_id: '5678',
          applied_date: '2022-01-01',
          recruting_status: 'pending',
          status_of_job: 'active',
        },
        {
          job_id: '7891',
          employer_id: '5679',
          applied_date: '2022-01-02',
          recruting_status: 'approved',
          status_of_job: 'inactive',
        },
      ],
    };

    const result = await validation.updateAppliedJobsValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('reportJobs', () => {
  it('should validate reported jobs', async () => {
    const user = {
      user_id: '123456',
      jobs: [
        {
          job_id: '7890',
          grievance_comments: 'Unfair treatment during interview process',
        },
        {
          job_id: '7891',
          grievance_comments: 'Unsafe working conditions',
        },
      ],
    };

    const result = await validation.reportJobs(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('filterValidation', () => {
  it('should validate user filter criteria', async () => {
    const user = {
      user_id: '123456',
      search_criteria1: 'keyword1',
      search_criteria2: 'keyword2',
      filter1: 'filterValue1',
      filter2: 'filterValue2',
      bookmark_job1: 'bookmark1',
    };

    const result = await validation.filterValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('updateFilterValidation', () => {
  it('should validate updated user filter criteria', async () => {
    const user = {
      user_id: '123456',
    };

    const result = await validation.updateFilterValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('deletePostedJobValidation', () => {
  it('should validate user and job details for deletion', async () => {
    const user = {
      user_id: '123456',
      job_id: '7890',
      job_source: 'internal',
    };

    const result = await validation.deletePostedJobValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('getJobsByJobIdValidation', () => {
  it('should validate job IDs', async () => {
    const user = {
      job_id: ['7890', '7891', '7892'],
    };

    const result = await validation.getJobsByJobIdValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

const mockApp = {
  // Define any necessary methods or properties for the mock app object
  post: jest.fn(),
  get: jest.fn(),
  put: jest.fn(),
  delete: jest.fn()
};

// Test case for userRoutes
describe('userRoutes', () => {
  it('should define the expected routes and use the userController functions with auth middleware', () => {
    // Call the module function with the mock app object
    jobsRoutes(mockApp);

    // Expect the post, get, put, and delete methods to have been called with the expected route paths, auth middleware, and controller functions
    expect(mockApp.post).toHaveBeenCalledWith('/api/bookmarkDetails', auth.decode, userController.bookmarkDetails);
    expect(mockApp.get).toHaveBeenCalledWith('/api/get-bookmarkDetails', auth.decode, userController.getBookmarkDetails);
    expect(mockApp.put).toHaveBeenCalledWith('/api/update-bookmarkDetails', auth.decode, userController.updateBookmarkDetails);
    expect(mockApp.post).toHaveBeenCalledWith('/api/appliedJobsDetails', auth.decode, userController.appliedJobsDetails);
    expect(mockApp.get).toHaveBeenCalledWith('/api/get-appliedJobsDetails', auth.decode, userController.getAppliedJobsDetails);
    expect(mockApp.put).toHaveBeenCalledWith('/api/update-appliedJobsDetails', auth.decode, userController.updateAppliedJobsDetails);
    expect(mockApp.post).toHaveBeenCalledWith('/api/reportJobs', auth.decode, userController.reportJobs);
    expect(mockApp.get).toHaveBeenCalledWith('/api/get-reportJobs', auth.decode, userController.getReportJobs);
    expect(mockApp.post).toHaveBeenCalledWith('/api/selectedFilters', auth.decode, userController.selectedFilters);
    expect(mockApp.get).toHaveBeenCalledWith('/api/get-selectedFilters', auth.decode, userController.getSelectedFilters);
    expect(mockApp.put).toHaveBeenCalledWith('/api/update-selectedFilters', auth.decode, userController.updateSelectedFilters);
    expect(mockApp.post).toHaveBeenCalledWith('/api/get-jobs-by-jobId', userController.getJobsByJobId);
    expect(mockApp.delete).toHaveBeenCalledWith('/api/delete-job', auth.decode, userController.deletePostedJob);
  });
});

describe('bookmarkDetails', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.bookmarkValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await userController.bookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details', data: {} });
  });

  it('should handle successful bookmarking of details', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.bookmarkValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    jobsDbController.bookmarkDetails = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.bookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during bookmarking details', async () => {
    const req = { body: '123' };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.bookmarkValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    jobsDbController.bookmarkDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.bookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getBookmarkDetails', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getBookmarkValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await userController.getBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details', data: '' });
  });

  it('should handle successful retrieval of bookmark details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getBookmarkValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    jobsDbController.getBookmarkDetails = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.getBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during retrieval of bookmark details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getBookmarkValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    jobsDbController.getBookmarkDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.getBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateBookmarkDetails', () => {
  it('should validate input and return 400 for invalid details', async () => {
    const req = { body:{ user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateBookmarkValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid details' }] } });

    await userController.updateBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid details', data: {} });
  });

  it('should handle successful update of bookmark details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateBookmarkValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    jobsDbController.updateBookmarkDetails = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.updateBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during updating bookmark details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.updateBookmarkValidation = jest.fn().mockResolvedValue({}); // Simulate valid input details
    jobsDbController.updateBookmarkDetails = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.updateBookmarkDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('appliedJobsDetails', () => {
  it('should handle successful retrieval of applied jobs', async () => {
    const req = { body:{user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.appliedJobs = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.appliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during retrieval of applied jobs', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.appliedJobs = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.appliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getAppliedJobsDetails', () => {
  it('should validate input and return 400 for invalid user_id', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getAppliedJobsValidation = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid user_id' }] }});

    await userController.getAppliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user_id' });
  });

  it('should handle successful retrieval of applied jobs details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getAppliedJobsValidation = jest.fn().mockResolvedValue({}); // Simulate valid user_id
    jobsDbController.getAppliedJobs = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.getAppliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during retrieval of applied jobs details', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getAppliedJobsValidation = jest.fn().mockResolvedValue({}); // Simulate valid user_id
    jobsDbController.getAppliedJobs = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.getAppliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateAppliedJobsDetails', () => {
  it('should handle successful update of applied jobs details', async () => {
    const req = { body:{user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.updateAppliedJobs = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.updateAppliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during update of applied jobs details', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.updateAppliedJobs = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.updateAppliedJobsDetails(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('reportJobs', () => {
  it('should validate input and return 400 for invalid report data', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.reportJobs = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid report data' }] }});

    await userController.reportJobs(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid report data', data: {} });
  });

  it('should handle successful report submission', async () => {
    const req = { body: {user_id: '123'}  };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.reportJobs = jest.fn().mockResolvedValue({}); // Simulate valid report data
    jobsDbController.reportJobs = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.reportJobs(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during report submission', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.reportJobs = jest.fn().mockResolvedValue({}); // Simulate valid report data
    jobsDbController.reportJobs = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.reportJobs(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getReportJobs', () => {
  it('should validate input and return 400 for invalid user_id', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getReportJobs = jest.fn().mockResolvedValue({ error: { details: [{ message: 'Invalid user_id' }] }});

    await userController.getReportJobs(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid user_id', data: {} });
  });

  it('should handle successful retrieval of report jobs', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getReportJobs = jest.fn().mockResolvedValue({}); // Simulate valid user_id
    jobsDbController.getReportJobs = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.getReportJobs(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during retrieval of report jobs', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getReportJobs = jest.fn().mockResolvedValue({}); // Simulate valid user_id
    jobsDbController.getReportJobs = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.getReportJobs(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('selectedFilters', () => {
  it('should handle filtering and return the response', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.filter = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.selectedFilters(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during filtering', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.filter = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.selectedFilters(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('getSelectedFilters', () => {
  it('should handle getting filters and return the response', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.getFilter = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.getSelectedFilters(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during filter retrieval', async () => {
    const req = { body: { user_id: '123' } };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.getFilter = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.getSelectedFilters(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('updateSelectedFilters', () => {
  it('should handle updating filters and return the response', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.updateFilter = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.updateSelectedFilters(req, res);

    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle internal server error during filter update', async () => {
    const req = { body: {user_id: '123'}  };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    jobsDbController.updateFilter = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.updateSelectedFilters(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});


describe('getJobsByJobId', () => {
  it('should handle getting jobs by job ID and return the response', async () => {
    const req = { body: {user_id: '123'}  };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result

    validation.getJobsByJobIdValidation = jest.fn().mockResolvedValue(mockValidationResult);
    jobsDbController.getJobsByJobId = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.getJobsByJobId(req, res);

    expect(validation.getJobsByJobIdValidation).toHaveBeenCalledWith({user_id: '123'} );
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle validation error and return the error message', async () => {
    const req = { body: {user_id: '123'}  };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid job ID' }] }}; // Mock the validation error result

    validation.getJobsByJobIdValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.getJobsByJobId(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid job ID', data: {} });
    // expect(apm.captureError).toHaveBeenCalledWith('Invalid job ID');
  });

  it('should handle internal server error during job retrieval', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.getJobsByJobIdValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.getJobsByJobId(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});

describe('deletePostedJob', () => {
  it('should handle deleting a posted job and return the response', async () => {
    const req = { body: {user_id: '123'} };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: null }; // Mock the validation result

    validation.deletePostedJobValidation = jest.fn().mockResolvedValue(mockValidationResult);
    jobsDbController.deletePostedJob = jest.fn().mockResolvedValue({ /* mock response data */ });

    await userController.deletePostedJob(req, res);

    expect(validation.deletePostedJobValidation).toHaveBeenCalledWith({user_id: '123'} );
    expect(res.status).toHaveBeenCalledWith(undefined);
    expect(res.send).toHaveBeenCalledWith({});
  });

  it('should handle validation error and return the error message', async () => {
    const req = { body: {user_id: '123'}  };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };
    const mockValidationResult = { error: { details: [{ message: 'Invalid job data' }] }}; // Mock the validation error result

    validation.deletePostedJobValidation = jest.fn().mockResolvedValue(mockValidationResult);
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.deletePostedJob(req, res);

    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 400, message: 'Invalid job data', data: {} });
    // expect(apm.captureError).toHaveBeenCalledWith('Invalid job data');
  });

  it('should handle internal server error during job deletion', async () => {
    const req = { body: {user_id: '123'}  };
    const res = {
      status: jest.fn(),
      send: jest.fn(),
    };

    validation.deletePostedJobValidation = jest.fn().mockRejectedValue({ statusCode: 500, /* error data */ });
    apm.captureError = jest.fn(); // Mock the apm.captureError method

    await userController.deletePostedJob(req, res);

    expect(res.status).toHaveBeenCalledWith(500);
    expect(res.send).toHaveBeenCalledWith({ statusCode: 500, /* error data */ });
    expect(apm.captureError).toHaveBeenCalled();
  });
});