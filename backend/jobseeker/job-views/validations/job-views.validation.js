const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.jobViewValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.array().required(),
            employer_id: Joi.string().required(),            
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getJobViewValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)

    }

    this.updateJobViewValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            employer_id: Joi.string().required(),            
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();