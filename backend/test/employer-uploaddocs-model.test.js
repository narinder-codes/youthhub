const cvBuildingDbController = require('../db_models/employer/employer-upload-documents.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

test('should upload employer documents and return the URL', async () => {
    // Arrange
    const user_id = 1;
    const emp_account_login_id = 100;
    const fileName = 'pan';
    const image = 'pan_image_data';

    const mockExistDocs = {
        rows: [
            {
                employer_pan_card_image: 'existing_pan_image',
                employer_telephone_bill: 'existing_telephone_image',
                employer_company_logo: 'existing_logo_image'
            }
        ]
    };

    dbConnection.getClient().query.mockResolvedValue(mockExistDocs);

    // Act
    const result = await cvBuildingDbController.blobURLforEmployerDocsUpload(user_id, emp_account_login_id, fileName, image);

    // Assert
    expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from public.get_employer_upload_documents_vw where employer_account_login_id = $1',
        ['100']
    );
    expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'call public.create_update_employer_upload_documents($1, $2, $3, $4, $5, $6)',
        ['INSERT', '1', '100', 'pan_image_data', 'existing_telephone_image', 'existing_logo_image']
    );
    expect(result).toEqual({
        "statusCode": 200,
        "message": "pan image URL uploaded successfully",
        "data": { "URL": "pan_image_data" }
    });
});

describe('getVerificationStatusDetails', () => {
    test('should return learner profile completion details', async () => {
        // Arrange
        const emp_account_login_id = 123; // Replace with appropriate user_id for testing

        const mockResult = {
            rows: [
                { }
            ]
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await cvBuildingDbController.getVerificationStatusDetails(emp_account_login_id);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_current_verification_vw where employer_account_login_id = $1',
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
        const emp_account_login_id = 123; // Replace with appropriate user_id for testing

        const mockResult = {
            rows: []
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await cvBuildingDbController.getVerificationStatusDetails(emp_account_login_id);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_current_verification_vw where employer_account_login_id = $1',
            [123] // Replace with the actual user_id used for testing
        );
        expect(result).toEqual({
            "statusCode": 200,
            "message": "Employer details does not exis",
            "data": {}
        });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const emp_account_login_id = '123';
        try {
            await cvBuildingDbController.getVerificationStatusDetails(emp_account_login_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });

});

describe('getBlobURLforEmployerDocsUpload', () => {
    test('should return learner profile completion details', async () => {
        // Arrange
        const emp_account_login_id = 123; // Replace with appropriate user_id for testing

        const mockResult = {
            rows: [
                { }
            ]
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await cvBuildingDbController.getBlobURLforEmployerDocsUpload(emp_account_login_id);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_upload_documents_vw where employer_account_login_id = $1',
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
        const emp_account_login_id = 123; // Replace with appropriate user_id for testing

        const mockResult = {
            rows: []
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await cvBuildingDbController.getBlobURLforEmployerDocsUpload(emp_account_login_id);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_employer_upload_documents_vw where employer_account_login_id = $1',
            [123] // Replace with the actual user_id used for testing
        );
        expect(result).toEqual({
            "statusCode": 200,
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
        const emp_account_login_id = '123';
        try {
            await cvBuildingDbController.getBlobURLforEmployerDocsUpload(emp_account_login_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error'});
        }
    });

});


describe('deleteBlobURLforEmployerDocsUpload', () => {
    it('should delete a URL and return {"statusCode": 200, "message": "URL deleted"}', async () => {
        // Mocking the result from the query
        const mockResult = {
            rows: [
                {
                    employer_pan_card_image: 'pan_image_url',
                    employer_telephone_bill: 'telephone_bill_url',
                    employer_company_logo: 'company_logo_url',
                },
            ],
        };
        const mockQuery = jest.fn().mockResolvedValue(mockResult);
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        // Call the function and assert the expected result
        const result = await cvBuildingDbController.deleteBlobURLforEmployerDocsUpload('user_id', 'employer_id', 'pan');
        expect(result).toEqual({ "statusCode": 200, "message": "URL deleted" });

        const result1 = await cvBuildingDbController.deleteBlobURLforEmployerDocsUpload('user_id', 'employer_id', 'telephone');
        expect(result1).toEqual({ "statusCode": 200, "message": "URL deleted" });

        const result2 = await cvBuildingDbController.deleteBlobURLforEmployerDocsUpload('user_id', 'employer_id', 'logo');
        expect(result2).toEqual({ "statusCode": 200, "message": "URL deleted" });
    });

    it('should handle errors and throw an error object', async () => {
        // Mocking the query to throw an error
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        // Call the function and expect it to throw an error
        await expect(cvBuildingDbController.deleteBlobURLforEmployerDocsUpload('user_id', 'employer_id', 'pan')).rejects.toEqual({ "statusCode": 500, "message": 'mocked_error' });
    });

    // Add more test cases for the different scenarios based on the file_name parameter
});

const mockQueryResult = {
    rows: [{
        employer_pan_card_image: 'sample_pan_image_url',
        employer_telephone_bill: 'sample_telephone_image_url',
        employer_company_logo: 'sample_logo_image_url'
    }]
};
const mockDbConnection = {
    getClient: () => ({
        query: jest.fn().mockResolvedValue(mockQueryResult)
    })
};
// Test case 1: Test when status is "pan"
test('Uploads PAN image URL and returns success message', async () => {
    // Mock input data
    const userId = 'sample_user_id';
    const image = 'sample_pan_image';
    const status = 'pan';

    // Call the function
    const result = await cvBuildingDbController.blobURLforEmpDocsUpload(userId, image, status);

    // Assert the result
    expect(result).toEqual({
        statusCode: 200,
        message: 'pan image URL uploaded successfully',
        data: { URL: 'sample_pan_image' }
    });
});

// Test case 2: Test when status is "telephone"
test('Uploads telephone image URL and returns success message', async () => {
    // Mock input data
    const userId = 'sample_user_id';
    const image = 'sample_telephone_image';
    const status = 'telephone';

    // Call the function
    const result = await cvBuildingDbController.blobURLforEmpDocsUpload(userId, image, status);

    // Assert the result
    expect(result).toEqual({
        statusCode: 200,
        message: 'telephone image URL uploaded successfully',
        data: { URL: 'sample_telephone_image' }
    });
});

// Test case 3: Test when status is "logo"
test('Uploads logo image URL and returns success message', async () => {
    // Mock input data
    const userId = 'sample_user_id';
    const image = 'sample_logo_image';
    const status = 'logo';

    // Call the function
    const result = await cvBuildingDbController.blobURLforEmpDocsUpload(userId, image, status);

    // Assert the result
    expect(result).toEqual({
        statusCode: 200,
        message: 'logo image URL uploaded successfully',
        data: { URL: 'sample_logo_image' }
    });
});

// Mocking the existDocs.rows object for testing
const existDocs = {
    rows: [
        {
            employer_telephone_bill: 'sample_telephone_bill',
            employer_company_logo: 'sample_company_logo',
            employer_pan_card_image: 'sample_pan_card_image'
        }
    ]
};

// Test case: Test the blobURLforEmployerDocsUpload function
test('Returns image URL uploaded successfully for valid input', async () => {
    // Mock input data
    const userId = 'sample_user_id';
    const empAccountLoginId = 'sample_login_id';
    const fileName = 'pan'; // Replace with 'telephone' or 'logo' for other scenarios
    const image = 'sample_image';

    // Call the function
    const result = await cvBuildingDbController.blobURLforEmployerDocsUpload(userId, empAccountLoginId, fileName, image, existDocs);

    // Assert the result
    expect(result).toEqual({
        statusCode: 200,
        message: `${fileName} image URL uploaded successfully`,
        data: { URL: 'sample_pan_card_image' } // Replace with the expected URL based on the fileName
    });
});