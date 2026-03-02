const Joi = require('joi');

function validateInputDetails() {

    this.getPathwaysAdminProfileDetailsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updatePathwaysAdminProfileDetailsValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            admin_name: Joi.string().required(),
            admin_photo_url: Joi.string().optional(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }
}


module.exports = new validateInputDetails();