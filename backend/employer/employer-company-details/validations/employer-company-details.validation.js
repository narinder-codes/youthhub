const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.employerCompanyDetailsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            employer_company_name: Joi.string().required(),
            employer_company_phone_number: Joi.string().required(),
            employer_company_email_id: Joi.string().required(),
            employer_office_address: Joi.string().required(),
            employer_company_pan_number: Joi.string().required(),
            employer_address_proof: Joi.string().required(),
            employer_utility_bill: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerCompanyDetailsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateEmployerCompanyDetailsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            employer_company_name: Joi.string().required(),
            employer_company_phone_number: Joi.string().required(),
            employer_company_email_id: Joi.string().required(),
            employer_office_address: Joi.string().required(),
            employer_company_pan_number: Joi.string().required(),
            employer_address_proof: Joi.string().required(),
            employer_utility_bill: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();