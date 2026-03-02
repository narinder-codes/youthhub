const jobViewDbController = require('../db_models/jobseeker/job-views.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('blobURLforCV', () => {
it('should create job views successfully', async () => {
    const mockClient = {
        query: jest.fn(),
    };
    dbConnection.getClient.mockReturnValue(mockClient);

    const body = {
        user_id: 'sample_user_id',
        job_id: ['sample_job_id'],
        employer_id: 'sample_employer_id'
    };

    await jobViewDbController.jobViewDetails(body);

    expect(dbConnection.getClient).toHaveBeenCalled();
    expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_views($1, $2, $3, $4)`, ['INSERT', 'sample_user_id', 'sample_job_id', 'sample_employer_id']);
});

it('should handle errors and throw an error object', async () => {
    const mockClient = {
        query: jest.fn().mockRejectedValue('mocked_error'),
    };
    dbConnection.getClient.mockReturnValue(mockClient);

    const body = {
        user_id: 'sample_user_id',
        job_id: ['sample_job_id'],
        employer_id: 'sample_employer_id'
    };

    try {
        await jobViewDbController.jobViewDetails(body);
    } catch (error) {
        expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
    }
});

})