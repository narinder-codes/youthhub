const Joi = require('joi');

function validateInputDetails() {

    //preferences  validation
    this.webhookFlyvheelValidation = async (user) => {

        const JoiSchema = Joi.array().items(Joi.object({
            job_id: Joi.string().required(),
            job_source: Joi.string().required(),
            job_domain: Joi.string().required(),
            job_title: Joi.string().required(),
            job_role: Joi.string().required(),
            job_description: Joi.string().required(),
            job_work_location1: Joi.string().required(),
            job_work_location2: Joi.string().optional(),
            job_work_location3: Joi.string().optional(),
            job_work_location4: Joi.string().optional(),
            job_preferred_language: Joi.string().optional(),
            mode_of_work: Joi.string().required(),
            min_experience: Joi.string().required(),
            max_experience: Joi.string().required(),
            minimum_salary: Joi.string().required(),
            maximum_salary: Joi.string().optional(),
            minimum_age: Joi.number().optional(),
            maximum_age: Joi.number().optional(),
            minimum_education: Joi.string().required(),
            skills_required: Joi.string().required(),
            employment_type: Joi.string().required(),
            job_start_date: Joi.date().optional(),
            job_post_date: Joi.date().required(),
            industry: Joi.string().required(),
            communicatio1n_mail1: Joi.string().required(),
            communicatio1n_mail2: Joi.string().optional(),
            communicatio1n_phone1: Joi.string().required(),
            communicatio1n_phone2: Joi.string().optional(),
            link_to_apply: Joi.string().required(),
            no_of_positions: Joi.number().optional(),
            current_status: Joi.string().required(),
            fulfilled_by: Joi.string().optional(),
            job_comments: Joi.string().required(),
            created_by: Joi.string().optional(),
            // updated_by: Joi.string().optional(),
            // create_date: Joi.string().optional(),
            // update_date: Joi.string().optional(),
            // active: Joi.number().optional(),
            gender: Joi.string().optional(),
            is_contract: Joi.string().optional(),
            required_experience: Joi.string().optional(),
            salary_range: Joi.string().optional(),
            additional_info: Joi.string().optional(),
            address_city: Joi.string().required(),
            address_locality: Joi.string().required(),
            company_name: Joi.string().required(),
            company_address: Joi.string().required(),
            requirement: Joi.string().required(),
            shift_type: Joi.string().required(),
            interview_date: Joi.date().optional(),
            logo_url: Joi.string().required(),
            responsibility: Joi.string().required(),
            documents_required: Joi.string().optional(),
            apply_via: Joi.string().optional(),
            work_place: Joi.string().optional(),
            work_hours: Joi.string().optional(),
            working_days: Joi.string().optional(),
            created_internally: Joi.boolean().optional(),
            field_of_study: Joi.string().optional(),
        })).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.applicationStatusValidation = async (user) => {

        const JoiSchema = Joi.array().items(Joi.object({
            job_source: Joi.string().required(),
            user_name: Joi.string().required(),
            email_id: Joi.string().required(),
            mobile_no: Joi.string().required(),
            date_of_birth: Joi.string().required(),
            job_number: Joi.string().required(),
            employer_id: Joi.string().required(),
            current_application_status: Joi.string().required(),
        })).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}

module.exports = new validateInputDetails();