const Joi = require('joi');
const routes = require('../jobseeker/webhook-flyvheel/routes/webhook-flyvheel.route');
const validation = require('../jobseeker/webhook-flyvheel/validations/webhook-flyvheel.validation');

describe('applicationStatusValidation', () => {
    it('should return validation result for valid user data', async () => {
        const validUserData = [
            {
                job_source: 'Source',
                user_name: 'User Name',
                email_id: 'user@example.com',
                mobile_no: '1234567890',
                date_of_birth: '2000-01-01',
                job_number: '12345',
                employer_id: '67890',
                current_application_status: 'Pending'
            }
            // Add more valid user data if needed
        ];

        const validationResult = await validation.applicationStatusValidation(validUserData);

        expect(validationResult.error).toBeUndefined();
        expect(validationResult.value).toEqual(validUserData);
    });

    it('should return validation error for invalid user data', async () => {
        const invalidUserData = [
            {
                job_source: 'Source',
                user_name: 'User Name',
                email_id: 'user@examplecom',
                mobile_no: '1234567890',
                date_of_birth: '2000-01-01',
                job_number: 12345,
                employer_id: 67890,
                current_application_status: 'Pending'
            }
        ];

        const validationResult = await validation.applicationStatusValidation(invalidUserData);

        expect(validationResult.error).toBeDefined();
    });
});

describe('webhookFlyvheelValidation', () => {
    it('should return validation result for valid user data', async () => {
        const validUserData = [
            {
              job_id: '12345',
              job_source: 'Source',
              job_domain: 'Domain',
              job_title: 'Title',
              job_role: 'Role',
              job_description: 'Description',
              job_work_location1: 'Location1',
              job_work_location2: 'Location2',
              job_work_location3: 'Location3',
              job_work_location4: 'Location4',
              job_preferred_language: 'English',
              mode_of_work: 'Remote',
              min_experience: '2 years',
              max_experience: '5 years',
              minimum_salary: '50000',
              maximum_salary: '100000',
              minimum_age: 25,
              maximum_age: 40,
              minimum_education: 'Bachelor',
              skills_required: 'Skills',
              employment_type: 'Full-time',
              job_start_date: new Date('2022-01-01'),
              job_post_date: new Date('2022-02-01'),
              industry: 'IT',
              communicatio1n_mail1: 'email1@example.com',
              communicatio1n_phone1: '1234567890',
              link_to_apply: 'https://example.com/apply',
              no_of_positions: 5,
              current_status: 'Open',
              job_comments: 'Comments',
              address_city: 'City',
              address_locality: 'Locality',
              company_name: 'Company XYZ',
              company_address: 'Company Address',
              requirement: 'Requirements',
              shift_type: 'Day',
              logo_url: 'https://example.com/logo.png',
              responsibility: 'Responsibility',
              created_internally: true,
            }
            // Add more valid user data if needed
          ];

        const validationResult = await validation.webhookFlyvheelValidation(validUserData);

        expect(validationResult.error).toBeUndefined();
        expect(validationResult.value).toEqual(validUserData);
    });

    it('should return validation error for invalid user data', async () => {
        const invalidUserData = [
            {
                // provide invalid user data to trigger validation error
            }
            // Add more invalid user data if needed
        ];

        const validationResult = await validation.webhookFlyvheelValidation(invalidUserData);

        expect(validationResult.error).toBeDefined();
    });
});