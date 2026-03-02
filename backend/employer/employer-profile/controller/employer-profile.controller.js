const profileDbController = require('../../../db_models/employer/employer-profile.model');
const validateInputDetails = require('../validations/employer-profile.validation');
const apm = require('../../../middleware/apm');


function user() {
   
    this.employerProfile = async (req, res) => {
        const body = req.body;
        console.log("body====>",body);
        const params = req.query;
        try {
            let validation = await validateInputDetails.employerProfileValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await profileDbController.employerProfileDetails(body);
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

    this.employerProfileUID = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.employerProfileUIDValidation(body);
           
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await profileDbController.employerProfileUIDDetails(body);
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

    this.getEmployerProfile = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerProfileValidation(body);
           
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
              
            } else {
                const response = await profileDbController.getEmployerProfileDetails(body);
              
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
    this.updateEmployerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query;
        try {
            let validation = await validateInputDetails.updateEmployerProfileValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await profileDbController.updateEmployerProfileDetails(body);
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

    this.employerProfilePercentage = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerProfilePercentageValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await profileDbController.getEmployerProfilePercentage(body);
                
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