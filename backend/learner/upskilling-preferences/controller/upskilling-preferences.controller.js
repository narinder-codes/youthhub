
const validateInputDetails = require('../validations/upskilling-preferences.validation');
const apm = require('../../../middleware/learnerAuth');
const upskilllingPreferencesDbController = require('../../../db_models/learner/upskilling-preferences.model')
const learnerProfileDBController = require('../../../db_models/learner/learner-profile.model');

function preferences() {

    this.upskillingPreferences = async (req, res) => {
        const body = req.body;
        const params = req.query;

        try {
            let validation = await validateInputDetails.upskilingPreferencesValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await upskilllingPreferencesDbController.upskilingPreferences(body);
                await learnerProfileDBController.learnerProfilePercentage(body, params)
                
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updatePreferences = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updatePreferencesValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await upskilllingPreferencesDbController.updateLearningPreferences(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getUpskillingPreferences = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getLearnerPreferencesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await upskilllingPreferencesDbController.getLearnerPreferences(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getLearnerbookmarkCourses = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getLearnerbookmarkCoursesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await upskilllingPreferencesDbController.getLearnerbookmarkCourses(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
 
    this.getLearnerCourseRegistration = async (req, res) => {
        const body = req.body.user_id;
        const query = req.query.course_completion_status
        try {
            let validation = await validateInputDetails.getLearnerCourseRegistrationValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });

            } else {
                const response = await upskilllingPreferencesDbController.getLearnerCourseRegistration(body,query); 
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }


    this.courseBookmarkDetails = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.courseBookmarkDetailsValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await upskilllingPreferencesDbController.courseBookmarkDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateCourseBookmarkDetails = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateCourseBookmarkDetailsValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await upskilllingPreferencesDbController.updateCourseBookmarkDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }


}

module.exports = new preferences();