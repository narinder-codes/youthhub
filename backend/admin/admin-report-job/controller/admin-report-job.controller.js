const apm = require('../../../middleware/apm');
const validateInputDetails = require('../validations/admin-report-job.validation');
const adminDBController = require('../../../db_models/admin/admin-report-job.model');

function user() {

    this.getReportJobs = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getReportJobsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await adminDBController.getReportJobsDetails(body);
                // console.log(`Created.`, response);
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

    this.getAdminReportJobs = async (req, res) => {
        const body = req.body.user_id;
        let job_id = req.query.job_id;
        console.log('job_id: ' + job_id);
        try {
            let validation = await validateInputDetails.getAdminReportJobsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await adminDBController.getAdminReportJobsDetails(body, job_id);
                // console.log(`Created.`, response);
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

    this.adminReportJobs = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.adminReportJobsValidation(body);
            console.log("validation", validation);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await adminDBController.adminReportJobsDetails(body);
                // console.log(`Created.`, response);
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

module.exports = new user();