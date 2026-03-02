const validateInputDetails = require('../validations/activities.validation');
const activitiesdbController = require('../../../db_models/pathways-admin/activities.model');

function activities() {

    this.getActivities = async (req, res) =>{
        const body = req.body.user_id;
        try{
            let validation = await validateInputDetails.getActivitiesDetailsValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
             
            } else {
                const response = await activitiesdbController.getActivityDetails(body);                
                res.status(response.statusCode);
                res.send(response); 
            }
        }
        catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    this.getActivityById = async (req, res) =>{
       
        const body = req.body;

        try{
            let validation = await validateInputDetails.getActivitiesDetailsByIdValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
             
            } else {
                const response = await activitiesdbController.getActivityByActivityId(body);                
                res.status(response.statusCode);
                res.send(response); 
            }
        }
        catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    this.getActivityId = async (req, res) =>{
        const body = req.body.user_id;
        try{
            let validation = await validateInputDetails.getActivityIdValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
             
            } else {
                const response = await activitiesdbController.getActivityId(body);                
                res.status(response.statusCode);
                res.send(response); 
            }
        }
        catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    // this.createActivity = async (req, res) => {
    //     const body = req.body;
    //     console.log('body is', body);
    //     try {
    //         let validation = await validateInputDetails.createPathwayActivityValidation(body);
    //         console.log('After validation');
    //         if (validation.error) {
    //             res.status(400);
    //             res.send({ "statusCode": 400, "message": validation.error.details[0].message });
    //         } else {
    //             const response = await activitiesdbController.createActivityDetails(body);
    //             res.status(response.statusCode);
    //             res.send(response);
    //         }
    //     } catch (err) {
    //         res.status(err.statusCode);
    //         res.send(err);
    //         //apm.captureError(err);
    //     }
    // }

    this.createActivity = async (req, res) => {
        const body = req.body;
        console.log("body------>", body);

        try {
            let validation = await validateInputDetails.createActivityValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await activitiesdbController.createActivityDetails(body);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateActivity= async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.updateActivityValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await activitiesdbController.updateActivityDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.CSVMappingActivity = async (req, res) => {
        const body = req.body;
        console.log("body------>", body);

        try {
            let validation = await validateInputDetails.CSVMappingActivityValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await activitiesdbController.CSVMappingActivityDetails(body);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateCSVMappingActivity = async (req, res) => {
        const body = req.body;
        console.log("body------>", body);

        try {
            let validation = await validateInputDetails.updateCSVMappingActivityValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await activitiesdbController.updateCSVMappingActivityDetails(body);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}
module.exports = new activities();