const ProfileDbController = require('../db_models/employer/employer-profile.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('employerProfileDetails', () => {
    it('should update notification status in the database', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'mocked_user_id',
            employer_account_login_id: 'mocked_user_id',
            full_name: 'John Doe',
            employer_official_email: 'john.doe@example.com',
        };

        const result = await ProfileDbController.employerProfileDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(
            `call public.create_update_employer_profile($1, $2, $3, $4, $5)`,
            ['INSERT', 'mocked_user_id', 'mocked_user_id', 'John Doe', 'john.doe@example.com']
        );
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });

    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'user_id_example',
            employer_account_login_id: 'mocked_user_id',
            full_name: 'John Doe',
            employer_official_email: 'john.doe@example.com',
        };

        try {
            await ProfileDbController.employerProfileDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('employerProfileUIDDetails', () => {
    it('should update notification status in the database', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'mocked_user_id',
            uid_feedback: 'mocked_user_id',
        };

        const result = await ProfileDbController.employerProfileUIDDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(
            `call public.create_update_employer_profile_uid($1, $2, $3)`,
            ['UPDATE', 'mocked_user_id', 'mocked_user_id']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "UID_feedback saved in DB", "data": {} });

    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'user_id_example',
            uid_feedback: 'mocked_user_id',
        };

        try {
            await ProfileDbController.employerProfileUIDDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateEmployerProfileDetails', () => {
    it('should update notification status in the database', async () => {
        const mockQuery = jest.fn().mockReturnValue({ rowCount: 1 });
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'mocked_user_id',
            employer_account_login_id: 'mocked_user_id',
            full_name: 'John Doe',
            employer_official_email: 'john.doe@example.com',
        };

        const result = await ProfileDbController.updateEmployerProfileDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockQuery).toHaveBeenCalledWith(
            `call public.create_update_employer_profile($1, $2, $3, $4, $5)`,
            ['UPDATE', 'mocked_user_id', 'mocked_user_id', 'John Doe', 'john.doe@example.com']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });

    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'user_id_example',
            employer_account_login_id: 'mocked_user_id',
            full_name: 'John Doe',
            employer_official_email: 'john.doe@example.com',
        };

        try {
            await ProfileDbController.updateEmployerProfileDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getEmployerProfileDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await ProfileDbController.getEmployerProfileDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await ProfileDbController.getEmployerProfileDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';
        try {
            await ProfileDbController.getEmployerProfileDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getEmployerProfilePercentage', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await ProfileDbController.getEmployerProfilePercentage(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_profile_completion_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await ProfileDbController.getEmployerProfilePercentage(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_profile_completion_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesn't exist in DB", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';
        try {
            await ProfileDbController.getEmployerProfilePercentage(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
});

describe('employerProfileSignUp', () => {
    it('should create a new profile and return a 201 status code if no existing profile is found', async () => {
        const mockEmployerId = 123;
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        const result = await ProfileDbController.employerProfileSignUp(mockEmployerId);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1',
            [mockEmployerId]
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.create_update_employer_profile($1, $2, $3, $4, $5)',
            ['INSERT', mockEmployerId, mockEmployerId, null, null]
        );
        expect(result).toEqual({ statusCode: 201, message: 'Created', data: {} });
    });

    it('should update an existing profile and return a 201 status code if an existing profile is found', async () => {
        const mockEmployerId = 123;
        const mockResult = { rows: [{ full_name: 'John Doe', employer_official_email: 'john.doe@example.com' }] };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        const result = await ProfileDbController.employerProfileSignUp(mockEmployerId);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1',
            [mockEmployerId]
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.create_update_employer_profile($1, $2, $3, $4, $5)',
            ['UPDATE', mockEmployerId, mockEmployerId, 'John Doe', 'john.doe@example.com']
        );
        expect(result).toEqual({ statusCode: 201, message: 'Created', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockEmployerId = 'user_id_example';
        try {
            await ProfileDbController.employerProfileSignUp(mockEmployerId);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
});

describe('getEmployerSSODetails', () => {
    it('should return user details if found in the database', async () => {
        const mockUserName = 'john_doe';
        const mockResult = { rows: [{ employer_account_login_id: 'john_doe' }] };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        const result = await ProfileDbController.getEmployerSSODetails(mockUserName);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1',
            [mockUserName]
        );
        expect(result).toEqual('john_doe');
    });

    it('should return a 400 status code and message if user details are not found in the database', async () => {
        const mockUserName = 'non_existing_user';
        const mockResult = { rows: [], rowCount: 0 };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        const result = await ProfileDbController.getEmployerSSODetails(mockUserName);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_profile_vw WHERE employer_account_login_id= $1',
            [mockUserName]
        );
        expect(result).toEqual({ statusCode: 400, message: "User details doesn't exist in DB", data: 0 });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockUserName = 'user_id_example';
        try {
            await ProfileDbController.getEmployerSSODetails(mockUserName);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
});

describe('employerProfilePercentage', () => {
    it('should handle basic_profile status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'basic_profile' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });

    it('should handle company_details status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'company_details' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });

    it('should handle about_company status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'about_company' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });
    it('should handle documents_verified_pan status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'documents_verified_pan' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });
    it('should handle documents_verified_telephone status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'documents_verified_telephone' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });
    it('should handle company_verification status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'company_verification' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });
    it('should handle delete_docs_pan status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'delete_docs_pan' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
    });
    it('should handle delete_docs_telephone status', async () => {
        // Mock input data
        const body = { user_id: 1 };
        const params = { status: 'delete_docs_telephone' };
        const result = { rows: [{ basic_profile_completion: 50, company_details: 30, about_company: 20, documents_verified: 10, company_verification: 5 }] };
        dbConnection.getClient().query.mockResolvedValue(result);

        // Call the function
        await ProfileDbController.employerProfilePercentage(body, params);

        // Check if the correct query was called
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('SELECT * FROM public.get_employer_profile_completion_vw WHERE employer_id = $1;', [1]);
        expect(dbConnection.getClient().query).toHaveBeenCalledWith('call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)', ['UPDATE', '1', '50', '30', '20', '10', '5']);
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
        await ProfileDbController.employerProfilePercentage({ user_id }, { status: 'basic_profile' });
    
        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.create_update_employer_profile_completion($1, $2, $3, $4, $5, $6, $7)',
            ['INSERT', '1', '50', '30', '20', '10', '5']
        );
    });
    // Add more test cases for other status values
});

