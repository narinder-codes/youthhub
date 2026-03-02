const cvBuildingDbController = require('../db_models/jobseeker/cv-building.model');
const dbConnection = require('../db_models/db');
const { Client } = require('pg');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});


describe('getEducationDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await cvBuildingDbController.getEducationDetails(user_id);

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
        const result = await cvBuildingDbController.getEducationDetails(user_id);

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
            await cvBuildingDbController.getEducationDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getExperienceDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await cvBuildingDbController.getExperienceDetails(user_id);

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
        const result = await cvBuildingDbController.getExperienceDetails(user_id);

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
            await cvBuildingDbController.getExperienceDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('getJobseekerResumeDetails', () => {
    it('should return employer about company details when user details exist', async () => {
        const mockResult = { rows: [{ company_name: 'Example Company', location: 'Example Location' }] };
        dbConnection.getClient().query.mockResolvedValue(mockResult);

        const user_id = 'user_id_example';
        const result = await cvBuildingDbController.getJobseekerResumeDetails(user_id);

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
        const result = await cvBuildingDbController.getJobseekerResumeDetails(user_id);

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
            await cvBuildingDbController.getJobseekerResumeDetails(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});


describe('educationDetails', () => {
    it('should create or update job seeker education in the database', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            education: [
                {
                    school: 'Sample School',
                    field_of_study: 'Computer Science',
                    start_date: '2015-09-01',
                    end_date: '2019-06-01',
                    city: 'Sample City',
                    percentage_range: '90-100'
                },
                {
                    school: 'Another School',
                    field_of_study: 'Mathematics',
                    year_of_passing: '2010',
                    city: 'Another City',
                    percentage_range: '80-90'
                }
            ]
        };

        await cvBuildingDbController.educationDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_education($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', 'sample_user_id', 'Sample School', 'Computer Science', '2015-09-01', '2019-06-01', '', 'Sample City', '', '90-100']);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_education($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', 'sample_user_id', 'Another School', 'Mathematics', '2010', '2010', '', 'Another City', '', '80-90']);
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            education: [
                {
                    school: 'Sample School',
                    field_of_study: 'Computer Science',
                    start_date: '2015-09-01',
                    end_date: '2019-06-01',
                    city: 'Sample City',
                    percentage_range: '90-100'
                }
            ]
        };

        try {
            await cvBuildingDbController.educationDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateEducationDetails', () => {
    it('should update job seeker education details in the database', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            education: [
                {
                    school: 'Sample School',
                    field_of_study: 'Computer Science',
                    start_date: '2015-09-01',
                    end_date: '2019-06-01',
                },
                {
                    school: 'Another School',
                    field_of_study: 'Mathematics',
                    year_of_passing: '2010',
                    city: 'Another City',
                }
            ]
        };

        await cvBuildingDbController.updateEducationDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_education($1, $2, $3, $4, $5, $6)`, ['UPDATE', 'sample_user_id', 'Sample School', 'Computer Science', '2015-09-01', '2019-06-01']);
        // expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_education($1, $2, $3, $4, $5, $6)`, ['UPDATE', 'sample_user_id', 'Another School', 'Mathematics', '2010', '2010']);
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            education: [
                {
                    school: 'Sample School',
                    field_of_study: 'Computer Science',
                    start_date: '2015-09-01',
                    end_date: '2019-06-01',
                }
            ]
        };

        try {
            await cvBuildingDbController.updateEducationDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});

describe('updateJobseekerResumeDetails', () => {
    it('should update job seeker resume details in the database', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            career_objective: 'Sample career objective',
            dont_show_my_profile_to_current_employer: false,
            receive_email_updates: true,
            profile_visible_to_others: true,
        };

        const mockData = {
            rows: [
                {
                    resume_url: 'sample_resume_url',
                    profile_photo_url: 'sample_photo_url',
                    yuwaah_resume_url: 'sample_yuwaah_resume_url',
                }
            ]
        };
        mockClient.query.mockReturnValueOnce(mockData);
        mockClient.query.mockReturnValueOnce({ rowCount: 1 });

        await cvBuildingDbController.updateJobseekerResumeDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2);
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`, ['sample_user_id']);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6,$7,$8,$9)`, ['UPDATE', 'sample_user_id', 'Sample career objective', 'sample_resume_url', false, true, 'sample_photo_url', 'sample_yuwaah_resume_url', true]);
    });

    it('should handle error when user details do not exist in the database', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            career_objective: 'Sample career objective',
            dont_show_my_profile_to_current_employer: false,
            receive_email_updates: true,
            profile_visible_to_others: true,
        };

        try {
            await cvBuildingDbController.updateJobseekerResumeDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
        }
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            career_objective: 'Sample career objective',
            dont_show_my_profile_to_current_employer: false,
            receive_email_updates: true,
            profile_visible_to_others: true,
        };

        try {
            await cvBuildingDbController.updateJobseekerResumeDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
});


describe('getBlobURLCV', () => {

    it('should return the blob URL of the job seeker\'s resume', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';
        const mockData = {
            rows: [
                {
                    yuwaah_resume_url: 'sample_blob_url'
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const result = await cvBuildingDbController.getBlobURLCV(user_id);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`SELECT yuwaah_resume_url FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, ['sample_user_id']);
        expect(result).toEqual('sample_blob_url');
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';

        try {
            await cvBuildingDbController.getBlobURLCV(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

})

describe('experienceDetails', () => {

    it('should create or update job seeker experience details', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            experiences: [
                {
                    job_title: 'Sample job title',
                    company_name: 'Sample company',
                    start_date: '2020-01-01',
                    end_date: '2021-01-01',
                    responsibilities: 'Sample responsibilities'
                }
            ]
        };

        const mockData = {
            rowCount: 1
        };
        mockClient.query.mockReturnValue(mockData);

        const result = await cvBuildingDbController.experienceDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(1); // One for each experience and one for the else block
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6, $7)`, ['INSERT', 'sample_user_id', 'Sample company', 'Sample job title', 'Sample responsibilities', '2020-01-01', '2021-01-01']);
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });

    it('should handle case where no experiences are provided', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            experiences: []
        };

        const mockData = {
            rowCount: 1
        };
        mockClient.query.mockReturnValue(mockData);

        const result = await cvBuildingDbController.experienceDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(1); // One for the if block
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6, $7)`, ['INSERT', 'sample_user_id', null, null, null, null, null]);
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            experiences: [
                {
                    job_title: 'Sample job title',
                    company_name: 'Sample company',
                    start_date: '2020-01-01',
                    end_date: '2021-01-01',
                    responsibilities: 'Sample responsibilities'
                }
            ]
        };

        try {
            await cvBuildingDbController.experienceDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

})

describe('updateExperienceDetails', () => {

    it('should update job seeker experience details', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            experiences: [
                {
                    job_title: 'Sample job title',
                    company_name: 'Sample company',
                    start_date: '2020-01-01',
                    end_date: '2021-01-01',
                    responsibility: 'Sample responsibilities'
                }
            ]
        };

        const mockData = {
            rows: [
                {
                    account_login_id: 'sample_user_id'
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const result = await cvBuildingDbController.updateExperienceDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2); // One for SELECT and one for UPDATE
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_experience_vw WHERE (account_login_id= $1) and ((company_name= $2) or (performed_job_role = $3))`, ['sample_user_id', 'Sample company', 'Sample job title']);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6)`, ['UPDATE', 'sample_user_id', 'Sample company', 'Sample job title', '2020-01-01', '2021-01-01']);
        expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });

    it('should insert new job seeker experience details', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            experiences: [
                {
                    job_title: 'Sample job title',
                    company_name: 'Sample company',
                    start_date: '2020-01-01',
                    end_date: '2021-01-01',
                    responsibility: 'Sample responsibilities'
                }
            ]
        };

        const mockData = {
            rows: []
        };
        mockClient.query.mockReturnValue(mockData);

        const result = await cvBuildingDbController.updateExperienceDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2); // One for INSERT
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6)`, ['INSERT', 'sample_user_id', 'Sample company', 'Sample job title', '2020-01-01', '2021-01-01']);
        expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            experiences: [
                {
                    job_title: 'Sample job title',
                    company_name: 'Sample company',
                    start_date: '2020-01-01',
                    end_date: '2021-01-01',
                    responsibilities: 'Sample responsibilities'
                }
            ]
        };

        try {
            await cvBuildingDbController.updateExperienceDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
})

describe('jobseekerResumeDetails', () => {

    it('should create job seeker resume details', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            career_objective: 'Sample career objective',
            dont_show_my_profile_to_current_employer: true,
            receive_email_updates: true,
            profile_visible_to_others: true
        };

        const mockData = {
            rows: [
                {
                    resume_url: 'sample_resume_url',
                    profile_photo_url: 'sample_profile_photo_url',
                    yuwaah_resume_url: 'sample_yuwaah_resume_url'
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const result = await cvBuildingDbController.jobseekerResumeDetails(body);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2); // One for INSERT
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6,$7,$8,$9)`, ['INSERT', 'sample_user_id', 'Sample career objective', 'sample_resume_url', true, true, 'sample_profile_photo_url', 'sample_yuwaah_resume_url', true]);
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });


    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const body = {
            user_id: 'sample_user_id',
            career_objective: 'Sample career objective',
            dont_show_my_profile_to_current_employer: true,
            receive_email_updates: true,
            profile_visible_to_others: true
        };

        try {
            await cvBuildingDbController.jobseekerResumeDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('deleteBlobURLCV', () => {

    it('should delete blob URL CV', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const mockData = {
            rows: [
                {
                    career_objective: 'Sample career objective',
                    resume_url: 'sample_resume_url',
                    dont_show_my_profile_to_current_employer: true,
                    receive_email_updates: true,
                    profile_photo_url: 'sample_profile_photo_url',
                    profile_visible_to_others: true
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        const result = await cvBuildingDbController.deleteBlobURLCV(user_id, file);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2); // One for UPDATE
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', 'sample_user_id', 'Sample career objective', 'sample_resume_url', true, true, 'sample_profile_photo_url', null, true]);
        expect(result).toEqual({ "statusCode": 200, "message": "URL deleted" });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        try {
            await cvBuildingDbController.deleteBlobURLCV(user_id, file);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });

})

describe('createResumeURL', () => {

    it('should create resume URL', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const mockData = {
            rows: [
                {
                    career_objective: 'Sample career objective',
                    resume_url: 'sample_resume_url',
                    dont_show_my_profile_to_current_employer: true,
                    receive_email_updates: true,
                    profile_photo_url: 'sample_profile_photo_url',
                    profile_visible_to_others: true
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        const result = await cvBuildingDbController.createResumeURL(user_id, file);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2); // One for UPDATE
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', 'sample_user_id', 'Sample career objective', 'sample_resume_url', true, true, 'sample_profile_photo_url', 'sample_file', true]);
        expect(result).toEqual({ "statusCode": 200, "message": "Resume URL uploaded successfully", "data": { "URL": 'sample_file' } });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        try {
            await cvBuildingDbController.createResumeURL(user_id, file);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });

})

describe('blobURLforImage', () => {

    it('should create blob URL for image', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const mockData = {
            rows: [
                {
                    career_objective: 'Sample career objective',
                    resume_url: 'sample_resume_url',
                    dont_show_my_profile_to_current_employer: true,
                    receive_email_updates: true,
                    yuwaah_resume_url: 'sample_yuwaah_resume_url',
                    profile_visible_to_others: true
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        const result = await cvBuildingDbController.blobURLforImage(user_id, file);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2); // One for UPDATE
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', 'sample_user_id', 'Sample career objective', 'sample_resume_url', true, true, 'sample_file', 'sample_yuwaah_resume_url', true]);
        expect(result).toEqual({ "statusCode": 200, "message": "Profile image URL uploaded successfully", "data": { "URL": 'sample_file' } });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        try {
            await cvBuildingDbController.blobURLforImage(user_id, file);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
})

describe('getBlobURLImage', () => {

    it('should get blob URL for image', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const mockData = {
            rows: [
                {
                    profile_photo_url: 'sample_profile_photo_url'
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);

        const user_id = 'sample_user_id';

        const result = await cvBuildingDbController.getBlobURLImage(user_id);

        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(1);
        expect(mockClient.query).toHaveBeenCalledWith(`SELECT profile_photo_url FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, ['sample_user_id']);
        expect(result).toEqual('sample_profile_photo_url');
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';

        try {
            await cvBuildingDbController.getBlobURLImage(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
})

describe('deleteBlobURLImage', () => {
 
    it('should delete blob URL for image', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const mockData = {
            rows: [
                {
                    career_objective: 'sample_career_objective',
                    resume_url: 'sample_resume_url',
                    dont_show_my_profile_to_current_employer: false,
                    receive_email_updates: true,
                    yuwaah_resume_url: 'sample_yuwaah_resume_url',
                    profile_visible_to_others: true
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);
    
        const user_id = 'sample_user_id';
        const file = 'sample_file';
    
        const result = await cvBuildingDbController.deleteBlobURLImage(user_id, file);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(1);
        expect(mockClient.query).toHaveBeenCalledWith(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, ['sample_user_id']);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', 'sample_user_id', null, null, false, false, null, null, false]);
        expect(result).toEqual({ "statusCode": 200, "message": "URL deleted" });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        try {
            await cvBuildingDbController.deleteBlobURLImage(user_id, file);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error' });
        }
    });
})

describe('blobURLforCV', () => {

    it('should upload resume URL successfully', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const mockData = {
            rows: [
                {
                    career_objective: 'sample_career_objective',
                    dont_show_my_profile_to_current_employer: false,
                    receive_email_updates: true,
                    profile_photo_url: 'sample_profile_photo_url',
                    yuwaah_resume_url: 'sample_yuwaah_resume_url',
                    profile_visible_to_others: true
                }
            ]
        };
        mockClient.query.mockReturnValue(mockData);
    
        const user_id = 'sample_user_id';
        const file = 'sample_file';
    
        const result = await cvBuildingDbController.blobURLforCV(user_id, file);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2);
        expect(mockClient.query).toHaveBeenCalledWith(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, ['sample_user_id']);
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, ['UPDATE', 'sample_user_id', 'sample_career_objective', 'sample_file', false, true, 'sample_profile_photo_url', 'sample_yuwaah_resume_url', true]);
        expect(result).toEqual({ "statusCode": 200, "message": "Resume URL uploaded successfully", "data": { "URL": "sample_file" } });
    });
    
    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);

        const user_id = 'sample_user_id';
        const file = 'sample_file';

        try {
            await cvBuildingDbController.blobURLforCV(user_id, file);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})