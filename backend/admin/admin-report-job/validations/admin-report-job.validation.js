const Joi = require('joi');

function validateInputDetails() {

    this.getReportJobsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getAdminReportJobsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.adminReportJobsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            job_source: Joi.string().required(),
            job_title: Joi.string().required(),
            account_login_id_of_initiator: Joi.string().optional(),
            first_name: Joi.string().optional(),
            primary_email:Joi.string().optional(),
            primary_phone_number:Joi.string().optional(),
            report_comments:Joi.string().required(),
            report_status:Joi.string().required(),
            attachment:Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();