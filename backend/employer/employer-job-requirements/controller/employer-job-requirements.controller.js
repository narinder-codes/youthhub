const employerJobRequirementsDbController = require('../../../db_models/employer/employer-job-requirements.model');
const validateInputDetails = require('../validations/employer-job-requirements.validation');
const apm = require('../../../middleware/apm');


function user() {
   
    this.employerJobRequirements = async (req, res) => {
        const body = req.body;
        console.log("body====>",body);
        try {
            let validation = await validateInputDetails.employerJobRequirementsValidation(body);
            
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerJobRequirementsDbController.employerJobRequirements(body);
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
    this.getEmployerJobRequirements = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerJobRequirementsValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerJobRequirementsDbController.getEmployerJobRequirements(body);
               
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
    this.updateEmployerJobRequirements = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateEmployerJobRequirementsValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerJobRequirementsDbController.updateEmployerJobRequirements(body);
                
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