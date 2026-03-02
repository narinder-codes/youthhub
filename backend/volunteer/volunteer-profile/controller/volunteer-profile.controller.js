const volunteerController = require('../../../db_models/volunteer/volunteer-profile.model');
const validateInputDetails = require('../validations/volunteer-profile.validation');
const apm = require('../../../middleware/apm');
const volunteerProfileDbController = require('../../../db_models/volunteer/volunteer-profile.model');


function volunteer() {

    this.saveVolunteerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query; 
        console.log("userId---volunteer", body);
        try {
            let validation = await validateInputDetails.saveVolunteerProfileValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await volunteerController.saveVolunteerProfileDetails(body);
                await volunteerProfileDbController.volunteerProfilePercentage(body, params);
                 
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateVolunteerProfile = async (req, res) => {
        const body = req.body;
        const params = req.query;
        console.log("userId---volunteer", body);
        try {
            let validation = await validateInputDetails.updateVolunteerProfileValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await volunteerController.updateVolunteerProfileDetails(body);
                await volunteerProfileDbController.volunteerProfilePercentage(body, params);
                 
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getVolunteerProfile = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getVolunteerProfileValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await volunteerController.getVolunteerProfileDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getVolunteerProfileCompletion = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getVolunteerProfileCompletionValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await volunteerController.getVolunteerProfileCompletionDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.volunteerProfileCompletion = async (req, res) => {
        const body = req.body;
        const params = req.query; 
        console.log("userId---volunteer", body);
        try {
            
            const response = await volunteerProfileDbController.volunteerProfilePercentage(body, params);
           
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

module.exports = new volunteer();