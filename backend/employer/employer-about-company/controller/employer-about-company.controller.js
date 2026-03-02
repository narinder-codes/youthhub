const employerAboutCompanyDbController = require('../../../db_models/employer/employer-about-company.model');
const validateInputDetails = require('../validations/employer-about-company.validation');
const profileDbController = require('../../../db_models/employer/employer-profile.model');
const apm = require('../../../middleware/apm');


function user() {
    
    this.employerAboutCompany = async (req, res) => {
        const body = req.body;
        console.log("body====>",body);
        const params = req.query;
        try {
            let validation = await validateInputDetails.employerAboutCompanyValidation(body);
            
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerAboutCompanyDbController.employerAboutCompany(body);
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
    this.getEmployerAboutCompany = async (req, res) => {
        const body = req.body.user_id;
        
        try {
            let validation = await validateInputDetails.getEmployerAboutCompanyValidation(body);
           
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerAboutCompanyDbController.getEmployerAboutCompany(body);
                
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
    this.updateEmployerAboutCompany = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateEmployerAboutCompanyValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await employerAboutCompanyDbController.updateEmployerAboutCompany(body);
               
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