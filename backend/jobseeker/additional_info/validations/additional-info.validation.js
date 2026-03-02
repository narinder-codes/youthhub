const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.additionalInfoValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            preffered_industries: Joi.array().min(1).required(),
            preferred_job_type:Joi.string().optional(),
            preferred_mode_of_work: Joi.string().optional(),
            preffered_work_time: Joi.string().optional(),
            additional_link: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getAdditionalInfoValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateAdditionalInfoValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            preffered_industries: Joi.array().min(1).required(),
            preferred_job_type:Joi.string().optional(),
            preferred_mode_of_work: Joi.string().optional(),
            preffered_work_time: Joi.string().optional(),
            additional_link: Joi.string().optional(),
        }).options({ abortEarly: false });


        return JoiSchema.validate(user)
    }


}


module.exports = new validateInputDetails();