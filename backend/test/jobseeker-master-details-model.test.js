const masterDetailsdbController = require('../db_models/jobseeker/master-details.model');
const dbConnection = require('../db_models/db');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

const mockClient = {
  query: jest.fn().mockReturnValue({ rows: [{ sub_category_name: 'mocked data' }] })
};
jest.mock('../db_models/db', () => ({
  getClient: () => mockClient
}));

describe('getMasterDetails1', () => {
  it('should return location details', async () => {
    const data = 'location';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_city_vw');
  });

  it('should return education details', async () => {
    const data = 'education';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_education_vw');
  });

  it('should return education_filter details', async () => {
    const data = 'education_filter';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_education_filter_vw');
  });

  it('should return gender details', async () => {
    const data = 'gender';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_gender_vw');
  });

  it('should return industry details', async () => {
    const data = 'industry';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_industry_vw');
  });

  it('should return job_title details', async () => {
    const data = 'job_title';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_job_title_vw');
  });

  it('should return language details', async () => {
    const data = 'language';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_language_vw');
  });

  it('should return mode_of_work details', async () => {
    const data = 'mode_of_work';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_mode_of_work_vw');
  });

  it('should return job_type details', async () => {
    const data = 'job_type';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_employeer_sector_vw');
  });

  it('should return job_post_date details', async () => {
    const data = 'job_post_date';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from get_category_master_job_posted_vw');
  });

  it('should return skills details', async () => {
    const data = 'skills';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_skills_vw');
  });

  it('should return work_timings details', async () => {
    const data = 'work_timings';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_work_timing_vw');
  });

  it('should return report_the_job details', async () => {
    const data = 'report_the_job';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_Report_the_Job_vw');
  });

  it('should return high_school details', async () => {
    const data = 'high_school';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_eduction_high_school_vw');
  });

  it('should return school_field_of_study details', async () => {
    const data = 'school_field_of_study';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_Eduction_high_school_field_of_study_vw');
  });

  it('should return degree details', async () => {
    const data = 'degree';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_eduction_degree_vw');
  });

  it('should return degree_field_of_study details', async () => {
    const data = 'degree_field_of_study';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_eduction_degree_field_of_study_vw');
  });

  it('should return percentage_range details', async () => {
    const data = 'percentage_range';
    const response = await masterDetailsdbController.getMasterDetails1(data);
    // Add assertions to validate the response
    expect(response.statusCode).toBe(200);
    expect(response.data).toEqual(['mocked data']);
    // Verify that dbConnection.getClient().query() was called with the correct query
    expect(mockClient.query).toHaveBeenCalledWith('select * from public.get_category_master_percentage_range_vw');
  });
  
});

describe('getMasterDetails', () => {
    it('should return the expected data object', async () => {
    const result = await masterDetailsdbController.getMasterDetails();
    expect(result).toEqual({
        statusCode: 200,
        message: '',
        data: {
        location: ['mocked data'],
        education: ['mocked data'],
        Job_post_date:['mocked data'],
        Report_the_Job:['mocked data'],
        education_filter: ['mocked data'],
        gender: ['mocked data'],
        industry: ['mocked data'],
        job_title:['mocked data'],
        job_type:['mocked data'],
        language:['mocked data'],
        skills:['mocked data'],
        work_timings:['mocked data'],
        mode_of_work:['mocked data']
        // Add assertions for other properties
        }
    });
    });

    it('should throw an error and return the expected error object', async () => {
    const errorMessage = 'Mock error message';
    dbConnection.getClient().query.mockRejectedValueOnce(new Error(errorMessage));
    try {
        await masterDetailsdbController.getMasterDetails();
        // If the function does not throw an error, fail the test
        throw new Error('getMasterDetails did not throw an error');
    } catch (error) {
        expect(error).toEqual({ statusCode: 500, message: new Error('Mock error message'), data: {} });
    }
    });
});