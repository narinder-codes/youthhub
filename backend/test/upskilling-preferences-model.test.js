const upskilllingPreferencesDbController = require('../db_models/learner/upskilling-preferences.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');
let config = require('../config/config.json');
const env = require('../config/env');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('upskilingPreferences', () => {
    it('should save learner profile details and return status code 201', async () => {
        // Arrange
        const body = {
            user_id: 'user123',
            lrn_area_of_interest: [
                { area_of_interest: 'interest1' },
                { area_of_interest: 'interest2' },
                { area_of_interest: 'interest3' }
            ],
            lrn_ongoing_education: 'ongoingEducation',
            lrn_current_field_of_work: 'currentFieldOfWork',
            lrn_learning_goal: 'learningGoal'
        };
        const mockResult = {}; // Replace with the expected result after saving the details
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await upskilllingPreferencesDbController.upskilingPreferences(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `call learning.create_update_learner_preferences($1, $2, $3, $4, $5, $6, $7, $8)`,
            ['INSERT', 'user123', 'interest1', 'interest2', 'interest3', 'ongoingEducation', 'currentFieldOfWork', 'learningGoal']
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
            user_id: 'user123',
            lrn_area_of_interest: [
                { area_of_interest: 'interest1' },
                { area_of_interest: 'interest2' },
                { area_of_interest: 'interest3' }
            ],
            lrn_ongoing_education: 'ongoingEducation',
            lrn_current_field_of_work: 'currentFieldOfWork',
            lrn_learning_goal: 'learningGoal'
        };
        try {
            await upskilllingPreferencesDbController.upskilingPreferences(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateLearningPreferences', () => {
    it('should save learner profile details and return status code 201', async () => {
        // Arrange
        const body = {
            user_id: 'user123',
            lrn_area_of_interest: [
                { area_of_interest: 'interest1' },
                { area_of_interest: 'interest2' },
                { area_of_interest: 'interest3' }
            ],
            lrn_ongoing_education: 'ongoingEducation',
            lrn_current_field_of_work: 'currentFieldOfWork',
            lrn_learning_goal: 'learningGoal'
        };
        const mockResult = {}; // Replace with the expected result after saving the details
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const result = await upskilllingPreferencesDbController.updateLearningPreferences(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `call learning.create_update_learner_preferences($1, $2, $3, $4, $5, $6, $7, $8)`,
            ['UPDATE', 'user123', 'interest1', 'interest2', 'interest3', 'ongoingEducation', 'currentFieldOfWork', 'learningGoal']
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
        const body = {
            user_id: 'user123',
            lrn_area_of_interest: [
                { area_of_interest: 'interest1' },
                { area_of_interest: 'interest2' },
                { area_of_interest: 'interest3' }
            ],
            lrn_ongoing_education: 'ongoingEducation',
            lrn_current_field_of_work: 'currentFieldOfWork',
            lrn_learning_goal: 'learningGoal'
        };
        try {
            await upskilllingPreferencesDbController.updateLearningPreferences(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getLearnerbookmarkCourses', () => {
    test('should return learner profile completion details', async () => {
        // Arrange
        const auth = 456; // Replace with appropriate user_id for testing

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
        const result = await upskilllingPreferencesDbController.getLearnerbookmarkCourses(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_learner_cource_bookmarks_vw WHERE account_login_id= $1',
            [456] // Replace with the actual user_id used for testing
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
        const result = await upskilllingPreferencesDbController.getLearnerbookmarkCourses(auth);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_learner_cource_bookmarks_vw WHERE account_login_id= $1',
            [456] // Replace with the actual user_id used for testing
        );
        expect(result).toEqual({
            "statusCode": 400,
            "message": "User details doesnot exis",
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
            await upskilllingPreferencesDbController.getLearnerbookmarkCourses(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

});


describe('getLearnerPreferences', () => {
    test('should return learner preferences when user details exist', async () => {
        // Arrange
        const userId = 'user123';

        const mockResult = {
            rows: [
                {
                    account_login_id: userId,
                    lrn_area_of_interest1: 'interest1',
                    lrn_area_of_interest2: 'interest2',
                    lrn_area_of_interest3: 'interest3',
                    lrn_ongoing_education: 'ongoingEducation',
                    lrn_current_field_of_work: 'currentFieldOfWork',
                    lrn_learning_goal: 'learningGoal'
                }
            ]
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await upskilllingPreferencesDbController.getLearnerPreferences(userId);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_preferences_vw WHERE account_login_id= $1',
            ['user123']
        );
        expect(res).toEqual({
            "statusCode": 200,
            "message": "",
            "data": {
                "user_id": "user123",
                "lrn_area_of_interest": [
                    { "area_of_interest": "interest1" },
                    { "area_of_interest": "interest2" },
                    { "area_of_interest": "interest3" }
                ],
                "lrn_ongoing_education": "ongoingEducation",
                "lrn_current_field_of_work": "currentFieldOfWork",
                "lrn_learning_goal": "learningGoal"
            }
        });
    });

    test('should return error when user details do not exist', async () => {
        // Arrange
        const userId = 'nonExistentUser';

        const mockResult = {
            rows: []
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await upskilllingPreferencesDbController.getLearnerPreferences(userId);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_profile_preferences_vw WHERE account_login_id= $1',
            ['nonExistentUser']
        );
        expect(res).toEqual({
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
            await upskilllingPreferencesDbController.getLearnerPreferences(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getLearnerCourseRegistration', () => {
    test('should return course registration details when completion status is COMPLETED', async () => {
        // Arrange
        const userId = 'user123';
        const completionStatus = 'COMPLETED';

        const mockResult = {
            rows: [
                {
                    // mock data 
                }
            ]
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await upskilllingPreferencesDbController.getLearnerCourseRegistration(userId, completionStatus);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_course_registration_vw where lrn_account_login_id= $1 and course_completion_status = $2',
            ['user123', 'COMPLETED']
        );
        expect(res).toEqual({
            "statusCode": 200,
            "message": "",
            "data": mockResult.rows
        });
    });

    test('should return course registration details when completion status is not COMPLETED', async () => {
        // Arrange
        const userId = 'user456';
        const completionStatus = 'IN_PROGRESS';

        const mockResult = {
            rows: [
                {
                    // mock data 
                }
            ]
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await upskilllingPreferencesDbController.getLearnerCourseRegistration(userId, completionStatus);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_course_registration_vw WHERE lrn_account_login_id= $1',
            ['user456']
        );
        expect(res).toEqual({
            "statusCode": 200,
            "message": "",
            "data": mockResult.rows
        });
    });

    test('should handle the case when user details do not exist', async () => {
        // Arrange
        const userId = 'nonExistentUser';
        const completionStatus = 'COMPLETED';

        const mockResult = {
            rows: []
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await upskilllingPreferencesDbController.getLearnerCourseRegistration(userId, completionStatus);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from learning.get_lrn_course_registration_vw where lrn_account_login_id= $1 and course_completion_status = $2',
            ['nonExistentUser', 'COMPLETED']
        );
        expect(res).toEqual({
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
        const completionStatus = 'COMPLETED';
        try {
            await upskilllingPreferencesDbController.getLearnerCourseRegistration(user_id, completionStatus);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('courseBookmarkDetails', () => {
    test('should create or update learner course bookmarks for a user', async () => {
        // Arrange
        const body = {
            user_id: 'user123',
            bookmark_course_id_1: 'course123',
            bookmark_course_partner_name_1: 'partner123'
        };

        const mockResult = {
            // mock result data
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await upskilllingPreferencesDbController.courseBookmarkDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_leaners_course_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)',
            ['INSERT', 'user123', 'course123', 'partner123', null, null, null, null, null, null, null, null]
        );
        expect(res).toEqual({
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
            user_id: 'user123',
            bookmark_course_id_1: 'course123',
            bookmark_course_partner_name_1: 'partner123'
        };
        try {
            await upskilllingPreferencesDbController.courseBookmarkDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateCourseBookmarkDetails', () => {
    test('should update learner course bookmarks for a user', async () => {
        // Arrange
        const body = {
            user_id: 'user123',
            bookmark_course_id_1: 'course123',
            bookmark_course_partner_name_1: 'partner123'
        };

        const mockResult = {
            // mock result data
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        // Act
        const res = await updateCourseBookmarkDetails(body);

        // Assert
        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'call learning.create_update_leaners_course_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)',
            ['UPDATE', 'user123', 'course123', 'partner123', null, null, null, null, null, null, null, null]
        );
        expect(res).toEqual({
            "statusCode": 200,
            "message": "Updated",
            "data": {}
        });
    });

    it('should handle error when user details do not exist and return an error object', async () => {
        const mockResult = {
            rowCount: 0
        };

        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const body = {
            user_id: 'user123',
            bookmark_course_id_1: 'course123',
            bookmark_course_partner_name_1: 'partner123'
        };

        const res = await updateCourseBookmarkDetails(body);

        expect(res).toEqual({
            "statusCode": 400,
            "message": "User details doesnot exist in DB",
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
            bookmark_course_id_1: 'course123',
            bookmark_course_partner_name_1: 'partner123'
        };
        try {
            await upskilllingPreferencesDbController.updateCourseBookmarkDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});