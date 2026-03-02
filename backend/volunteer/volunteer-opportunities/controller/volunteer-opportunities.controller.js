const volOppController = require('../../../db_models/volunteer/volunteer-opportunities.model');
const validateInputDetails = require('../validations/volunteer-opportunities.validation');
const apm = require('../../../middleware/apm');

function volunteer() {

    this.volOppRegistration = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.volOppRegistrationValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await volOppController.volOppRegistrationDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.volOppBookmarkDetails = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.volOppBookmarkDetailsValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await volOppController.volOppBookmarkDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateVolOppBookmarkDetails = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateVolOppBookmarkDetailsValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await volOppController.updateVolOppBookmarkDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getVolOppbookmarkDetails = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getVolOppbookmarkDetailsValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            } else {
                const response = await volOppController.getVolOppbookmarkDetails(body);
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

module.exports = new volunteer();