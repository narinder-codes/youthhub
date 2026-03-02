const Joi = require('joi');

function validateInputDetails() {

    this.getNotificationsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.adminNotificationsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            notification_target_audience: Joi.string().required(),
            notification_channel: Joi.string().required(),
            notification_type: Joi.string().required(),
            notification_subject: Joi.string().required(),
            notification_occassion: Joi.string().required(),
            notification_message:Joi.string().required(),
            notification_signature:Joi.string().required(),
            notification_attachments1:Joi.string().optional(),
            notification_attachments2:Joi.string().optional(),
            notification_attachments3:Joi.string().optional(),
            notification_attachments4:Joi.string().optional(),
            notification_requestor_email:Joi.string().optional(),
            notification_requestor_name:Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getPageRoutesValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

}


module.exports = new validateInputDetails();