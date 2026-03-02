const learnerController = require('../../../db_models/learner/learner-profile.model');
const validateInputDetails = require('../validations/learner-profile.validation');
const apm = require('../../../middleware/apm');
const learnerProfileDbController = require('../../../db_models/learner/learner-profile.model');


function learner() {

    this.saveLearnerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query; 
        console.log("userId---learner", body);
        try {
            let validation = await validateInputDetails.saveLearnerProfileValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.saveLearnerProfileDetails(body);
                await learnerProfileDbController.learnerProfilePercentage(body, params);
                 
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateLearnerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query;
        console.log("userId---learner", body);
        try {
            let validation = await validateInputDetails.updateLearnerProfileValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.updateLearnerProfileDetails(body);
                await learnerProfileDbController.learnerProfilePercentage(body, params);
                 
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getLearnerProfile = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getLearnerProfileValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.getLearnerProfileDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getLearnerProfileCompletion = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getLearnerProfileCompletionValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await learnerController.getLearnerProfileCompletionDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.learnerProfileCompletion = async (req, res) => {
        const body = req.body;
        const params = req.query; 
        console.log("userId---learner", body);
        try {
            
            const response = await learnerProfileDbController.learnerProfilePercentage(body, params);
           
            res.status(response.statusCode);
            res.send(response);
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

}

module.exports = new learner();