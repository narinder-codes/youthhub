const Joi = require('joi');

function validateInputDetails() {

    //notification validation
    this.notificationValidation = async (user) => {
        const user_id = Joi.string().required();
        return user_id.validate(user);
    }

    //notification count validation
    this.notificationsCountValidation = async (user) => {
        const user_id = Joi.string().required();
        return user_id.validate(user);
    }

    //update flag for notification validation
    this.updateNotificationStatusValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            notification_title: Joi.string().required(),
            notification: Joi.string().required(),
            notification_status:Joi.string().required(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }
}

module.exports = new validateInputDetails();