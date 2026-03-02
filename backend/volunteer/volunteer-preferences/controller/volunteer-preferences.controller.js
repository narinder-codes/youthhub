const validateInputDetails = require('../validations/volunteer-preferences.validation');
const apm = require('../../../middleware/auth');
const volunteerPreferencesDbController = require('../../../db_models/volunteer/volunteer-preferences.model')
const volunteerProfileDBController = require('../../../db_models/volunteer/volunteer-profile.model');

function preferences() {

    this.volunteerPreferences = async (req, res) => {
        const body = req.body;
        const params = req.query;

        try {
            let validation = await validateInputDetails.volunteerPreferencesValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await volunteerPreferencesDbController.volunteerPreferences(body);
                await volunteerProfileDBController.volunteerProfilePercentage(body, params)
                
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateVolunteerPreferences = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateVolunteerPreferencesValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                console.log("body-----------", body);
                const response = await volunteerPreferencesDbController.updatevolunteerPreferences(body);
                console.log("after db");
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getVolunteerPreferences = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getVolunteerPreferencesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await volunteerPreferencesDbController.getVolunteerPreferences(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getVolunteerbookmarkOpportunities = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getVolunteerbookmarkOpportunitiesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await upskilllingPreferencesDbController.getVolunteerbookmarkOpportunities(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
 
    this.getVolunteerOpportunityRegistration = async (req, res) => {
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


    this.opportunityBookmarkDetails = async (req, res) => {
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

    this.updateOpporunityBookmarkDetails = async (req, res) => {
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