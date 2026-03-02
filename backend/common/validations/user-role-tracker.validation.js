const Joi = require('joi');

function validateInputDetails() {

    //app version validation
    this.updateUserRoleValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            user_persona: Joi.string().required()
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();