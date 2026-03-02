const Joi = require('joi');

function validateInputDetails() {

    this.volOppRegistrationValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            vol_op_id: Joi.string().required(),
            vol_op_partner_name: Joi.string().required(),
            vol_op_title: Joi.string().required(),
            vol_op_completion_status:Joi.string().required(),
            vol_op_subpartner_name:Joi.string().optional(),
            vol_op_certificate_link:Joi.string().optional(),
            vol_op_certified_date: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.volOppBookmarkDetailsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            bookmark_opportunity_id_1: Joi.string().required(),
            bookmark_opportunity_partner_name_1: Joi.string().required(),
            bookmark_opportunity_id_2: Joi.string().optional(),
            bookmark_opportunity_partner_name_2: Joi.string().optional(),
            bookmark_opportunity_id_3: Joi.string().optional(),
            bookmark_opportunity_partner_name_3: Joi.string().optional(),
            bookmark_opportunity_id_4: Joi.string().optional(),
            bookmark_opportunity_partner_name_4: Joi.string().optional(),
            bookmark_opportunity_id_5: Joi.string().optional(),
            bookmark_opportunity_partner_name_5: Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.updateVolOppBookmarkDetailsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            bookmark_opportunity_id_1: Joi.string().required(),
            bookmark_opportunity_partner_name_1: Joi.string().required(),
            bookmark_opportunity_id_2: Joi.string().optional(),
            bookmark_opportunity_partner_name_2: Joi.string().optional(),
            bookmark_opportunity_id_3: Joi.string().optional(),
            bookmark_opportunity_partner_name_3: Joi.string().optional(),
            bookmark_opportunity_id_4: Joi.string().optional(),
            bookmark_opportunity_partner_name_4: Joi.string().optional(),
            bookmark_opportunity_id_5: Joi.string().optional(),
            bookmark_opportunity_partner_name_5: Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getVolOppbookmarkDetailsValidation = async (user) => {
        const user_id = Joi.string().required();
        return user_id.validate(user);
    }

}


module.exports = new validateInputDetails();