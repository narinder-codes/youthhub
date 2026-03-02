const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.updateVolunteerProfileValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            full_name: Joi.string().required(),
            current_location_zip: Joi.string().required(),
            primary_phone_number:Joi.string().allow(null).required(),
            email_id: Joi.string().optional(),
            gender: Joi.string().required(),
            education_level: Joi.string().optional(),
            experience:Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getVolunteerProfileValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getVolunteerProfileCompletionValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.saveVolunteerProfileValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            full_name: Joi.string().required(),
            current_location_zip: Joi.string().required(),
            primary_phone_number:Joi.string().allow(null).required(),
            email_id: Joi.string().optional(),
            gender: Joi.string().required(),
            education_level: Joi.string().optional(),
            experience:Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
}


module.exports = new validateInputDetails();