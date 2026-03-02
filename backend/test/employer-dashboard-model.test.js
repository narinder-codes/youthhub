const employerDashboard = require('../db_models/employer/employer-dashboard.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');
const schema = require('../db_models/employer/schema');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

jest.mock('../db_models/employer/schema', () => ({
    additionalInfoSchema: jest.fn(),
    skillsSchema: jest.fn(),
  }));

describe('employerDashboard getEmployerDashboardCountDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardCountDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardCountDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_vw WHERE employer_id= $1`,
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
            await employerDashboard.getEmployerDashboardCountDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getEmployerDashboardApplicantsDetails', () => {
    it('should return job details for a valid employer and job ID', async () => {
        const user_id = 'validUserId';
        const job_id = 'validJobId';
        const mockQuery = jest.fn().mockReturnValueOnce({ rows: [{ /* mock job details */ }] });
        dbConnection.getClient().query.mockImplementationOnce(mockQuery);

        const auth = { user_id, job_id };
        const result = await employerDashboard.getEmployerDashboardApplicantsDetails(auth);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_applicants_vw WHERE employer_id= $1 and job_id=$2',
            [user_id, job_id],
        );
        expect(result).toEqual({ statusCode: 200, message: '', data: [{ /* mock job details */ }] });
    });

    it('should return error for non-existent job ID', async () => {
        const user_id = 'validUserId';
        const job_id = 'nonExistentJobId';
        const mockQuery = jest.fn().mockReturnValueOnce({ rows: [] });
        dbConnection.getClient().query.mockImplementationOnce(mockQuery);

        const auth = { user_id, job_id };
        const result = await employerDashboard.getEmployerDashboardApplicantsDetails(auth);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            'select * from public.get_applicants_vw WHERE employer_id= $1 and job_id=$2',
            [user_id, job_id],
        );
        expect(result).toEqual({ statusCode: 400, message: 'User details doesnot exist', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'validUserId',
            job_id: 'validJobId'
        };

        try {
            await employerDashboard.getEmployerDashboardApplicantsDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardOpenPositionDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardOpenPositionDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardOpenPositionDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1`,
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
            await employerDashboard.getEmployerDashboardOpenPositionDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardApplicationsDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardApplicationsDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and no_of_applications > 0`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardApplicationsDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and no_of_applications > 0`,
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
            await employerDashboard.getEmployerDashboardApplicationsDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardApplicationsDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardApplicationsDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and no_of_applications > 0`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardApplicationsDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and no_of_applications > 0`,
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
            await employerDashboard.getEmployerDashboardApplicationsDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardTotalViewsDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardTotalViewsDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and total_views > 0`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardTotalViewsDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and total_views > 0`,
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
            await employerDashboard.getEmployerDashboardTotalViewsDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardTotalHiresDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardTotalHiresDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and total_hires > 0`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardTotalHiresDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_employer_dashboard_count_details_by_job_vw WHERE employer_id= $1 and total_hires > 0`,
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
            await employerDashboard.getEmployerDashboardTotalHiresDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardJobseekerViewedDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardJobseekerViewedDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_views_by_job_seeker_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardJobseekerViewedDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_views_by_job_seeker_vw WHERE employer_id= $1`,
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
            await employerDashboard.getEmployerDashboardJobseekerViewedDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getEmployerDashboardJobseekerHiredDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardJobseekerHiredDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_hires_by_job_seeker_vw WHERE employer_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getEmployerDashboardJobseekerHiredDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_hires_by_job_seeker_vw WHERE employer_id= $1`,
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
            await employerDashboard.getEmployerDashboardJobseekerHiredDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getJobseekerProfileDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerProfileDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerProfileDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_profile_vw WHERE account_login_id= $1`,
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
            await employerDashboard.getJobseekerProfileDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getJobseekerEducationDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerEducationDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_education_vw WHERE account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerEducationDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_education_vw WHERE account_login_id= $1`,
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
            await employerDashboard.getJobseekerEducationDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getJobseekerExperienceDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerExperienceDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_experience_vw WHERE account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerExperienceDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_experience_vw WHERE account_login_id= $1`,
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
            await employerDashboard.getJobseekerExperienceDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe(' getJobseekerResumeDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = {
            rows: [{
                employer_id: 343445,
                open_positions: 12,
                no_of_positions: 12,
                total_views: 2,
                total_hires: 2
            }]
        };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerResumeDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`,
            [user_id]
        );
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": mockResult.rows });
    });

    it('should return user details does not exist message when result rows length is 0', async () => {
        const mockResult = { rows: [] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await employerDashboard.getJobseekerResumeDetails(user_id);

        expect(dbConnection.getClient().query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`,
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
            await employerDashboard.getJobseekerResumeDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getJobseekerAdditionalInfo', () => {
    it('should return job seeker additional info if user exists', async () => {
      const mockData = 'mockUserId';
      const mockResult = { rows: [{ /* mock data */ }] };
      const mockFinalResult = { /* mock data */ };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
      schema.additionalInfoSchema.mockReturnValueOnce(mockFinalResult);
  
      const result = await employerDashboard.getJobseekerAdditionalInfo(mockData);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from public.get_job_seeker_additional_info_vw WHERE account_login_id= $1',
        [mockData],
      );
      expect(schema.additionalInfoSchema).toHaveBeenCalledWith(mockResult.rows);
      expect(result).toEqual({ statusCode: 200, message: '', data: mockFinalResult });
    });
  
    it('should return error message if user details do not exist', async () => {
      const mockData = 'mockUserId';
      const mockResult = { rows: [] };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
  
      const result = await employerDashboard.getJobseekerAdditionalInfo(mockData);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from public.get_job_seeker_additional_info_vw WHERE account_login_id= $1',
        [mockData],
      );
      expect(result).toEqual({ statusCode: 400, message: 'User details doesnot exist', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';
        try {
            await employerDashboard.getJobseekerAdditionalInfo(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
  });

  describe('getJobseekerSkills', () => {
    it('should return job seeker additional info if user exists', async () => {
      const mockData = 'mockUserId';
      const mockResult = { rows: [{ /* mock data */ }] };
      const mockFinalResult = { /* mock data */ };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
      schema.skillsSchema.mockReturnValueOnce(mockFinalResult);
  
      const result = await employerDashboard.getJobseekerSkills(mockData);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from public.get_job_seeker_preferences_vw WHERE account_login_id= $1',
        [mockData],
      );
      expect(schema.skillsSchema).toHaveBeenCalledWith(mockResult.rows);
      expect(result).toEqual({ statusCode: 200, message: '', data: mockFinalResult });
    });
  
    it('should return error message if user details do not exist', async () => {
      const mockData = 'mockUserId';
      const mockResult = { rows: [] };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
  
      const result = await employerDashboard.getJobseekerSkills(mockData);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from public.get_job_seeker_preferences_vw WHERE account_login_id= $1',
        [mockData],
      );
      expect(result).toEqual({ statusCode: 400, message: 'User details doesnot exist', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const user_id = 'user_id_example';
        try {
            await employerDashboard.getJobseekerSkills(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
  });

  describe('employerDashboardJobStatus', () => {
    it('should update job seeker application status and return status code 200', async () => {
      const mockData = {
        job_source: 'mockJobSource',
        user_name: 'mockUserName',
        email_id: 'mockEmail',
        mobile_no: 'mockMobileNo',
        date_of_birth: 'mockDateOfBirth',
        job_number: 'mockJobNumber',
        employer_id: 'mockEmployerId',
        current_application_status: 'Applied',
      };
      const mockResult = { /* mock data */ };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
  
      const result = await employerDashboard.employerDashboardJobStatus(mockData);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'call public.update_job_seeker_application_status_from_partner($1, $2, $3, $4, $5, $6, $7, $8, $9)',
        ['UPDATE', mockData.job_source, mockData.user_name, mockData.email_id, mockData.mobile_no, mockData.date_of_birth, mockData.job_number, mockData.employer_id, mockData.current_application_status],
      );
      expect(result).toEqual({ statusCode: 200, message: 'Updated', data: {} });
    });
  
    it('should return error message for invalid application status', async () => {
      const mockData = {
        job_source: 'mockJobSource',
        user_name: 'mockUserName',
        email_id: 'mockEmail',
        mobile_no: 'mockMobileNo',
        date_of_birth: 'mockDateOfBirth',
        job_number: 'mockJobNumber',
        employer_id: 'mockEmployerId',
        current_application_status: 'InvalidStatus',
      };
  
      const result = employerDashboard.employerDashboardJobStatus(mockData);
  
      expect(result).toEqual({ statusCode: 400, message: `Invalid Application status for JobId ${mockData.job_number}` });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockData = {
            job_source: 'mockJobSource',
            user_name: 'mockUserName',
            email_id: 'mockEmail',
            mobile_no: 'mockMobileNo',
            date_of_birth: 'mockDateOfBirth',
            job_number: 'mockJobNumber',
            employer_id: 'mockEmployerId',
            current_application_status: 'InvalidStatus',
          };
        try {
            await employerDashboard.employerDashboardJobStatus(mockData);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
  });

  describe('getEmployerDashboardJobStatus', () => {
    it('should return job seeker application status and return status code 200', async () => {
      const mockData = {
        jobseeker_id: 'mockJobseekerId',
        job_id: 'mockJobId',
        user_id: 'mockEmployerId',
      };
      const mockResult = { rows: [{ /* mock data */ }] };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
  
      const result = await employerDashboard.getEmployerDashboardJobStatus(mockData);
  
      expect(dbConnection.getClient().query).toHaveBeenCalledWith(
        'select * from public.get_job_seeker_applications_vw where user_id=$1 and job_id=$2 and employer_id=$3',
        [mockData.jobseeker_id, mockData.job_id, mockData.user_id],
      );
      expect(result).toEqual({ statusCode: 200, message: '', data: mockResult.rows[0] });
    });
  
    it('should return error message for non-existent job id', async () => {
      const mockData = {
        jobseeker_id: 'mockJobseekerId',
        job_id: 'nonExistentJobId',
        user_id: 'mockEmployerId',
      };
      const mockResult = { rows: [] };
      dbConnection.getClient().query.mockResolvedValueOnce(mockResult);
  
      const result = await employerDashboard.getEmployerDashboardJobStatus(mockData);
  
      expect(result).toEqual({ statusCode: 400, message: 'Job_id does not exist', data: {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockQuery = jest.fn().mockRejectedValue('mocked_error');
        const mockClient = {
            query: mockQuery,
        };
        dbConnection.getClient.mockReturnValue(mockClient);
        const mockData = {
            jobseeker_id: 'mockJobseekerId',
            job_id: 'nonExistentJobId',
            user_id: 'mockEmployerId',
          };
        try {
            await employerDashboard.getEmployerDashboardJobStatus(mockData);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
  });