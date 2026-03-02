const Joi = require('joi');

function validateInputDetails() {

    //bookmark  validation
    this.bookmarkValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            bookmark_job1: Joi.string().required(),
            bookmark_job1_partner: Joi.string().required(),
            // last_name: Joi.string().optional(),
            bookmark_job2: Joi.string().optional(),
            bookmark_job2_partner: Joi.string().optional(),
            bookmark_job3: Joi.string().optional(),
            bookmark_job3_partner: Joi.string().optional(),
            bookmark_job4: Joi.string().optional(),
            bookmark_job4_partner: Joi.string().optional(),
            bookmark_job5: Joi.string().optional(),
            bookmark_job5_partner: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getBookmarkValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateBookmarkValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            bookmark_job1: Joi.string().required(),
            bookmark_job1_partner: Joi.string().required(),
            // last_name: Joi.string().optional(),
            bookmark_job2: Joi.string().optional(),
            bookmark_job2_partner: Joi.string().optional(),
            bookmark_job3: Joi.string().optional(),
            bookmark_job3_partner: Joi.string().optional(),
            bookmark_job4: Joi.string().optional(),
            bookmark_job4_partner: Joi.string().optional(),
            bookmark_job5: Joi.string().optional(),
            bookmark_job5_partner: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    //applied  validation
    this.appliedJobsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            jobs: Joi.array().items({
                job_id: Joi.string().required(),
                employer_id: Joi.string().required(),
                applied_date: Joi.string().required(),
                recruting_status: Joi.string().required(),
                status_of_job: Joi.string().required(),
            }),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getAppliedJobsValidation = async (user) => {

        const username = Joi.string().required();
        return username.validate(user)
    }

    this.updateAppliedJobsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            jobs: Joi.array().items({
                job_id: Joi.string().required(),
                employer_id: Joi.string().required(),
                applied_date: Joi.string().required(),
                recruting_status: Joi.string().required(),
                status_of_job: Joi.string().required(),
            }),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    //report jobs
    this.reportJobs = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            job_source: Joi.string().required(),
            job_title: Joi.string().required(),
            account_login_id_of_initiator: Joi.string().required(),
            first_name: Joi.string().required(),
            primary_email:Joi.string().required(),
            primary_phone_number:Joi.string().required(),
            report_comments:Joi.string().optional(),
            report_status:Joi.string().optional(),
            attachment:Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getReportJobs = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    //filter  validation
    this.filterValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            search_criteria1: Joi.string().optional(),
            search_criteria2: Joi.string().optional(),
            search_criteria3: Joi.string().optional(),
            search_criteria4: Joi.string().optional(),
            search_criteria5: Joi.string().optional(),
            filter1: Joi.string().optional(),
            filter2: Joi.string().optional(),
            filter3: Joi.string().optional(),
            filter4: Joi.string().optional(),
            filter5: Joi.string().optional(),
            bookmark_job1: Joi.string().optional(),
            bookmark_job2: Joi.string().optional(),
            bookmark_job3: Joi.string().optional(),
            bookmark_job4: Joi.string().optional(),
            bookmark_job5: Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getFilterValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.updateFilterValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            // search_criteria1:Joi.string().optional(),
            // search_criteria2:Joi.string().optional(),
            // search_criteria3:Joi.string().optional(),
            // search_criteria4:Joi.string().optional(),
            // search_criteria5:Joi.string().optional(),
            // filter1:Joi.string().optional(),
            // filter2:Joi.string().optional(),
            // filter3:Joi.string().optional(),
            // filter4:Joi.string().optional(),
            // // filter5:Joi.string().optional(),
            // bookmark_job1:Joi.string().optional(),
            // bookmark_job2:Joi.string().optional(),
            // bookmark_job3:Joi.string().optional(),
            // bookmark_job4:Joi.string().optional(),
            // bookmark_job5:Joi.string().optional(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.getJobsByJobIdValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            // user_id: Joi.string().required(),
            job_id: Joi.array().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    //delete posted job
    this.deletePostedJobValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            job_id: Joi.string().required(),
            job_source: Joi.string().required(),
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }



}


module.exports = new validateInputDetails();