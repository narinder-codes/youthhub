const Joi = require('joi');

function validateInputDetails() {

    this.getPreferencesValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            current_field_of_work: Joi.string().required(),
            learning_goal: Joi.string().required()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.upskilingPreferencesValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            lrn_area_of_interest: Joi.array().items({
                area_of_interest: Joi.string().required(),
            }),
            lrn_area_of_interest2: Joi.string().optional(),
            lrn_area_of_interest3: Joi.string().optional(),
            lrn_ongoing_education: Joi.string().required(),
            lrn_current_field_of_work: Joi.string().required(),
            lrn_learning_goal: Joi.string().optional(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.updatePreferencesValidation = async (user) => {
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            lrn_area_of_interest: Joi.array().items({
                area_of_interest: Joi.string().required(),
            }),
            lrn_area_of_interest2: Joi.string().optional(),
            lrn_area_of_interest3: Joi.string().optional(),
            lrn_ongoing_education: Joi.string().required(),
            lrn_current_field_of_work: Joi.string().required(),
            lrn_learning_goal: Joi.string().optional(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(user)
    }

    this.getLearnerPreferencesValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.getLearnerbookmarkCoursesValidation = async (user) => {
        const user_id = Joi.string().required();
        return user_id.validate(user);
    }

    this.getLearnerCourseRegistrationValidation = async (user) => {
        const user_id = Joi.string().required();
        return user_id.validate(user);
    }

    this.courseBookmarkDetailsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            bookmark_course_id_1: Joi.string().required(),
            bookmark_course_partner_name_1: Joi.string().required(),
            bookmark_course_id_2: Joi.string().optional(),
            bookmark_course_partner_name_2: Joi.string().optional(),
            bookmark_course_id_3: Joi.string().optional(),
            bookmark_course_partner_name_3: Joi.string().optional(),
            bookmark_course_id_4: Joi.string().optional(),
            bookmark_course_partner_name_4: Joi.string().optional(),
            bookmark_course_id_5: Joi.string().optional(),
            bookmark_course_partner_name_5: Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }

    this.updateCourseBookmarkDetailsValidation = async (user) => {

        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            bookmark_course_id_1: Joi.string().required(),
            bookmark_course_partner_name_1: Joi.string().required(),
            bookmark_course_id_2: Joi.string().optional(),
            bookmark_course_partner_name_2: Joi.string().optional(),
            bookmark_course_id_3: Joi.string().optional(),
            bookmark_course_partner_name_3: Joi.string().optional(),
            bookmark_course_id_4: Joi.string().optional(),
            bookmark_course_partner_name_4: Joi.string().optional(),
            bookmark_course_id_5: Joi.string().optional(),
            bookmark_course_partner_name_5: Joi.string().optional()
        }).options({ abortEarly: false });

        return JoiSchema.validate(user)
    }
}


module.exports = new validateInputDetails();