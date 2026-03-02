const learnerController = require('../../../db_models/learner/leraner-certification.model');
const validateInputDetails = require('../validations/learner-cerification.validation');
const apm = require('../../../middleware/apm');

function learner() {
    this.getCertificate = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getCertificationValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.getCertificateDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.courseRegistration = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.courseRegistartionValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.courseRegistrationDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.courseFeedback = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.courseFeedbackValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.courseFeedbackDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updatecourseStatus = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.courseCompletionValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.courseCompletionStatus(body);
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

module.exports = new learner();