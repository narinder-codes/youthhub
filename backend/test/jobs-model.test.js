const jobsDbController = require('../db_models/jobseeker/jobs.model');
const dbConnection = require('../db_models/db');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('bookmarkDetails', () => {

    it('should create job seeker bookmarks successfully', async () => {
        const mockClient = {
            query: jest.fn(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: '1234567890',
            bookmark_job1: 'sample_job_1',
            bookmark_job2: 'sample_job_2',
            bookmark_job3: 'sample_job_3',
            bookmark_job4: 'sample_job_4',
            bookmark_job5: 'sample_job_5'
        };
    
        await jobsDbController.bookmarkDetails(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_bookmarks($1, $2, $3, $4, $5, $6, $7)`, ['INSERT', 'sample_user_id', 'sample_job_1', 'sample_job_2', 'sample_job_3', 'sample_job_4', 'sample_job_5']);
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            bookmark_job1: 'sample_job_1',
            bookmark_job2: 'sample_job_2',
            bookmark_job3: 'sample_job_3',
            bookmark_job4: 'sample_job_4',
            bookmark_job5: 'sample_job_5'
        };
    
        try {
            await jobsDbController.bookmarkDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('updatebookmarkDetails',()=>{
    it('should update job seeker bookmarks successfully', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            bookmark_job1: 'sample_job_1',
            bookmark_job2: 'sample_job_2',
            bookmark_job3: 'sample_job_3',
            bookmark_job4: 'sample_job_4',
            bookmark_job5: 'sample_job_5'
        };
    
        const result = await jobsDbController.updateBookmarkDetails(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_bookmarks($1, $2, $3, $4, $5, $6, $7)`, ['UPDATE', 'sample_user_id', 'sample_job_1', 'sample_job_2', 'sample_job_3', 'sample_job_4', 'sample_job_5']);
        expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });
    
    it('should handle non-existent user details and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            bookmark_job1: 'sample_job_1',
            bookmark_job2: 'sample_job_2',
            bookmark_job3: 'sample_job_3',
            bookmark_job4: 'sample_job_4',
            bookmark_job5: 'sample_job_5'
        };
    
        const result = await jobsDbController.updateBookmarkDetails(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalled();
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });
    
    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            bookmark_job1: 'sample_job_1',
            bookmark_job2: 'sample_job_2',
            bookmark_job3: 'sample_job_3',
            bookmark_job4: 'sample_job_4',
            bookmark_job5: 'sample_job_5'
        };
    
        try {
            await jobsDbController.updateBookmarkDetails(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error'});
        }
    });

})

describe('appliedJobs', () => {

    it('should create job seeker applications successfully', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            jobs: [
                { job_id: 'sample_job_id_1', employer_id: 'sample_employer_id_1', status_of_job: 'applied' },
                { job_id: 'sample_job_id_2', employer_id: 'sample_employer_id_2', status_of_job: 'applied' }
            ]
        };
    
        const result = await jobsDbController.appliedJobs(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledTimes(2);
        expect(mockClient.query).toHaveBeenNthCalledWith(1, `call public.create_update_job_seeker_applications($1, $2, $3, $4, $5)`, ['INSERT', 'sample_user_id', 'sample_job_id_1', 'sample_employer_id_1', 'applied']);
        expect(mockClient.query).toHaveBeenNthCalledWith(2, `call public.create_update_job_seeker_applications($1, $2, $3, $4, $5)`, ['INSERT', 'sample_user_id', 'sample_job_id_2', 'sample_employer_id_2', 'applied']);
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            jobs: [
                { job_id: 'sample_job_id_1', employer_id: 'sample_employer_id_1', status_of_job: 'applied' }
            ]
        };
    
        try {
            await jobsDbController.appliedJobs(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });

})

describe('updateAppliedJobs', () => {

    it('should update job seeker applications successfully', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValueOnce({ rows: [{ job_id: 'sample_job_id_1' }] }).mockReturnValue(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            jobs: [
                { job_id: 'sample_job_id_1', employer_id: 'sample_employer_id_1', status_of_job: 'applied' }
            ]
        };
    
        const result = await jobsDbController.updateAppliedJobs(body);
    
        expect(dbConnection.getClient).toHaveBeenCalledTimes(10); // Two select and one update/insert
        expect(mockClient.query).toHaveBeenNthCalledWith(1, `select job_id from public.get_job_seeker_applications_vw WHERE user_id= $1 and job_id= $2`, ['sample_user_id', 'sample_job_id_1']);
        expect(mockClient.query).toHaveBeenNthCalledWith(2, `call public.create_update_job_seeker_applications($1, $2, $3, $4, $5)`, ['UPDATE', 'sample_user_id', 'sample_job_id_1', 'sample_employer_id_1', 'applied']);
        expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });
    

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            jobs: [
                { job_id: 'sample_job_id_1', employer_id: 'sample_employer_id_1', status_of_job: 'applied' }
            ]
        };
    
        try {
            await jobsDbController.updateAppliedJobs(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('reportJobs', () => {

    it('should create job grievances successfully', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue(),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            jobs: [
                { job_id: 'sample_job_id_1', report_description: 'Sample grievance for job 1' },
                { job_id: 'sample_job_id_2', report_description: 'Sample grievance for job 2' }
            ]
        };
    
        const result = await jobsDbController.reportJobs(body);
    
        expect(dbConnection.getClient).toHaveBeenCalledTimes(13); // Two insert queries
        expect(mockClient.query).toHaveBeenNthCalledWith(1, `call public.create_update_job_grievance($1, $2, $3, $4)`, ['INSERT', 'sample_user_id', 'sample_job_id_1', 'Sample grievance for job 1']);
        expect(mockClient.query).toHaveBeenNthCalledWith(2, `call public.create_update_job_grievance($1, $2, $3, $4)`, ['INSERT', 'sample_user_id', 'sample_job_id_2', 'Sample grievance for job 2']);
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });
    
    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            jobs: [
                { job_id: 'sample_job_id_1', report_description: 'Sample grievance for job 1' },
                { job_id: 'sample_job_id_2', report_description: 'Sample grievance for job 2' }
            ]
        };
    
        try {
            await jobsDbController.reportJobs(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('filter', () => {

    it('should create job seeker bookmark filter successfully', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }), // Assuming one row was affected
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            search_criteria1: 'sample_search_criteria1',
            search_criteria2: 'sample_search_criteria2',
            search_criteria3: 'sample_search_criteria3',
            search_criteria4: 'sample_search_criteria4',
            search_criteria5: 'sample_search_criteria5',
            filter1: { key: 'value' },
            filter2: 'sample_filter2',
            filter3: 'sample_filter3',
            filter4: 'sample_filter4',
            filter5: 'sample_filter5',
            bookmark_job1: 'sample_bookmark_job1',
            bookmark_job2: 'sample_bookmark_job2',
            bookmark_job3: 'sample_bookmark_job3',
            bookmark_job4: 'sample_bookmark_job4',
            bookmark_job5: 'sample_bookmark_job5',
        };
    
        const result = await jobsDbController.filter(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_bookmark_filter($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`, ['INSERT', 'sample_user_id', 'sample_search_criteria1', 'sample_search_criteria2', 'sample_search_criteria3', 'sample_search_criteria4', 'sample_search_criteria5', '{"key":"value"}', 'sample_filter2', 'sample_filter3', 'sample_filter4', 'sample_filter5', 'sample_bookmark_job1', 'sample_bookmark_job2', 'sample_bookmark_job3', 'sample_bookmark_job4', 'sample_bookmark_job5']);
        expect(result).toEqual({ "statusCode": 201, "message": "Created", "data": {} });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }), // Assuming no rows were affected
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            search_criteria1: 'sample_search_criteria1',
            search_criteria2: 'sample_search_criteria2',
            search_criteria3: 'sample_search_criteria3',
            search_criteria4: 'sample_search_criteria4',
            search_criteria5: 'sample_search_criteria5',
            filter1: { key: 'value' },
            filter2: 'sample_filter2',
            filter3: 'sample_filter3',
            filter4: 'sample_filter4',
            filter5: 'sample_filter5',
            bookmark_job1: 'sample_bookmark_job1',
            bookmark_job2: 'sample_bookmark_job2',
            bookmark_job3: 'sample_bookmark_job3',
            bookmark_job4: 'sample_bookmark_job4',
            bookmark_job5: 'sample_bookmark_job5',
        };
    
        const result = await jobsDbController.filter(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalled();
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            search_criteria1: 'sample_search_criteria1',
            search_criteria2: 'sample_search_criteria2',
            search_criteria3: 'sample_search_criteria3',
            search_criteria4: 'sample_search_criteria4',
            search_criteria5: 'sample_search_criteria5',
            filter1: { key: 'value' },
            filter2: 'sample_filter2',
            filter3: 'sample_filter3',
            filter4: 'sample_filter4',
            filter5: 'sample_filter5',
            bookmark_job1: 'sample_bookmark_job1',
            bookmark_job2: 'sample_bookmark_job2',
            bookmark_job3: 'sample_bookmark_job3',
            bookmark_job4: 'sample_bookmark_job4',
            bookmark_job5: 'sample_bookmark_job5',
        };
    
        try {
            await jobsDbController.filter(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('updateFilter', () => {

    it('should create job seeker bookmark filter successfully', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }), // Assuming one row was affected
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            search_criteria1: 'sample_search_criteria1',
            search_criteria2: 'sample_search_criteria2',
            search_criteria3: 'sample_search_criteria3',
            search_criteria4: 'sample_search_criteria4',
            search_criteria5: 'sample_search_criteria5',
            filter1: { key: 'value' },
            filter2: 'sample_filter2',
            filter3: 'sample_filter3',
            filter4: 'sample_filter4',
            filter5: 'sample_filter5',
            bookmark_job1: 'sample_bookmark_job1',
            bookmark_job2: 'sample_bookmark_job2',
            bookmark_job3: 'sample_bookmark_job3',
            bookmark_job4: 'sample_bookmark_job4',
            bookmark_job5: 'sample_bookmark_job5',
        };
    
        const result = await jobsDbController.updateFilter(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_seeker_bookmark_filter($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`, ['UPDATE', 'sample_user_id', 'sample_search_criteria1', 'sample_search_criteria2', 'sample_search_criteria3', 'sample_search_criteria4', 'sample_search_criteria5', '{"key":"value"}', 'sample_filter2', 'sample_filter3', 'sample_filter4', 'sample_filter5', 'sample_bookmark_job1', 'sample_bookmark_job2', 'sample_bookmark_job3', 'sample_bookmark_job4', 'sample_bookmark_job5']);
        expect(result).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }), // Assuming no rows were affected
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            search_criteria1: 'sample_search_criteria1',
            search_criteria2: 'sample_search_criteria2',
            search_criteria3: 'sample_search_criteria3',
            search_criteria4: 'sample_search_criteria4',
            search_criteria5: 'sample_search_criteria5',
            filter1: { key: 'value' },
            filter2: 'sample_filter2',
            filter3: 'sample_filter3',
            filter4: 'sample_filter4',
            filter5: 'sample_filter5',
            bookmark_job1: 'sample_bookmark_job1',
            bookmark_job2: 'sample_bookmark_job2',
            bookmark_job3: 'sample_bookmark_job3',
            bookmark_job4: 'sample_bookmark_job4',
            bookmark_job5: 'sample_bookmark_job5',
        };
    
        const result = await jobsDbController.updateFilter(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalled();
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 'sample_user_id',
            search_criteria1: 'sample_search_criteria1',
            search_criteria2: 'sample_search_criteria2',
            search_criteria3: 'sample_search_criteria3',
            search_criteria4: 'sample_search_criteria4',
            search_criteria5: 'sample_search_criteria5',
            filter1: { key: 'value' },
            filter2: 'sample_filter2',
            filter3: 'sample_filter3',
            filter4: 'sample_filter4',
            filter5: 'sample_filter5',
            bookmark_job1: 'sample_bookmark_job1',
            bookmark_job2: 'sample_bookmark_job2',
            bookmark_job3: 'sample_bookmark_job3',
            bookmark_job4: 'sample_bookmark_job4',
            bookmark_job5: 'sample_bookmark_job5',
        };
    
        try {
            await jobsDbController.updateFilter(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getJobsByJobId', () => {

    it('should return job details for given job IDs', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ job_id: 1, title: 'Job 1' }, { job_id: 2, title: 'Job 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            job_id: [1, 2],
        };
    
        const result = await jobsDbController.getJobsByJobId(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_master_vw WHERE job_id in (1,2)`);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ job_id: 1, title: 'Job 1' }, { job_id: 2, title: 'Job 2' }] });
    });
    
    it('should handle case where job IDs are not present and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            job_id: [3, 4],
        };
    
        const result = await jobsDbController.getJobsByJobId(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_master_vw WHERE job_id in (3,4)`);
        expect(result).toEqual({ "statusCode": 400, "message": "JobId is not present in DB", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            job_id: [1, 2],
        };
    
        try {
            await jobsDbController.getJobsByJobId(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('deletePostedJob',()=>{
    it('should delete the posted job and return a 200 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 123,
            job_id: 456,
            job_source: 'internal',
        };
    
        const result = await jobsDbController.deletePostedJob(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_status($1, $2, $3, $4)`, ['DELETE', '123', '456', 'internal']);
        expect(result).toEqual({ "statusCode": 200, "message": "Deleted", "data": {} });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 123,
            job_id: 456,
            job_source: 'internal',
        };
    
        const result = await jobsDbController.deletePostedJob(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`call public.create_update_job_status($1, $2, $3, $4)`, ['DELETE', '123', '456', 'internal']);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });
    

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 123,
            job_id: 456,
            job_source: 'internal',
        };
    
        try {
            await jobsDbController.deletePostedJob(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getFilter',()=>{
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 123;
    
        const result = await jobsDbController.getFilter(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_bookmark_filter_vw WHERE account_login_id= $1`, ["123"]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 456;
    
        const result = await jobsDbController.getFilter(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_bookmark_filter_vw WHERE account_login_id= $1`, ["456"]);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 789;
    
        try {
            await jobsDbController.getFilter(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getReportJobs',()=>{
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 123;
    
        const result = await jobsDbController.getReportJobs(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_grievance_vw WHERE user_id= $1`, ["123"]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });
    
    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 789;
    
        try {
            await jobsDbController.getReportJobs(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getAppliedJobs',()=>{
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 123;
    
        const result = await jobsDbController.getAppliedJobs(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_applications_vw WHERE user_id= $1`, ["123"]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 456;
    
        const result = await jobsDbController.getAppliedJobs(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_applications_vw WHERE user_id= $1`, ["456"]);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 789;
    
        try {
            await jobsDbController.getAppliedJobs(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('getBookmarkDetails',()=>{
    it('should return filter details for the given user ID', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 123;
    
        const result = await jobsDbController.getBookmarkDetails(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_bookmarks_vw WHERE account_login_id= $1`, ["123"]);
        expect(result).toEqual({ "statusCode": 200, "message": "", "data": [{ filter_id: 1, name: 'Filter 1' }, { filter_id: 2, name: 'Filter 2' }] });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 456;
    
        const result = await jobsDbController.getBookmarkDetails(auth);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(`select * from public.get_job_seeker_bookmarks_vw WHERE account_login_id= $1`, ["456"]);
        expect(result).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const auth = 789;
    
        try {
            await jobsDbController.getBookmarkDetails(auth);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})