const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.employerUploadDocsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            originalname: Joi.string().required(),
            mimetype: Joi.string().required(),
            size: Joi.number().max(2000000).required(), // Maximum size is 2MB
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerUploadDocsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateEmployerUploadDocsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            originalname: Joi.string().required(),
            mimetype: Joi.string().required(),
            size: Joi.number().max(2000000).required(), // Maximum size is 2MB
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
 
    this.getVerificationStatusValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

}


module.exports = new validateInputDetails();