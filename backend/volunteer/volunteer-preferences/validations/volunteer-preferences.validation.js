const Joi = require('joi');

function validateInputDetails() {

    this.volunteerPreferencesValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            vol_area_of_interest: Joi.array().items({
                area_of_interest: Joi.string().required(),
            }),
            vol_area_of_interest2: Joi.string().optional(),
            vol_area_of_interest3: Joi.string().optional(),
            vol_skill_interest: Joi.array().items({
                skill_interest: Joi.string().required(),
            }),
            vol_skill_interest2: Joi.string().optional(),
            vol_skill_interest3: Joi.string().optional(),
            vol_availability_mode: Joi.string().required(),
            vol_in_person_location1: Joi.string().allow(null).optional(),
            // vol_in_person_location: Joi.array().items({
            //     in_person_location: Joi.string().optional(),
            // }),
            vol_in_person_location2: Joi.string().optional(),
            vol_in_person_location3: Joi.string().optional(),
            vol_certificate_needed: Joi.boolean().required(),
            vol_min_stiphend: Joi.number().required(),
            vol_max_stiphend: Joi.number().required(),
            vol_current_field_of_work: Joi.string().optional()
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.updateVolunteerPreferencesValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            vol_area_of_interest: Joi.array().items({
                area_of_interest: Joi.string().required(),
            }),
            vol_area_of_interest2: Joi.string().optional(),
            vol_area_of_interest3: Joi.string().optional(),
            vol_skill_interest: Joi.array().items({
                skill_interest: Joi.string().required(),
            }),
            vol_skill_interest2: Joi.string().optional(),
            vol_skill_interest3: Joi.string().optional(),
            vol_availability_mode: Joi.string().required(),
            vol_in_person_location1: Joi.string().allow(null).optional(),
            // vol_in_person_location: Joi.array().items({
            //     in_person_location: Joi.string().optional(),
            // }),
            vol_in_person_location2: Joi.string().optional(),
            vol_in_person_location3: Joi.string().optional(),
            vol_certificate_needed: Joi.boolean().required(),
            vol_min_stiphend: Joi.number().required(),
            vol_max_stiphend: Joi.number().required(),
            vol_current_field_of_work: Joi.string().optional()
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.getVolunteerPreferencesValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

}


module.exports = new validateInputDetails();