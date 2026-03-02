const Joi = require('joi');
const validation = require('../partner/validations/partner.validation');
const routes = require("../partner/routes/partner.routes");

let mockApp;
beforeEach(() => {
  mockApp = {
    post: jest.fn(),
    put: jest.fn(),
    get: jest.fn(),
    delete: jest.fn()
  };
  routes(mockApp);
});

describe('courseStatusValidation', () => {
  it('should validate course status details', async () => {
    const user = [
      {
        user_name: 'John Doe',
        email_id: 'john@example.com',
        mobile_no: '1234567890',
        course_id: '123',
        course_partner_name: 'ABC Partner',
        course_name: 'Introduction to Programming',
        course_completion_status: 'Completed',
        course_subpartner_name: 'Subpartner A',
        course_certificate_link: 'https://example.com/certificate.pdf',
        course_certified_date: new Date()
      }
    ];

    const result = await validation.courseStatusValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('applicationStatusValidation', () => {
  it('should validate application status array', async () => {
    const users = [
      {
        job_source: 'LinkedIn',
        user_name: 'John Doe',
        email_id: 'john.doe@example.com',
        mobile_no: '123-456-7890',
        date_of_birth: '1990-01-01',
        job_number: '789',
        employer_id: 'ABC123',
        current_application_status: 'Pending'
      },
      {
        job_source: 'Indeed',
        user_name: 'Jane Smith',
        email_id: 'jane.smith@example.com',
        mobile_no: '987-654-3210',
        date_of_birth: '1985-05-05',
        job_number: '456',
        employer_id: 'DEF456',
        current_application_status: 'Approved'
      }
    ];

    const result = await validation.applicationStatusValidation(users);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(users);
  });
});

describe('partnerJobValidation', () => {
  it('should validate partner job details', async () => {
    const user = [
      {
        job_id: '123',
        job_source: 'ABC Company',
        job_domain: 'IT',
        job_title: 'Software Engineer',
        job_role: 'Developer',
        job_description: 'This is a job description.',
        job_work_location1: 'City A',
        mode_of_work: 'Remote',
        min_experience: '2 years',
        max_experience: '5 years',
        minimum_salary: '50000',
        job_post_date: new Date(),
        industry: 'Technology',
        communicatio1n_phone1: '1234567890',
        link_to_apply: 'https://example.com/apply',
        current_status: 'Open',
        job_comments: 'Some comments',
        address_city: 'City A',
        address_locality: 'Locality A',
        company_name: 'ABC Company',
        company_address: '123 Street, City A',
        requirement: 'Some requirements',
        shift_type: 'Day',
        logo_url: 'https://example.com/logo.png',
        responsibility: 'Some responsibilities',
        minimum_education: 'Bachelor\'s degree',
        skills_required: 'JavaScript, React',
        employment_type: 'Full-time'
      }
    ];

    const result = await validation.partnerJobValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});

describe('partnerCourseValidation', () => {
  it('should validate partner course details', async () => {
    const user = [
      {
        course_id: '123',
        course_partner_name: 'ABC Partner',
        course_subpartner_name: 'Subpartner A',
        course_partner_logo: 'https://example.com/logo.png',
        course_category: 'Technology',
        course_display_image_link: 'https://example.com/image.png',
        course_title: 'Introduction to Programming',
        course_synopsis: 'This is a course synopsis.',
        course_tag: 'Programming',
        course_qualification: 'Bachelor\'s degree',
        course_min_age_criteria: '18 years',
        course_field_of_study: 'Computer Science',
        course_duration: '3 months',
        course_start_date: new Date(),
        course_end_date: new Date(),
        course_batch_size: 50,
        course_status: true,
        course_instructor_name: 'John Doe',
        is_course_free: false,
        course_fee: 100,
        course_fee_discounts: 10,
        course_description: 'Course description',
        course_contents: 'Course contents',
        course_language: 'English',
        is_course_offline: false,
        is_course_intructor_lead: true,
        is_course_hybrid: true,
        is_course_certified_available: true,
        course_held_at: 'City A',
        course_level: 'Beginner',
        course_link: 'https://example.com/course',
        course_communication_email: 'info@example.com',
        course_communication_phone: '1234567890',
        course_certifiate_sample: 'https://example.com/certificate.png',
        course_credits: '3 credits',
        course_parent_code: 'P123',
        course_created_by: 'Jane Doe',
        active: 1
      }
    ];

    const result = await validation.partnerCourseValidation(user);

    expect(result.error).toBeUndefined();
    expect(result.value).toEqual(user);
  });
});