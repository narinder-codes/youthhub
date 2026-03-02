const Joi = require('joi');

function validateInputDetails() {

    this.getCertificationValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.courseRegistartionValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            course_id: Joi.string().required(),
            course_partner_name: Joi.string().required(),
            course_name: Joi.string().required(),
            course_completion_status:Joi.string().required(),
            course_subpartner_name:Joi.string().optional(),
            course_certificate_link:Joi.string().optional(),
            course_certified_date: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.courseFeedbackValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            course_id: Joi.string().required(),
            course_partner_name: Joi.string().required(),
            course_name: Joi.string().required(),
            course_rating:Joi.string().required(),
            course_subpartner_name:Joi.string().required(),
            course_feedback_comments:Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.courseCompletionValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            course_id: Joi.string().required(),
            course_partner_name: Joi.string().required(),
            course_name: Joi.string().required(),
            course_completion_status:Joi.string().required(),
            course_subpartner_name:Joi.string().optional(),
            course_certificate_link:Joi.string().optional(),
            course_certified_date: Joi.string().optional(),
            append_in_cv: Joi.number().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();