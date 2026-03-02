const masterDetailsdbController = require('../db_models/learner/master-details.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');
let config = require('../config/config.json');
const env = require('../config/env');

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


describe('getMasterDetails', () => {
    it('should return the expected data object', async () => {
    const result = await masterDetailsdbController.getMasterDetails();
    expect(result).toEqual({
        statusCode: 200,
        message: '',
        data: {
        course_category: ['mocked data'],
        duration: ['mocked data'],
        difficulty_level:['mocked data'],
        mode_of_course:['mocked data'],
        course_fee: ['mocked data'],
        course_certification: ['mocked data'],
        learning_goal: ['mocked data'],
        education:['mocked data'],
        area_of_interest:['mocked data'],
        field_of_work:['mocked data'],
        language:['mocked data'],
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
