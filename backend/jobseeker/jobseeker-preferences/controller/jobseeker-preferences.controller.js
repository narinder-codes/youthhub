const apm = require('../../../middleware/apm');

const preferencesDbController = require('../../../db_models/jobseeker/jobseeker-preferences.model');
const profileDBModel = require('../../../db_models/jobseeker/jobseeker-profile.model');
const validateInputDetails = require('../validations/jobseeker-preferences.validation');


function user() {
    this.preferences = async (req, res) => {
        const body = req.body;
        const params = req.query;
        console.log("body------>",body);

        try {
            let validation = await validateInputDetails.preferencesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data":{} });
               
            } else {
                const response = await preferencesDbController.preferences(body);
                await profileDBModel.profilePercentage(body, params)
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
    this.getPreferences = async (req, res) => {
        const body = req.body.user_id;

        try {
            let validation = await validateInputDetails.getPreferencesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await preferencesDbController.getPreferences(body);
                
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
    this.updatePreferences = async (req, res) => {
        const body = req.body;

        try {
            let validation = await validateInputDetails.updatePreferencesValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data":{} });
                
            } else {
                const response = await preferencesDbController.updatePreferences(body);
                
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