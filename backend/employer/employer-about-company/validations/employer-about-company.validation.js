const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.employerAboutCompanyValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            employer_domain_name: Joi.string().required(),
            employer_no_of_employees: Joi.string().required(),
            employer_company_category: Joi.string().required(),
            employer_yearly_turn_over: Joi.string().required(),
            employer_company_website: Joi.string().required(),
            employer_company_facebook_link: Joi.string().optional(),
            employer_company_lnkedin_link: Joi.string().optional(),
            employer_company_twitter_link: Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerAboutCompanyValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateEmployerAboutCompanyValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            employer_domain_name: Joi.string().required(),
            employer_no_of_employees: Joi.string().required(),
            employer_company_category: Joi.string().required(),
            employer_yearly_turn_over: Joi.string().required(),
            employer_company_website: Joi.string().required(),
            employer_company_facebook_link: Joi.string().optional(),
            employer_company_lnkedin_link: Joi.string().optional(),
            employer_company_twitter_link: Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();