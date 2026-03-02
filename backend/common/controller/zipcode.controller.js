const zipcodeDBModel = require('../../db_models/common/zipcode.model');
const validateInputDetails = require('../validations/zipcode.validation');

function zipcode() {

    this.getZipcode = async (req, res) => {
        const zipcode = req.params.zipcode;

        try {
            if (!zipcode) {
                res.status(400);
                res.send({ "statusCode": 400, "message": "zipcode is required" });
            } else {
                const response = await zipcodeDBModel.getZipcode(zipcode);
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

    this.updateZipcode = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.checkZipcodeValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await zipcodeDBModel.updateZipcode(body);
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

module.exports = new zipcode();