const preferencesDbController = require('../db_models/jobseeker/jobseeker-preferences.model');
const dbConnection = require('../db_models/db');
const schema = require('../db_models/jobseeker/schema');

jest.mock('../db_models/db', () => {
    return {
        getClient: jest.fn(),
    };
});

describe('preferences',()=>{
it('should create or update job seeker preferences and return a 201 status code', async () => {
    const mockClient = {
        query: jest.fn(),
    };
    dbConnection.getClient.mockReturnValue(mockClient);

    const body = {
        user_id: "123",
        preferred_job_domain: [{ domain_name: 'IT' }, { domain_name: 'Finance' }, { domain_name: 'Marketing' }],
        preferred_skill: [
            { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
            { preferred_skill_name: 'Python', preferred_skill_proficiency: 'Advanced' },
            { preferred_skill_name: 'SQL', preferred_skill_proficiency: 'Beginner' },
            { preferred_skill_name: 'React', preferred_skill_proficiency: 'Intermediate' },
            { preferred_skill_name: 'Node.js', preferred_skill_proficiency: 'Advanced' }
        ],
        last_month_salary: "5000",
        preferred_work_location: [{ location: 'New York' }, { location: 'San Francisco' }, { location: 'Los Angeles' }]
    };

    await preferencesDbController.preferences(body);

    expect(dbConnection.getClient).toHaveBeenCalled();
    expect(mockClient.query).toHaveBeenCalledWith(
        `call public.create_update_job_seeker_preferences($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)`,
        ['INSERT', "123", 'IT', 'Finance', 'Marketing', 'JavaScript', 'Intermediate', 'Python', 'Advanced', 'SQL', 'Beginner', 'React', 'Intermediate', 'Node.js', 'Advanced', "5000", 'New York', 'San Francisco', 'Los Angeles']
    );
});


it('should handle errors and throw an error object', async () => {
    const mockClient = {
        query: jest.fn().mockRejectedValue('mocked_error'),
    };
    dbConnection.getClient.mockReturnValue(mockClient);

    const body = {
        user_id: 123,
        preferred_job_domain: [{ domain_name: 'IT' }, { domain_name: 'Finance' }, { domain_name: 'Marketing' }],
        preferred_skill: [
            { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
            { preferred_skill_name: 'Python', preferred_skill_proficiency: 'Advanced' },
            { preferred_skill_name: 'SQL', preferred_skill_proficiency: 'Beginner' },
            { preferred_skill_name: 'React', preferred_skill_proficiency: 'Intermediate' },
            { preferred_skill_name: 'Node.js', preferred_skill_proficiency: 'Advanced' }
        ],
        last_month_salary: 5000,
        preferred_work_location: [{ location: 'New York' }, { location: 'San Francisco' }, { location: 'Los Angeles' }]
    };

    try {
        await preferencesDbController.preferences(body);
    } catch (error) {
        expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
    }
});
})

describe('getPreferences',()=>{

    it('should get job seeker preferences and return a 200 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [{ /* mock data that matches the schema of public.get_job_seeker_preferences_vw */ }] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const user_id = '123'; // provide a valid user ID here
    
        const response = await preferencesDbController.getPreferences(user_id);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_preferences_vw WHERE account_login_id= $1`,
            ['123']
        );
        expect(response).toEqual({ "statusCode": 200, "message": "", "data": {
                "user_id": undefined,
                "preferred_job_domain": [
                    {
                        "domain_name": undefined
                    },
                    {
                        "domain_name": undefined
                    },
                    {
                        "domain_name": undefined
                    }
                ],
                "preferred_skill": [
                    {
                        "preferred_skill_name": undefined,
                        "preferred_skill_proficiency": undefined
                    },
                    {
                        "preferred_skill_name": undefined,
                        "preferred_skill_proficiency": undefined
                    },
                    {
                        "preferred_skill_name": undefined,
                        "preferred_skill_proficiency": undefined
                    },
                    {
                        "preferred_skill_name": undefined,
                        "preferred_skill_proficiency": undefined
                    },
                    {
                        "preferred_skill_name": undefined,
                        "preferred_skill_proficiency": undefined
                    }
                ],
                "last_month_salary": undefined,
                "preferred_work_location": [
                    {
                        "location": undefined
                    },
                    {
                        "location": undefined
                    },
                    {
                        "location": undefined
                    }
                ]
        } });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rows: [] }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const user_id = 456; // provide a valid user ID here
    
        const response = await preferencesDbController.getPreferences(user_id);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `select * from public.get_job_seeker_preferences_vw WHERE account_login_id= $1`,
            ['456']
        );
        expect(response).toEqual({ "statusCode": 400, "message": "User details doesnot exist", "data": {} });
    });

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const user_id = 456;
    
        try {
            await preferencesDbController.getPreferences(user_id);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})

describe('updatePreferences',()=>{

    it('should update job seeker preferences and return a 200 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 1 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: "123",
            preferred_job_domain: [{ domain_name: 'IT' }, { domain_name: 'Finance' }, { domain_name: 'Marketing' }],
            preferred_skill: [
                { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
                { preferred_skill_name: 'Python', preferred_skill_proficiency: 'Advanced' },
                { preferred_skill_name: 'SQL', preferred_skill_proficiency: 'Beginner' },
                { preferred_skill_name: 'React', preferred_skill_proficiency: 'Intermediate' },
                { preferred_skill_name: 'Node.js', preferred_skill_proficiency: 'Advanced' }
            ],
            last_month_salary: "5000",
            preferred_work_location: [{ location: 'New York' }, { location: 'San Francisco' }, { location: 'Los Angeles' }]
        };
    
        const response = await preferencesDbController.updatePreferences(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalledWith(
            `call public.create_update_job_seeker_preferences($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19)`,
            ['UPDATE', "123", 'IT', 'Finance', 'Marketing', 'JavaScript', 'Intermediate', 'Python', 'Advanced', 'SQL', 'Beginner', 'React', 'Intermediate', 'Node.js', 'Advanced', "5000", 'New York', 'San Francisco', 'Los Angeles']
        );
        expect(response).toEqual({ "statusCode": 200, "message": "Updated", "data": {} });
    });
    
    it('should handle case where user details do not exist and return a 400 status code', async () => {
        const mockClient = {
            query: jest.fn().mockReturnValue({ rowCount: 0 }),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: "123",
            preferred_job_domain: [{ domain_name: 'IT' }, { domain_name: 'Finance' }, { domain_name: 'Marketing' }],
            preferred_skill: [
                { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
                { preferred_skill_name: 'Python', preferred_skill_proficiency: 'Advanced' },
                { preferred_skill_name: 'SQL', preferred_skill_proficiency: 'Beginner' },
                { preferred_skill_name: 'React', preferred_skill_proficiency: 'Intermediate' },
                { preferred_skill_name: 'Node.js', preferred_skill_proficiency: 'Advanced' }
            ],
            last_month_salary: "5000",
            preferred_work_location: [{ location: 'New York' }, { location: 'San Francisco' }, { location: 'Los Angeles' }]
        };
    
        const response = await preferencesDbController.updatePreferences(body);
    
        expect(dbConnection.getClient).toHaveBeenCalled();
        expect(mockClient.query).toHaveBeenCalled();
        expect(response).toEqual({ "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} });
    });
    

    it('should handle errors and throw an error object', async () => {
        const mockClient = {
            query: jest.fn().mockRejectedValue('mocked_error'),
        };
        dbConnection.getClient.mockReturnValue(mockClient);
    
        const body = {
            user_id: 123,
            preferred_job_domain: [{ domain_name: 'IT' }, { domain_name: 'Finance' }, { domain_name: 'Marketing' }],
            preferred_skill: [
                { preferred_skill_name: 'JavaScript', preferred_skill_proficiency: 'Intermediate' },
                { preferred_skill_name: 'Python', preferred_skill_proficiency: 'Advanced' },
                { preferred_skill_name: 'SQL', preferred_skill_proficiency: 'Beginner' },
                { preferred_skill_name: 'React', preferred_skill_proficiency: 'Intermediate' },
                { preferred_skill_name: 'Node.js', preferred_skill_proficiency: 'Advanced' }
            ],
            last_month_salary: 5000,
            preferred_work_location: [{ location: 'New York' }, { location: 'San Francisco' }, { location: 'Los Angeles' }]
        };
    
        try {
            await preferencesDbController.updatePreferences(body);
        } catch (error) {
            expect(error).toEqual({ "statusCode": 500, "message": 'mocked_error', "data": {} });
        }
    });
})