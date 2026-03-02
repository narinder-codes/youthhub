const Joi = require('joi');

function validateInputDetails() {

    //profile  validation
    this.jobseekerProfileValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            full_name: Joi.string().required(),
            current_location_zip: Joi.string().required(),
            // last_name: Joi.string().optional(),
            email_id: Joi.string().optional(),
            gender: Joi.string().required(),
            education_level: Joi.string().optional(),
            total_work_experiance:Joi.string().optional(),
            phone_number:Joi.string().allow(null).optional(),
            current_job_title:Joi.string().allow(null).optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getJobseekerProfileValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateJobseekerProfileValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            full_name: Joi.string().required(),
            current_location_zip: Joi.string().required(),
            // last_name: Joi.string().optional(),
            email_id: Joi.string().optional(),
            gender: Joi.string().required(),
            education_level: Joi.string().optional(),
            total_work_experiance:Joi.string().optional(),
            //phone_number:Joi.string().optional(),
            primary_phone_number:Joi.string().allow(null).optional(),
            secondary_phone_number: Joi.string().optional(),
            current_job_title:Joi.string().allow(null).optional(),
            date_of_birth:Joi.string().optional(),
	        address:Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getProfilePercentageValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }
   
    this.jobseekerProfileUIDValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            uid_feedback: Joi.number().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
 
    this.jobseekerEmailVerifiedValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
    this.deleteAccountValidation = async (user) =>{
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            closing_comments: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
}


module.exports = new validateInputDetails();