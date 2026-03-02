const employerCompanyDetailsDbController = require('../../../db_models/employer/employer-company-details.model');
const profileDbController = require('../../../db_models/employer/employer-profile.model');
const validateInputDetails = require('../validations/employer-company-details.validation');
const apm = require('../../../middleware/apm');


function user() {
    this.employerCompanyDetails = async (req, res) => {
        const body = req.body;
        console.log("body====>",body);
        const params = req.query;
        try {
            let validation = await validateInputDetails.employerCompanyDetailsValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerCompanyDetailsDbController.employerCompanyDetails(body);
                await profileDbController.employerProfilePercentage(body, params);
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
    this.getEmployerCompanyDetails = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerCompanyDetailsValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await employerCompanyDetailsDbController.getEmployerCompanyDetails(body);
               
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
    this.updateEmployerCompanyDetails = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateEmployerCompanyDetailsValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerCompanyDetailsDbController.updateEmployerCompanyDetails(body);
                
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