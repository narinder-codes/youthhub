const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.employerJobRequirementsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            education_qualification: Joi.string().required(),
            field_of_study: Joi.string().optional(),
            skills_required: Joi.string().required(),
            required_experience: Joi.string().required(),
            gender: Joi.string().required(),
            monthly_salary: Joi.string().required(),
            additional_information: Joi.string().required(),
            documents_required: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerJobRequirementsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateEmployerJobRequirementsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            education_qualification: Joi.string().required(),
            field_of_study: Joi.string().optional(),
            skills_required: Joi.string().required(),
            required_experience: Joi.string().required(),
            gender: Joi.string().required(),
            monthly_salary: Joi.string().required(),
            additional_information: Joi.string().required(),
            documents_required: Joi.string().required()
        }).options({ abortEarly: false });


        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();