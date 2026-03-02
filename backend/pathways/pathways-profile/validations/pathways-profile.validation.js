const Joi = require('joi');

function validateInputDetails() {

    this.getPathwaysProfileDetailsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.createPathwaysProfileDetailsValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.number().required(),
            first_name: Joi.string().required(),
            last_name: Joi.string().required(),
            gender: Joi.string().required(),
            date_of_birth: Joi.string().required(),
            education_level: Joi.string().required(),
            monthly_family_income_range: Joi.string().required(),
            user_email: Joi.string().optional().allow(null),
            house_no: Joi.string().required(),
            area_locality: Joi.string().required(),
            city: Joi.string().required(),
            loc_state: Joi.string().required(),
            pin_code: Joi.number().required(),
            landmark: Joi.string().optional(),
            profile_photo_url: Joi.string().optional()
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.updatePathwaysProfileDetailsValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.number().required(),
            first_name: Joi.string().required(),
            last_name: Joi.string().required(),
            gender: Joi.string().required(),
            date_of_birth: Joi.string().required(),
            education_level: Joi.string().required(),
            monthly_family_income_range: Joi.string().required(),
            user_email: Joi.string().optional().allow(null),
            house_no: Joi.string().required(),
            area_locality: Joi.string().required(),
            city: Joi.string().required(),
            loc_state: Joi.string().required(),
            pin_code: Joi.number().required(),
            landmark: Joi.string().optional(),
            profile_photo_url: Joi.string().optional(),
            digital_proficiency_level: Joi.string().required(),
            engilsh_proficiency_level: Joi.string().required(),
            program_code: Joi.string().required(),
            unit: Joi.string().required(),
            user_program: Joi.string().required(),
            institute_district: Joi.string().required(),
            institute_state: Joi.string().required(),
            institute_name: Joi.string().required(),
            identity_document: Joi.string().required(),
            reason_for_learning_new_skills: Joi.string().required().allow(null),
            earn_at_my_own_time: Joi.boolean().required(),
            job_preferences_mobility: Joi.string().required(),
            job_preferences_nature_of_job: Joi.string().required().allow(null),
            job_preferences_qualification: Joi.string().required(),
            job_preferences_desired_time: Joi.string().optional().allow(null),
            job_experiance: Joi.number().required(),
            run_a_business: Joi.boolean().required(),

        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }
}


module.exports = new validateInputDetails();