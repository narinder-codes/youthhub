const Joi = require('joi');

function validateInputDetails() {

    //employer dashboard validation

    this.getEmployerDashboardValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getEmployerDashboardApplicantsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getJobseekerProfileValidation = async (user) => {

        const jobseeker_id = Joi.string().required();
        return jobseeker_id.validate(user);

    }

    this.getJobseekerEducationValidation = async (user) => {

        const jobseeker_id = Joi.string().required();
        return jobseeker_id.validate(user);

    }

    this.getJobseekerExperienceValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getJobseekerSkillsValidation = async (user) => {

        const username = Joi.string().required();
        return username.validate(user)
    }

    this.getJobseekerAdditionalInfoValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getJobseekerResumeValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.employerDashboardJobStatusValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            //user_id: Joi.string().required,
            job_source: Joi.string().required(),
            user_name: Joi.string().required(),
            email_id: Joi.string().required(),
            mobile_no: Joi.string().required(),
            date_of_birth: Joi.string().required(),
            job_number: Joi.string().required(),
            employer_id: Joi.string().required(),
            current_application_status: Joi.string().required()
            // job_source: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getEmployerDashboardJobStatus = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            jobseeker_id: Joi.string().required(),
            // job_source: Joi.string().required(),
            // current_status: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

}


module.exports = new validateInputDetails();