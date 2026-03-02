const employerTopJobListDbController = require('../../../db_models/employer/employer-top-job-list.model');
const validateInputDetails = require('../validations/employer-top-job-list.validation');
const apm = require('../../../middleware/apm');


function user() {
    
    this.getEmployerTopJobListDetails = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerTopJobListValidation(body);
            
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await employerTopJobListDbController.getEmployerTopJobListDetails(body);
                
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
   
    this.getEmployerCandidateList = async (req, res) => {

        try {
                const response = await employerTopJobListDbController.getEmployerCandidateListDetails();
                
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

module.exports = new user();