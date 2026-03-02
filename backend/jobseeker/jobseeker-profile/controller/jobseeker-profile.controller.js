const profileDbController = require('../../../db_models/jobseeker/jobseeker-profile.model');
const validateInputDetails = require('../validations/jobseeker-profile.validation');
const apm = require('../../../middleware/apm');
const keycloakClient = require('../../../keycloak/client/keycloak.client');


function user() {
    this.jobseekerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query;
        try {
            let validation = await validateInputDetails.jobseekerProfileValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await profileDbController.jobseekerProfileDetails(body);
                await profileDbController.profilePercentage(body, params);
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
    this.getJobseekerProfile = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getJobseekerProfileValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
             
            } else {
                const response = await profileDbController.getJobseekerProfileDetails(body);
                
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
    this.updateJobseekerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query;
        try {
            let validation = await validateInputDetails.updateJobseekerProfileValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await profileDbController.updateJobseekerProfileDetails(body);
                await profileDbController.profilePercentage(body, params);
               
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

    this.profilePercentage = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getProfilePercentageValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await profileDbController.getProfilePercentage(body);
                
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.jobseekerProfileCompletion = async (req, res) => {
        const body = req.body;
        const params = req.query; 
        console.log("userId---learner", params.email_verification_popup);
        try {
            
            const response = await profileDbController.profilePercentage(body, params);
           
            res.status(response.statusCode);
            res.send(response);
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.jobseekerProfileUID = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.jobseekerProfileUIDValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await profileDbController.jobseekerProfileUIDDetails(body);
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
  
    this.jobseekerEmailVerified = async (req, res) => {
        const body = req.body;
        const params = req.query;
        try {
            let validation = await validateInputDetails.jobseekerEmailVerifiedValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await profileDbController.jobseekerEmailVerifiedDetails(body, params);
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

    this.deleteAccount = async(req, res) =>{
        const body = req.body;
        let user_id = req.body.user_id;
        console.log('user_id', req.body.user_id);
        try{
            let validation = await validateInputDetails.deleteAccountValidation(body);
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else{
                const response = await profileDbController.deleteAccountDetails(body);
                if(response.statusCode == 200) {
                    await keycloakClient.deleteKCUser(user_id);
                }
                res.status(response.statusCode);
                res.send(response);
            }
        } catch(err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new user();