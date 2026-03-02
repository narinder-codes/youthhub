const Joi = require('joi');

function validateInputDetails() {

    //preferences  validation
    this.preferencesValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            preferred_job_domain: Joi.array().items({
                domain_name: Joi.string().required(),
            }),
            preferred_job_domain2: Joi.string().optional(),
            preferred_job_domain3: Joi.string().optional(),
            preferred_skill: Joi.array().items({
                preferred_skill_name: Joi.string().required(),
                preferred_skill_proficiency: Joi.string().required(),
            }),
            preferred_skill_proficiency: Joi.string().optional(),
            preferred_skill2: Joi.string().optional(),
            preferred_skill2_proficiency: Joi.string().optional(),
            preferred_skill3: Joi.string().optional(),
            preferred_skill3_proficiency: Joi.string().optional(),
            preferred_skill4: Joi.string().optional(),
            preferred_skill4_proficiency: Joi.string().optional(),
            preferred_skill5: Joi.string().optional(),
            preferred_skill5_proficiency: Joi.string().optional(),
            last_month_salary: Joi.string().required(),
            preferred_work_location: Joi.array().items({
                location: Joi.string().required(),
            }),
            preferred_work_location2: Joi.string().optional(),
            preferred_work_location3: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getPreferencesValidation = async (user) => {

        const username = Joi.string().required();
        return username.validate(user)
    }

    this.updatePreferencesValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            preferred_job_domain: Joi.array().items({
                domain_name: Joi.string().required(),
            }),
            preferred_job_domain2: Joi.string().optional(),
            preferred_job_domain3: Joi.string().optional(),
            preferred_skill: Joi.array().items({
                preferred_skill_name: Joi.string().required(),
                preferred_skill_proficiency: Joi.string().required(),
            }),
            preferred_skill_proficiency: Joi.string().optional(),
            preferred_skill2: Joi.string().optional(),
            preferred_skill2_proficiency: Joi.string().optional(),
            preferred_skill3: Joi.string().optional(),
            preferred_skill3_proficiency: Joi.string().optional(),
            preferred_skill4: Joi.string().optional(),
            preferred_skill4_proficiency: Joi.string().optional(),
            preferred_skill5: Joi.string().optional(),
            preferred_skill5_proficiency: Joi.string().optional(),
            last_month_salary: Joi.string().required(),
            preferred_work_location: Joi.array().items({
                location: Joi.string().required(),
            }),
            preferred_work_location2: Joi.string().optional(),
            preferred_work_location3: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }


}


module.exports = new validateInputDetails();