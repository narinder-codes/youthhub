const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.employerProfileValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            full_name: Joi.string().required(),
            employer_official_email: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.employerProfileUIDValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            uid_feedback: Joi.number().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerProfileValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateEmployerProfileValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            full_name: Joi.string().required(),
            employer_official_email: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerProfilePercentageValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

}


module.exports = new validateInputDetails();