const employerAboutJobDbController = require('../../../db_models/employer/employer-about-job.model');
const validateInputDetails = require('../validations/employer-about-job.validation');
const apm = require('../../../middleware/apm');


function user() {
    this.employerAboutJob = async (req, res) => {
        const body = req.body;
        console.log("body====>",body);
        try {
            let validation = await validateInputDetails.employerAboutJobValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerAboutJobDbController.employerAboutJob(body);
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
    this.getEmployerAboutJob = async (req, res) => {
        const body = req.body;
        body.job_id = req.query.job_id;
        try {
            let validation = await validateInputDetails.getEmployerAboutJobValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await employerAboutJobDbController.getEmployerAboutJob(body);
                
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
    this.updateEmployerAboutJob = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateEmployerAboutJobValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerAboutJobDbController.updateEmployerAboutJob(body);
               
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