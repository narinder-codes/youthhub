const additionalInfoDbController = require('../../../db_models/jobseeker/additional-info.model');
const validateInputDetails = require('../validations/additional-info.validation');
const apm = require('../../../middleware/apm');

function user() {
    this.additionalInfo = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.additionalInfoValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await additionalInfoDbController.additionalInfo(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getAdditionalInfo = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getAdditionalInfoValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await additionalInfoDbController.getAdditionalInfo(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateAdditionalInfo = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateAdditionalInfoValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await additionalInfoDbController.updateAdditionalInfo(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new user();
