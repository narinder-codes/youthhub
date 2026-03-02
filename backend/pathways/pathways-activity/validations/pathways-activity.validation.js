const Joi = require('joi');

function validateInputDetails() {

    this.getPathwaysActivityDetailsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateActivityStatusDetailsValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.number().required(),
            pathway_id: Joi.number().required(),
            activity_id: Joi.number().required(),
            activity_current_status: Joi.string().required(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.getPathwaysSummaryAssignedValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getPathwaysSummaryInprogressValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getPathwaysSummaryCompletedValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getPathwaysSummaryValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getPathwaysDetailsByIdValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

}


module.exports = new validateInputDetails();