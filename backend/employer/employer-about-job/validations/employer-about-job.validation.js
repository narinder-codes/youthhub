const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.employerAboutJobValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            // job_id: Joi.string().required(),
            job_domain: Joi.string().required(),
            job_title: Joi.string().required(),
            job_type: Joi.string().required(),
            work_place: Joi.string().required(),
            work_shift: Joi.string().optional(),
            work_hours: Joi.string().optional(),
            number_of_positions: Joi.number().required(),
            working_days: Joi.string().required(),
            job_location: Joi.string().required(),
            job_description: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerAboutJobValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
        }).options({ abortEarly: false });
        
        return JoiSchema.validate(user)
    }

    this.updateEmployerAboutJobValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            job_domain: Joi.string().required(),
            job_title: Joi.string().required(),
            job_type: Joi.string().required(),
            work_place: Joi.string().required(),
            work_shift: Joi.string().optional(),
            work_hours: Joi.string().optional(),
            number_of_positions: Joi.number().required(),
            working_days: Joi.string().required(),
            job_location: Joi.string().required(),
            job_description: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();