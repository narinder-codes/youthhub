const appVersionDBModel = require('../../db_models/app-version/app-version.model');
const validateInputDetails = require('../validations/app-version.validation');
const apm = require('../../middleware/apm');

function appVersion() {

    this.updateAppVersion = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateAppVersionValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await appVersionDBModel.updateAppVersionDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.loadAppVersion= async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.loadAppVersionValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await appVersionDBModel.loadAppVersionDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getAppVersion= async (req, res) => {
        const body = req.body;
        try {
            const response = await appVersionDBModel.getAppVersionDetails(body);
            res.status(response.statusCode);
            res.send(response);
            
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new appVersion();