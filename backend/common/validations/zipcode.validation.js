const Joi = require('joi');

function validateZipcodeDetails() {

    this.checkZipcodeValidation = async (body) => {   
        const JoiSchema = Joi.object().keys({
                user_id: Joi.string().required(),
                current_location_zip: Joi.string().required()
            }).options({ abortEarly: false });
            return JoiSchema.validate(body);
        }

}

module.exports = new validateZipcodeDetails();