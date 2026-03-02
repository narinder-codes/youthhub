const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.sendEmailValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            email: Joi.string().required(),
            content: Joi.object().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    

}


module.exports = new validateInputDetails();