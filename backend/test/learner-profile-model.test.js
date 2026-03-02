const learnerProfileDbController = require('../db_models/learner/learner-profile.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');
let config = require('../config/config.json');
const env = require('../config/env');
let percentageValues = config[env].learnerPercentage;


jest.mock('../db_models/db', () => {
    return {
      getClient: jest.fn(),
    };
  });

describe('getLearnerProfileDetails', () => {

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';        
        try {
          await learnerProfileDbController.getLearnerProfileDetails(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
});

describe('getLearnerProfileDetails', () => {
    test('should return learner profile completion details', async () => {
        // Arrange
        const auth = 123; // Replace with appropriate user_id for testing
    
        const mockResult = {
            rows: [
                {
                    // Provide sample data for the result
                    // e.g. learner_profile_completion_data: 'sample_data'
                }
            ]
        };
    
        dbConnection.getClient().query.mockResolvedValue(mockResult);
    
        // Act
        const result = await learnerProfileDbController.getLearnerProfileDetails(auth);
    
        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            [123] // Replace with the actual user_id used for testing
        );
        expect(result).toEqual({
            "statusCode": 200,
            "message": "",
            "data": mockResult.rows
        });
    });
    
    test('should handle the case when user details do not exist', async () => {
        // Arrange
        const auth = 456; // Replace with appropriate user_id for testing
    
        const mockResult = {
            rows: []
        };
    
        dbConnection.getClient().query.mockResolvedValue(mockResult);
    
        // Act
        const result = await learnerProfileDbController.getLearnerProfileDetails(auth);
    
        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            [456] // Replace with the actual user_id used for testing
        );
        expect(result).toEqual({
            "statusCode": 400,
            "message": "User details does not exist",
            "data": {}
        });
    });
    
    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';        
        try {
          await learnerProfileDbController.getLearnerProfileDetails(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
      });
    
    });

describe('getLearnerProfileCompletionDetails', () => {
test('should return learner profile completion details', async () => {
    // Arrange
    const auth = 123; // Replace with appropriate user_id for testing

    const mockResult = {
        rows: [
            {
                // Provide sample data for the result
                // e.g. learner_profile_completion_data: 'sample_data'
            }
        ]
    };

    dbConnection.getClient().query.mockResolvedValue(mockResult);

    // Act
    const result = await learnerProfileDbController.getLearnerProfileCompletionDetails(auth);

    // Assert
    expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from learning.get_learner_profile_completion_vw WHERE account_login_id= $1',
        [123] // Replace with the actual user_id used for testing
    );
    expect(result).toEqual({
        "statusCode": 200,
        "message": "",
        "data": mockResult.rows
    });
});

test('should handle the case when user details do not exist', async () => {
    // Arrange
    const auth = 456; // Replace with appropriate user_id for testing

    const mockResult = {
        rows: []
    };

    dbConnection.getClient().query.mockResolvedValue(mockResult);

    // Act
    const result = await learnerProfileDbController.getLearnerProfileCompletionDetails(auth);

    // Assert
    expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from learning.get_learner_profile_completion_vw WHERE account_login_id= $1',
        [456] // Replace with the actual user_id used for testing
    );
    expect(result).toEqual({
        "statusCode": 400,
        "message": "User details does not exist",
        "data": {}
    });
});

it('should handle errors and throw an error object', async () => {
    const mockQuery = jest.fn().mockRejectedValue('mocked_error');
    const mockClient = {
      query: mockQuery,
    };
    dbConnection.getClient.mockReturnValue(mockClient);
    const user_id = 'user_id_example';        
    try {
      await learnerProfileDbController.getLearnerProfileCompletionDetails(user_id);
    } catch (error) {
      expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
    }
  });

});

describe('getLearnerSSODetails', () => {
    it('should return learner SSO details when user details exist', async () => {
        // Arrange
        const userName = 'testUser'; // Replace with appropriate username for testing
        const mockResult = {
            rows: [
                {
                    account_login_id: 'testUser'
                    // Add other fields as needed
                }
            ],
            rowCount: 1
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await learnerProfileDbController.getLearnerSSODetails(userName);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            [userName]
        );
        expect(result).toEqual('testUser'); // Replace with the expected user data
    });

    it('should return an error when user details do not exist', async () => {
        // Arrange
        const userName = 'nonExistentUser'; // Replace with appropriate username for testing
        const mockResult = {
            rows: [],
            rowCount: 0
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await learnerProfileDbController.getLearnerSSODetails(userName);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            [userName]
        );
        expect(result).toEqual({
            "statusCode": 400,
            "message": "User details doesn't exist in DB",
            "data": 0
        });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const userName = 'testUser'      
        try {
          await learnerProfileDbController.getLearnerSSODetails(userName);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error'});
        }
      });
});

describe('saveLearnerProfileDetails', () => {
    it('should save learner profile details and return status code 201', async () => {
        // Arrange
        const body = {
            user_id: 'testUser',
            full_name: 'Test User',
            email_id: 'test@example.com',
            gender: 'Male',
            education_level: 'Graduate',
            experience: '3 years',
            primary_phone_number: '1234567890'
            // Add other fields as needed
        };
        const mockResult = {}; // Replace with the expected result after saving the details
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await learnerProfileDbController.saveLearnerProfileDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)',
            ['INSERT', 'testUser', 'Test User', '1234567890', 'test@example.com', 'Male', 'Graduate', '3 years', null, null, null, null, null, null, null]
        );
        expect(result).toEqual({
            "statusCode": 201,
            "message": "Created",
            "data": {}
        });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const body = {
            user_id: 'testUser',
            full_name: 'Test User',
            email_id: 'test@example.com',
            gender: 'Male',
            education_level: 'Graduate',
            experience: '3 years',
            primary_phone_number: '1234567890'
            // Add other fields as needed
        };     
        try {
          await learnerProfileDbController.saveLearnerProfileDetails(body);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {}});
        }
      });
});

describe('learnerProfileDetails', () => {
    it('should fetch learner profile details and return status code 201', async () => {
        // Arrange
        const userMobileNumber = '1234567890'; // Replace with a valid user mobile number
        const mockDbResult = {
            rows: [{
                lrn_first_name: 'Test User',
                lrn_primary_email: 'test@example.com',
                lrn_gender: 'Male',
                lrn_highest_education_qualification: 'Graduate',
                lrn_experiance: '3 years',
                lrn_date_of_birth: '1990-01-01',
                lrn_current_street: '123 Test St',
                lrn_current_city: 'Test City',
                lrn_current_state: 'Test State',
                lrn_current_country: 'Test Country',
                lrn_current_location_zip: '12345',
                app_version_used: '1.0.0'
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockDbResult);

        // Act
        const result = await learnerProfileDbController.learnerProfileDetails(userMobileNumber);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            ['1234567890']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)',
            ['UPDATE', '1234567890', 'Test User', '1234567890', 'test@example.com', 'Male', 'Graduate', '3 years', '1990-01-01', '123 Test St', 'Test City', 'Test State', 'Test Country', '12345', '1.0.0']
        );
        expect(result).toEqual({
            "statusCode": 201,
            "message": "Created",
            "data": {}
        });
    });

    it('should handle the case when no learner profile details are found', async () => {
        // Arrange
        const userMobileNumber = '1234567890'; // Replace with a valid user mobile number
        const mockDbResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockDbResult);

        // Act
        const result = await learnerProfileDbController.learnerProfileDetails(userMobileNumber);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            ['1234567890']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)',
            ['INSERT', '1234567890', null, '1234567890', null, null, null, null, null, null, null, null, null, null, null]
        );
        expect(result).toEqual({
            "statusCode": 201,
            "message": "Created",
            "data": {}
        });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const userMobileNumber = '1234567890';     
        try {
          await learnerProfileDbController.learnerProfileDetails(userMobileNumber);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {}});
        }
      });
});


describe('updateLearnerProfileDetails', () => {
    it('should fetch learner profile details and return status code 201', async () => {
        // Arrange
        const user_id = '1234567890'; // Replace with a valid user mobile number
        const mockDbResult = {
            rows: [{
                lrn_first_name: 'Test User',
                lrn_primary_email: 'test@example.com',
                lrn_gender: 'Male',
                lrn_highest_education_qualification: 'Graduate',
                lrn_experiance: '3 years',
                lrn_date_of_birth: '1990-01-01',
                lrn_current_street: '123 Test St',
                lrn_current_city: 'Test City',
                lrn_current_state: 'Test State',
                lrn_current_country: 'Test Country',
                lrn_current_location_zip: '12345',
                app_version_used: '1.0.0'
            }]
        };
        const body={
                user_id : '1234567890',
                full_name: 'Test User',
                email_id: 'test@example.com',
                gender: 'Male',
                education_level: 'Graduate',
                experience: '3 years',
                primary_phone_number:'1234567890',
                lrn_date_of_birth: '1990-01-01',
                lrn_current_street: '123 Test St',
                lrn_current_city: 'Test City',
                lrn_current_state: 'Test State',
                lrn_current_country: 'Test Country',
                lrn_current_location_zip: '12345',
                app_version_used: '1.0.0'
        }
        dbConnection.getClient().query.mockResolvedValue(mockDbResult);

        // Act
        const result = await learnerProfileDbController.updateLearnerProfileDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            ['1234567890']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)',
            ['UPDATE', '1234567890', 'Test User', '1234567890', 'test@example.com', 'Male', 'Graduate', '3 years', '1990-01-01', '123 Test St', 'Test City', 'Test State', 'Test Country', '12345', '1.0.0']
        );
        expect(result).toEqual({
            "statusCode": 200,
            "message": "Updated",
            "data": {}
        });
    });

    it('should handle the case when no learner profile details are found', async () => {
        // Arrange
        const user_id = '1234567890'; // Replace with a valid user mobile number
        const body={
            user_id : '1234567890',
            full_name: 'Test User',
            email_id: 'test@example.com',
            gender: 'Male',
            education_level: 'Graduate',
            experience: '3 years',
            primary_phone_number:'1234567890',
            lrn_date_of_birth: '1990-01-01',
            lrn_current_street: '123 Test St',
            lrn_current_city: 'Test City',
            lrn_current_state: 'Test State',
            lrn_current_country: 'Test Country',
            lrn_current_location_zip: '12345',
            app_version_used: '1.0.0'
        }
        const mockDbResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockDbResult);

        // Act
        const result = await learnerProfileDbController.updateLearnerProfileDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_basic_vw WHERE account_login_id= $1',
            ['1234567890']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_learner_profile_basic($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15)',
            ['INSERT', '1234567890', 'Test User', '1234567890', 'test@example.com', 'Male', 'Graduate', '3 years', '1990-01-01', '123 Test St', 'Test City', 'Test State', 'Test Country', '12345', '1.0.0']
        );
        expect(result).toEqual({
            "statusCode": 200,
            "message": "Updated",
            "data": {}
        });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
          query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = '1234567890';     
        try {
          await learnerProfileDbController.updateLearnerProfileDetails(user_id);
        } catch (error) {
          expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {}});
        }
      });
});

const mockQuery = jest.fn();

describe('learnerProfilePercentage', () => {
    it('should handle basic_profile status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'basic_profile' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await learnerProfileDbController.learnerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)', ['UPDATE', '1', '50', '30', '20']);
    });

    it('should handle preferences status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'preferences' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await learnerProfileDbController.learnerProfilePercentage(body, params);

        // Check if the correct query was called'
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)', ['UPDATE', '1', '50', '30', '20']);
    });

    it('should handle mobile_number_verified status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'mobile_number_verified' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await learnerProfileDbController.learnerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)', ['UPDATE', '1', '50', '30', '20']);
    });
    it('should handle mobile_number status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'mobile_number' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await learnerProfileDbController.learnerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)', ['UPDATE', '1', '50', '30', '20']);
    });
    it('should handle SSO status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'SSO' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await learnerProfileDbController.learnerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)', ['UPDATE', '1', '50', '30', '20']);
    });

    it('should handle default status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await learnerProfileDbController.learnerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM learning.get_learner_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)', ['UPDATE', '1', '50', '30', '20']);
    });


    test('should call create_update_employer_profile_completion with INSERT when result.rowCount is 0', async () => {
        // Arrange
        const result = {
            rowCount: 0
        };
        const user_id = '1';
        const basic_profile = 50;
        const company_details = 30;
        const about_company = 20;
        const documents_verified = 10;
        const company_verification = 5;
    
        // Mock the dbConnection.getClient().query function
        dbConnection.getClient().query.mockResolvedValue();
    
        // Act
        await learnerProfileDbController.learnerProfilePercentage({ user_id }, { status: 'basic_profile' });
    
        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_learner_profile_completion($1, $2, $3, $4, $5)',
            ['INSERT', '1', '50', '30', '20']
        );
    });
    // Add more test cases for other status values
});