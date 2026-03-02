const Joi = require('joi');

function validateInputDetails() {

    //education  validation
    this.educationValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            education: Joi.array().items({
            school: Joi.string().required(),
            field_of_study: Joi.string().optional(),
            city: Joi.string().required(),
            year_of_passing: Joi.string().optional(),
            start_date: Joi.string().optional(),
            end_date: Joi.string().optional(),
            percentage_range: Joi.string().optional(),
            }),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
    this.getEducationValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateEducationValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            education: Joi.array().items({
            school: Joi.string().required(),
            field_of_study: Joi.string().optional(),
            city: Joi.string().required(),
            year_of_passing: Joi.string().required(),
            start_date: Joi.string().optional(),
            end_date: Joi.string().optional(),
            percentage_range: Joi.string().optional(),
            }),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    //experience  validation
    this.experienceValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            experiences: Joi.array().items({
                job_title: Joi.string().required(),
                company_name: Joi.string().required(),
                start_date: Joi.date().optional(),
                end_date: Joi.date().optional(),
                responsibilities: Joi.string().required(),
            }),            
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getExperienceValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateExperienceValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            experiences: Joi.array().items({
                job_title: Joi.string().required(),
                company_name: Joi.string().required(),
                start_date: Joi.string().optional(),
                end_date: Joi.string().optional(),
                responsibilities: Joi.string().required(),
            }), 
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    //email
    this.sendEmailValidation = async(user) =>{
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            email: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

     //resume validation
     this.jobseekerResumeValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            career_objective: Joi.string().optional(),
            resume_url: Joi.string().optional(),
            create_update_job_seeker_resume: Joi.string().optional(),
            dont_show_my_profile_to_current_employer: Joi.string().optional(),
            receive_email_updates: Joi.string().optional(),
            profile_visible_to_others: Joi.string().optional(),
            profile_photo_url: Joi.string().optional(), 
            yuwaah_resume_url: Joi.string().optional(), 
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getJobseekerResumeValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateJobseekerResumeValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            career_objective: Joi.string().optional(),
            resume_url: Joi.string().optional(),
            create_update_job_seeker_resume: Joi.string().optional(),
            dont_show_my_profile_to_current_employer: Joi.string().optional(),
            receive_email_updates: Joi.string().optional(),
            profile_visible_to_others: Joi.string().optional(),
            profile_photo_url: Joi.string().optional(), 
            yuwaah_resume_url: Joi.string().optional(), 
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();