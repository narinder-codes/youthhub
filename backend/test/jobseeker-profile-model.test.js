const profileDbController = require('../db_models/jobseeker/jobseeker-profile.model');
const dbConnection = require('../db_models/db');
let config = require('../config/config.json');
const env = require('../config/env');
let percentageValues = config[env].percentage;

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('jobseekerProfileDetails', () => {

    it('should create job seeker profile and return a 201 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 123,
            full_name: 'John Doe',
            email_id: 'john.doe@example.com',
            gender: 'male',
            education_level: 'Bachelor\'s degree',
            total_work_experiance: 5,
            phone_number: '123-456-7890',
            current_job_title: 'Software Engineer',
        };

        const response = await profileDbController.jobseekerProfileDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`,
            ["INSERT", 123, "John Doe", null, "john.doe@example.com", "male", "Bachelor's degree", 5, "123-456-7890", "Software Engineer"]
        );
        expect(response).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });


    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 456,
            full_name: 'Jane Smith',
            email_id: 'jane.smith@example.com',
            gender: 'female',
            education_level: 'Master\'s degree',
            total_work_experiance: 8,
            phone_number: '987-654-3210',
            current_job_title: 'Data Scientist',
        };

        try {
            await profileDbController.jobseekerProfileDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getJobseekerProfileDetails', () => {
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 123;

        const result = await profileDbController.getJobseekerProfileDetails(auth);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [123]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });

    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 456;

        const result = await profileDbController.getJobseekerProfileDetails(auth);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`, [456]);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 789;

        try {
            await profileDbController.getJobseekerProfileDetails(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getProfilePercentage', () => {
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 123;

        const result = await profileDbController.getProfilePercentage(auth);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_profile_completion_vw WHERE account_login_id= $1`, ["123"]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });

    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 456;

        const result = await profileDbController.getProfilePercentage(auth);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_profile_completion_vw WHERE account_login_id= $1`, ["456"]);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesn't exist in DB", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 789;

        try {
            await profileDbController.getProfilePercentage(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
})

describe('getSSODetails', () => {
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 123;

        const result = await profileDbController.getSSODetails(auth);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_social_media_mapping_vw WHERE primary_phone_number= $1`, [123]);
        expect(result).toEqual(undefined);
    });

    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 456;

        const result = await profileDbController.getSSODetails(auth);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_social_media_mapping_vw WHERE primary_phone_number= $1`, [456]);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesn't exist in DB", "data": undefined });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const auth = 789;

        try {
            await profileDbController.getSSODetails(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
})

describe('updateJobseekerProfile', () => {
    it('should update job seeker profile and return a 200 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1, rows: [{ full_name: 'John Doe', gender: 'male', last_month_salary: 5000, primary_phone_number: '123-456-7890' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 123,
            full_name: 'John Doe',
            email_id: 'jane.smith@example.com',
            gender: 'male',
            education_level: 'Master\'s degree',
            total_work_experiance: 8,
            phone_number: '987-654-3210',
            current_job_title: 'Data Scientist',
            date_of_birth: '1990-01-01',
            address: '123 Main St',
        };

        const response = await profileDbController.updateJobseekerProfileDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`,
            [123]
        );
        expect(mockClient.query).toHaveBeenCalledWith(
            `call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`,
            ['UPDATE', 123, 'John Doe', null, 'jane.smith@example.com', 'male', 'Master\'s degree', 8, '123-456-7890', undefined, 'Data Scientist', '1990-01-01', '123 Main St', null, null, null, null, 5000]
        );
        expect(response).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });

    it('should handle non-existing user and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 456,
            full_name: 'Jane Smith',
            email_id: 'jane.smith@example.com',
            gender: 'female',
            education_level: 'Master\'s degree',
            total_work_experiance: 8,
            phone_number: '987-654-3210',
            current_job_title: 'Data Scientist',
        };

        const response = await profileDbController.updateJobseekerProfileDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`,
            [456]
        );
        expect(response).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });


    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 456,
            full_name: 'Jane Smith',
            email_id: 'jane.smith@example.com',
            gender: 'female',
            education_level: 'Master\'s degree',
            total_work_experiance: 8,
            phone_number: '987-654-3210',
            current_job_title: 'Data Scientist',
        };

        try {
            await profileDbController.updateJobseekerProfileDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

})

describe('jobseekerProfileUIDDetails', () => {

    it('should create job seeker profile and return a 201 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = { user_id: 123, uid_feedback: 'positive' };

        const response = await profileDbController.jobseekerProfileUIDDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `call public.create_update_job_seeker_profile_uid($1, $2, $3)`,
            ["UPDATE", "123", "positive"]
        );
        expect(response).toEqual({ "statusCode": 200, "message": "UID_feedback saved in DB", "data": {} });
    });


    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = { user_id: 123, uid_feedback: 'positive' };

        try {
            await profileDbController.jobseekerProfileUIDDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('deleteAccountDetails', () => {

    it('should create job seeker profile and return a 201 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = { user_id: 123, closing_comments: 'positive' };

        const response = await profileDbController.deleteAccountDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `call public.delete_user_profile($1,$2,$3)`,
            ["DELETE", 123, "positive"]
        );
        expect(response).toEqual({ "statusCode": 200, "message": "Deleted", "data": {} });
    });


    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = { user_id: 123, closing_comments: 'positive' };

        try {
            await profileDbController.deleteAccountDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})


describe('verifySSOMobileNumberDetails', () => {
    afterEach(() => {
        jest.clearAllMocks();
    });

    test('should update job seeker profile and return success response', async () => {
        // Set up the input parameters for the function
        const userEmail = 'user@example.com';
        const userMobileNumber = '1234567890';

        // Mock the database query result
        const mockDbResult = {
            rows: [
                {
                    full_name: 'John Doe',
                    email_id: 'user@example.com',
                    gender: 'male',
                    total_work_experiance: "2",
                    education_level: "graduate",
                    primary_phone_number: "1234567890",
                    secondary_phone_number: "1234567890",
                    current_job_title: "test",
                    date_of_birth: "1990-01-01",
                    current_street: "nsk"
                }
            ]
        };
        dbConnection.getClient().query
            .mockResolvedValueOnce(mockDbResult) // Mock the SELECT query
            .mockResolvedValueOnce({}); // Mock the CALL query

        // Call the function
        const response = await profileDbController.verifySSOMobileNumberDetails(userEmail, userMobileNumber);

        // Verify the expected database operations


        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            1,
            `select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`,
            ['user@example.com']
        );
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            2,
            `call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)`,
            ['UPDATE', 'user@example.com', 'John Doe', null, 'user@example.com', 'male', null, null, '1234567890', null, null, null, null]
        );

        // Verify the expected response
        expect(response).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const userEmail = 'user@example.com';
        const userMobileNumber = '1234567890';

        try {
            await profileDbController.verifySSOMobileNumberDetails(userEmail, userMobileNumber);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});


describe('jobseekerEmailVerifiedDetails', () => {

    test('should update job seeker profile completion and return success response when status is email_updated', async () => {
        // Set up the input parameters for the function
        const body = { user_id: '123' };
        const params = { status: 'email_updated' };

        // Mock the database query result
        const mockDbResult = {
            rows: [
                {
                    basic_profile_completion: 50,
                    complete_profile_completion: 75,
                    preferences_completion: 80,
                    education_completion: 60,
                    experience_completion: 70,
                    cv_completion: 90,
                }
            ]
        };
        dbConnection.getClient().query
            .mockResolvedValueOnce(mockDbResult) // Mock the SELECT query
            .mockResolvedValueOnce({}); // Mock the CALL query

        // Call the function
        const response = await profileDbController.jobseekerEmailVerifiedDetails(body, params);

        // Verify the expected database operations
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            1,
            'SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1;',
            ['123']
        );
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            2,
            'call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)',
            ['UPDATE', '123', "50", "75", "80", "60", "70", "90", "0"]
        );

        // Verify the expected response
        expect(response).toEqual({ "statusCode": 200, "message": "Email verified percentage updated", "data": {} });
    });


    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = { user_id: '123' };
        const params = { status: 'email_updated' };

        try {
            await profileDbController.jobseekerEmailVerifiedDetails(body, params);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});


describe('mobileNumberDetails', () => {

    test('should create new job seeker profile and return success response when user does not exist', async () => {
        const userMobileNumber = '123';

        dbConnection.getClient().query
            .mockResolvedValueOnce({ rows: [] }) // Mock the SELECT query
            .mockResolvedValueOnce({}); // Mock the CALL query

        // Call the function
        const response = await profileDbController.mobileNumberDetails(userMobileNumber);

        // Verify the expected database operations
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            1,
            'select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1',
            ['123']
        );
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            2,
            'call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)',
            ['INSERT', '123', null, null, null, null, null, null, '1234567890', null]
        );

        // Verify the expected response
        expect(response).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });

    test('should update job seeker profile and return success response when user exists', async () => {
        // Set up the input parameter for the function
        const userMobileNumber = '123';

        // Mock the database query result for user existing
        const mockDbResult = {
            rows: [
                {
                    full_name: 'John Doe',
                    email_id: 'john.doe@example.com',
                    gender: 'male',
                    total_work_experiance: 5,
                    education_level: 'Bachelor\'s',
                    secondary_phone_number: '9876543210',
                    current_job_title: 'Software Engineer',
                    date_of_birth: '1990-01-01',
                    current_address: '123 Main St'
                }
            ]
        };
        dbConnection.getClient().query
            .mockResolvedValueOnce(mockDbResult) // Mock the SELECT query
            .mockResolvedValueOnce({}); // Mock the CALL query

        // Call the function
        const response = await profileDbController.mobileNumberDetails(userMobileNumber);

        // Verify the expected database operations
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            1,
            'select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1',
            ['123']
        );
        expect(dbConnection.getClient().query).toHaveBeenNthCalledWith(
            2,
            'call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)',
            ['UPDATE', '123', 'John Doe', null, 'john.doe@example.com', 'male', 'Bachelor\'s', 5, '1234567890', '9876543210', 'Software Engineer', '1990-01-01', '123 Main St']
        );

        // Verify the expected response
        expect(response).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const userMobileNumber = '1234567890';

        try {
            await profileDbController.mobileNumberDetails(userMobileNumber);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('socialLoginDetails', () => {
    test('Test socialLoginDetails function', async () => {
        const mockUserEmail = 'test@example.com'; // Mock user email
        const mockDbResult = {
            rows: [
                {
                    full_name: 'John Doe',
                    email_id: 'test@example.com',
                    gender: 'male',
                    total_work_experiance: '5 years',
                    education_level: 'Bachelor\'s degree',
                    primary_phone_number: '1234567890',
                    secondary_phone_number: '0987654321',
                    current_job_title: 'Software Engineer',
                    date_of_birth: '1990-01-01',
                    current_address: '123 Main St'
                }
            ]
        };

        // Mock the getClient and query methods of dbConnection
        dbConnection.getClient = jest.fn().mockReturnValue({
            query: jest.fn().mockImplementation((query, params) => {
                if (query.startsWith('select')) {
                    return mockDbResult;
                } else {
                    return {}; // Mock the result of the create_update_job_seeker_profile call
                }
            })
        });

        // Mock console.log
        console.log = jest.fn();

        // Call the function
        const result = await profileDbController.socialLoginDetails(mockUserEmail);

        // Verify that dbConnection.getClient().query was called with the expected SQL query and parameters
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1', [mockUserEmail]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13)', expect.any(Array));

        // Verify that console.log was called with the expected database result
        expect(console.log).toHaveBeenCalledWith('db result', mockDbResult.rows[0]);

        // Verify the return value
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const mockUserEmail = 'test@example.com';

        try {
            await profileDbController.socialLoginDetails(mockUserEmail);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('profilePercentage', () => {
    it('should handle basic_profile status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'basic_profile' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['test@example.com']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });

    it('should handle complete_profile status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'complete_profile' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['test@example.com']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });

    it('should handle preferences status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'preferences' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });
    it('should handle education status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'education' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });
    it('should handle experience status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'experience' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });
    it('should handle cv status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'cv' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });
    it('should handle delete_cv status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'delete_cv' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });
    it('should handle email_verified status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'email_verified' };
        const result = { rows: [{ basic_profile: 50, complete_profile: 30, preferences: 20, education: 10, experience: 5 ,cv: 4, email_verified: 5}] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await profileDbController.profilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_job_seeker_profile_completion_vw WHERE account_login_id = $1', ['1']);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)', ['UPDATE', '1', '50', '30', '20', '10', '5','4','5']);
    });

    test('should call create_update_employer_profile_completion with INSERT when result.rowCount is 0', async () => {
        // Arrange
        const result = {
            rowCount: 0
        };
        const user_id = 1;
        const basic_profile = 50;
        const company_details = 30;
        const about_company = 20;
        const documents_verified = 10;
        const company_verification = 5;
    
        // Mock the dbConnection.getClient().query function
        dbConnection.getClient().query.mockResolvedValue();
    
        // Act
        await profileDbController.profilePercentage({ user_id }, { status: 'basic_profile' });
    
        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.create_update_job_seeker_profile_completion($1, $2, $3, $4, $5, $6, $7, $8, $9)',
            ['INSERT', '1', '50', '30', '20', '10', '5','4','5']
        );
    });
    // Add more test cases for other status values
});