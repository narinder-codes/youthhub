const Joi = require('joi');

function validateInputDetails() {

    //preferences  validation
    this.partnerJobValidation = async (user) => {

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
            communicatio1n_mail1: Joi.string().optional(),
            communicatio1n_mail2: Joi.string().optional(),
            communicatio1n_phone1: Joi.string().required(),
            communicatio1n_phone2: Joi.string().optional(),
            link_to_apply: Joi.string().required(),
            no_of_positions: Joi.number().optional(),
            current_status: Joi.string().required(),
            fulfilled_by: Joi.string().optional(),
            job_comments: Joi.string().required(),
            created_by: Joi.string().optional(),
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

    this.partnerCourseValidation = async (user) => {

        const JoiSchema = Joi.array().items(Joi.object({
            course_id: Joi.string().required(),
            course_partner_name: Joi.string().required(),
            course_subpartner_name: Joi.string().optional(),
            course_partner_logo: Joi.string().required(),
            course_category: Joi.string().required(),
            course_display_image_link: Joi.string().required(),
            course_title: Joi.string().required(),
            course_synopsis: Joi.string().required(),
            course_tag: Joi.string().required(),
            course_qualification: Joi.string().optional(),
            course_min_age_criteria: Joi.string().optional(),
            course_field_of_study: Joi.string().optional(),
            course_duration: Joi.string().optional(),
            course_start_date: Joi.date().required(),
            course_end_date: Joi.date().required(),
            course_batch_size: Joi.number().required(),
            course_status: Joi.boolean().required(),
            course_instructor_name: Joi.string().optional(),
            is_course_free: Joi.boolean().optional(),
            course_fee: Joi.number().optional(),
            course_fee_discounts: Joi.number().required(),
            course_description: Joi.string().required(),
            course_contents: Joi.string().required(),
            course_language: Joi.string().optional(),
            is_course_offline: Joi.boolean().required(),
            is_course_intructor_lead: Joi.boolean().required(),
            is_course_hybrid: Joi.boolean().optional(),
            is_course_certified_available: Joi.boolean().optional(),
            course_held_at: Joi.string().required(),
            course_level: Joi.string().optional(),
            course_link: Joi.string().required(),
            course_communication_email: Joi.string().optional(),
            course_communication_phone: Joi.string().required(),
            course_certifiate_sample: Joi.string().optional(),
            course_credits: Joi.string().required(),
            course_parent_code: Joi.string().optional(),
            course_created_by: Joi.string().optional(),
            // course_updated_by: Joi.string().optional(),
            active: Joi.number().integer().required()
        })).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.courseStatusValidation = async (user) => {

        const JoiSchema = Joi.array().items(Joi.object({
            user_name: Joi.string().required(),
            email_id: Joi.string().required(),
            mobile_no: Joi.string().required(),
            course_id: Joi.string().required(),
            course_partner_name: Joi.string().required(),
            course_name: Joi.string().required(),
            course_completion_status: Joi.string().required(),
            course_subpartner_name: Joi.string().optional(),
            course_certificate_link: Joi.string().optional(),
            course_certified_date: Joi.date().optional()
        })).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.partnerVolunteerValidation = async (user) => {

        const JoiSchema = Joi.array().items(Joi.object({
            vol_op_id: Joi.string().required(),
            vol_op_partner_name: Joi.string().required(),
            vol_op_subpartner_name: Joi.string().optional(),
            vol_op_partner_logo: Joi.string().required(),
            vol_op_category: Joi.string().required(),
            vol_op_display_image_link: Joi.string().required(),
            vol_op_title: Joi.string().required(),
            vol_op_description: Joi.string().required(),
            vol_op_language: Joi.string().required(),
            vol_op_tag: Joi.string().required(),
            vol_op_qualification: Joi.string().optional(),
            vol_op_required_experiance: Joi.string().required(),
            vol_op_min_age_criteria: Joi.string().optional(),
            vol_op_social_activity_field: Joi.string().required(),
            vol_op_skills_obtained: Joi.string().optional(),
            vol_op_duration: Joi.string().optional(),
            vol_op_start_date: Joi.date().required(),
            vol_op_end_date: Joi.date().required(),
            vol_op_team_size: Joi.number().integer().optional(),
            vol_op_status: Joi.boolean().required(),
            vol_op_contact_name: Joi.string().required(),
            is_vol_op_stipend: Joi.boolean().required(),
            vol_op_stipend_amount: Joi.number().required(),
            vol_op_mode: Joi.string().required(),
            is_vol_op_certified_available: Joi.boolean().required(),
            vol_op_held_at: Joi.string().optional(),
            vol_op_link: Joi.string().required(),
            Vol_op_Urban_Rural: Joi.string().required(),
            vol_op_communication_email: Joi.string().required(),
            vol_op_communication_phone: Joi.string().required(),
            vol_op_certifiate_sample: Joi.string().optional(),
            vol_op_credits: Joi.string().required(),
            vol_op_parent_code: Joi.string().optional(),
            vol_op_created_by: Joi.string().optional(),
            //vol_op_created_date: Joi.string().optional(),
            active: Joi.number().integer().optional()
        })).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.opportunityValidation = async (details) =>{

        
        const JoiSchema = Joi.object({
            user_id: Joi.string().required(),
            partner_name: Joi.string().required(),
            message: Joi.string().optional(),
            opportunity_id: Joi.alternatives().try(
                Joi.number(), Joi.string()
            ).required(),
            link: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(details)
    }
    this.volOppStatusValidation = async (user) => {

        const JoiSchema = Joi.array().items(Joi.object({
            user_name: Joi.string().required(),
            email_id: Joi.string().allow(null).optional(),
            mobile_no: Joi.string().required(),
            vol_op_id: Joi.string().required(),
            vol_op_partner_name: Joi.string().required(),
            vol_op_title: Joi.string().required(),
            vol_op_completion_status: Joi.string().required(),
            vol_op_subpartner_name: Joi.string().allow(null).optional(),
            vol_op_certificate_link: Joi.string().allow(null).optional(),
            vol_op_certified_date: Joi.date().optional()
        })).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}

module.exports = new validateInputDetails();