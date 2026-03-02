const Joi = require('joi');

function validateInputDetails() {

    //app version validation
    this.updateAppVersionValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            login_id: Joi.string().required(),
            role: Joi.string().required(),
            app_version: Joi.string().required(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    // load app version validation
    this.loadAppVersionValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            app_version: Joi.string().required(),
            release_date: Joi.date().required(),
            critical_release: Joi.boolean().required(),
            release_comments: Joi.string().required(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.getAppVersionValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }
}


module.exports = new validateInputDetails();