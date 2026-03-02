const learnerCertificationDbController = require('../db_models/learner/leraner-certification.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');
let config = require('../config/config.json');
const env = require('../config/env');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('getCertificateDetails', () => {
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
        const result = await learnerCertificationDbController.getCertificateDetails(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_certification_vw where lrn_account_login_id = $1',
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
        const result = await learnerCertificationDbController.getCertificateDetails(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_certification_vw where lrn_account_login_id = $1',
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
            await learnerCertificationDbController.getCertificateDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

});

describe('courseRegistrationDetails', () => {
    it('should save learner profile details and return status code 201', async () => {
        // Arrange
        const body = {
            user_id: 'user123',
            course_id: 'course123',
            course_partner_name: 'partner',
            course_name: 'courseName',
            course_completion_status: 'completed',
            course_subpartner_name: 'subpartner',
            course_certificate_link: 'certificateLink',
            course_certified_date: 'certifiedDate'
        };
        const mockResult = {}; // Replace with the expected result after saving the details
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await learnerCertificationDbController.courseRegistrationDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_course_registrations($1, $2, $3, $4, $5, $6, $7, $8, $9)',
            ['INSERT', 'user123', 'course123', 'partner', 'courseName', 'completed', 'subpartner', 'certificateLink', 'certifiedDate']
        );
        expect(result).toEqual({
            "statusCode": 200,
            "message": "Enrolled course data saved",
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
            user_id: 'user123',
            course_id: 'course123',
            course_partner_name: 'partner',
            course_name: 'courseName',
            course_completion_status: 'completed',
            course_subpartner_name: 'subpartner',
            course_certificate_link: 'certificateLink',
            course_certified_date: 'certifiedDate'
        };
        try {
            await learnerCertificationDbController.courseRegistrationDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('courseFeedbackDetails', () => {
    it('should save learner profile details and return status code 201', async () => {
        // Arrange
        const body = {
            account_login_id: 'user123',
            course_id: 'course123',
            course_partner_name: 'partner',
            course_name: 'courseName',
            course_rating: 'completed',
            course_subpartner_name: 'subpartner',
            course_feedback_comments: 'certificateLink',
        };
        const mockResult = {}; // Replace with the expected result after saving the details
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await learnerCertificationDbController.courseFeedbackDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.update_course_feedback($1, $2, $3, $4, $5, $6, $7, $8)',
            ['UPDATE', 'user123', 'course123', 'partner', 'courseName', 'completed', 'subpartner', 'certificateLink']
        );
        expect(result).toEqual({
            "statusCode": 200,
            "message": "Course feedback updated",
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
            account_login_id: 'user123',
            course_id: 'course123',
            course_partner_name: 'partner',
            course_name: 'courseName',
            course_rating: 'completed',
            course_subpartner_name: 'subpartner',
            course_feedback_comments: 'certificateLink',
        };
        try {
            await learnerCertificationDbController.courseFeedbackDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});