const emailController = require('../db_models/employer/email.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('getDocumentURLs', () => {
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
        const result = await emailController.getDocumentURLs(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_upload_documents_vw WHERE employer_account_login_id= $1',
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
        const result = await emailController.getDocumentURLs(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_upload_documents_vw WHERE employer_account_login_id= $1',
            [456] // Replace with the actual user_id used for testing
        );
        expect(result).toEqual({
            "statusCode": 400,
            "message": "User details doesnot exist",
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
            await emailController.getDocumentURLs(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

});

jest.mock('../db_models/db', () => ({
    getClient: jest.fn(() => ({
        query: jest.fn().mockImplementation((query, values) => {
            if (query.includes('get_employer_current_verification_vw')) {
                // Simulate a result with current_verification_status as 'Documents Uploaded to System'
                return { rows: [{ current_verification_status: 'Documents Uploaded to System', verification_comments: 'Comments' }] };
            } else {
                // Simulate a successful update query
                return { rows: [{ current_verification_status: 'Additional information requested', verification_comments: 'Comments' }] };
            }
        }),
    })),
}));

describe('updateVerificationStatus', () => {
    it('should update verification status and return the result', async () => {
        // Arrange
        const auth = 'user_id'; // Set the user ID for testing

        // Act
        const result = await emailController.updateVerificationStatus(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`,
            ['user_id']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.update_employer_verification_status($1, $2, $3, $4)',
            ['UPDATE', 'user_id', 'Documents Uploaded to System', 'Comments']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ current_verification_status: 'Documents Uploaded to System', verification_comments: 'Comments' }] });
    });

    it('should update verification status and return the result', async () => {
        // Arrange
        const auth = 'user_id'; // Set the user ID for testing
        const mockResult = {
            rows: [{ current_verification_status: 'Documents Uploaded to System', verification_comments: 'Comments' }],
        };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        // Act
        const result = await emailController.updateVerificationStatus(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`,
            ['user_id']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.update_employer_verification_status($1, $2, $3, $4)',
            ['UPDATE', 'user_id', 'Documents Uploaded to System', 'Comments']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ current_verification_status: 'Documents Uploaded to System', verification_comments: 'Comments' }] });
    });

    it('should update verification status and return the result Additional information requested', async () => {
        // Arrange
        const auth = 'user_id'; // Set the user ID for testing
        const mockResult = {
            rows: [{ current_verification_status: 'Additional information requested', verification_comments: 'Comments' }],
        };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        // Act
        const result = await emailController.updateVerificationStatus(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`,
            ['user_id']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.update_employer_verification_status($1, $2, $3, $4)',
            ['UPDATE', 'user_id', 'Additional information requested', 'Comments']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ current_verification_status: 'Additional information requested', verification_comments: 'Comments' }] });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';
        try {
            await emailController.updateVerificationStatus(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateVerificationStatusEmail', () => {
    it('should update verification status to Verification Initiated if current_verification_status is Documents Uploaded to System', async () => {
        // Arrange
        const auth = 'user_id'; // Set the user ID for testing
        const mockResult = {
            rows: [{ current_verification_status: 'Documents Uploaded to System', verification_comments: 'Comments' }],
        };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        // Act
        const result = await emailController.updateVerificationStatusEmail(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`,
            ['user_id']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.update_employer_verification_status($1, $2, $3, $4)',
            ['UPDATE', 'user_id', 'Verification Initiated', 'Comments']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ current_verification_status: 'Documents Uploaded to System', verification_comments: 'Comments' }] });
    });

    it('should update verification status to Additional information provided if current_verification_status is Additional information requested', async () => {
        // Arrange
        const auth = 'user_id'; // Set the user ID for testing
        const mockResult = {
            rows: [{ current_verification_status: 'Additional information requested', verification_comments: 'Comments' }],
        };
        dbConnection.getClient().query.mockResolvedValueOnce(mockResult);

        // Act
        const result = await emailController.updateVerificationStatusEmail(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`,
            ['user_id']
        );
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call public.update_employer_verification_status($1, $2, $3, $4)',
            ['UPDATE', 'user_id', 'Additional information provided', 'Comments']
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ current_verification_status: 'Additional information requested', verification_comments: 'Comments' }] });
    });

    it('should handle database errors', async () => {
        // Arrange
        const auth = 'user_id'; // Set the user ID for testing
        dbConnection.getClient().query.mockRejectedValueOnce(new Error('Database error'));

        // Act and Assert
        await expect(emailController.updateVerificationStatusEmail(auth)).rejects.toThrow({ "statusCode": 500, "message": new Error('Database error'), "data": {} });
    });
});