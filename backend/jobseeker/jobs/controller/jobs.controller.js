const apm = require('../../../middleware/apm');

const jobsDbController = require('../../../db_models/jobseeker/jobs.model');
const validateInputDetails = require('../validations/jobs.validation');


function user() {

    //bookmark
    this.bookmarkDetails = async (req, res) => {
        const body = req.body;
         console.log("body------>", body);
        // req.body.phone_number = req.auth.preferred_username;

        try {
            let validation = await validateInputDetails.bookmarkValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.bookmarkDetails(body);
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
    this.getBookmarkDetails = async (req, res) => {
        // const body = req.body;
        // const phone_number = req.auth.preferred_username;
        const body = req.body.user_id;

        try {
            let validation = await validateInputDetails.getBookmarkValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data":"" });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.getBookmarkDetails(body);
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
    this.updateBookmarkDetails = async (req, res) => {
        const body = req.body;
        // req.body.phone_number = req.auth.preferred_username;

        try {
            let validation = await validateInputDetails.updateBookmarkValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.updateBookmarkDetails(body);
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

    //applied jobs
    this.appliedJobsDetails = async (req, res) => {
        const body = req.body;
        //console.log("body------>", body);
        // req.body.phone_number = req.auth.preferred_username;

        try {
            // let validation = await validateInputDetails.appliedJobsValidation(body);

            // if (validation.error) {
            //     // console.log(validation.error.details);
            //     res.status(400);
            //     res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            //     apm.captureError(validation.error.details[0].message);
            // } else {
                const response = await jobsDbController.appliedJobs(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            //}
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    this.getAppliedJobsDetails = async (req, res) => {
        // const body = req.body;
        // const phone_number = req.auth.preferred_username;
        const body = req.body.user_id;

        try {
            let validation = await validateInputDetails.getAppliedJobsValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.getAppliedJobs(body);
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
    this.updateAppliedJobsDetails = async (req, res) => {
        const body = req.body;
        // req.body.phone_number = req.auth.preferred_username;

        try {
            //let validation = await validateInputDetails.updateAppliedJobsValidation(body);

            // if (validation.error) {
            //     // console.log(validation.error.details);
            //     res.status(400);
            //     res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
            //     apm.captureError(validation.error.details[0].message);
            // } else {
                const response = await jobsDbController.updateAppliedJobs(body);
                // console.log(`Created.`, response);
                res.status(response.statusCode);
                res.send(response);
                //apm.captureError(response);
            //}
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    //report jobs
    this.reportJobs = async (req, res) => {
        const body = req.body;
        //console.log("body------>", body);
        // req.body.phone_number = req.auth.preferred_username;

        try {
            let validation = await validateInputDetails.reportJobs(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.reportJobs(body);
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

    this.getReportJobs = async (req, res) => {
        // const body = req.body;
        // const phone_number = req.auth.preferred_username;
        const body = req.body.user_id;
        let job_id = req.query.job_id;
        let job_source = req.query.job_source;
        let account_login_id_of_initiator = req.query.account_login_id_of_initiator;
        console.log('job_id: ' + job_id);

        try {
            let validation = await validateInputDetails.getReportJobs(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data":{} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.getReportJobs(job_id, job_source, account_login_id_of_initiator);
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

    //filter profile
    this.selectedFilters = async (req, res) => {
        const body = req.body;
        //console.log("body===>", body);
        // req.body.phone_number = req.auth.preferred_username;

        try {
            // let validation = await validateInputDetails.filterValidation(body);
            // if (validation.error) {
            //     // console.log(validation.error.details);
            //     res.status(400);
            //     res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            // } else {
            const response = await jobsDbController.filter(body);
            // console.log(`Created.`, response);
            res.status(response.statusCode);
            res.send(response);
            //apm.captureError(response);
            // }

        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getSelectedFilters = async (req, res) => {
        // const phone_number = req.auth.preferred_username;
        const body = req.body.user_id
        try {
            // let validation = await validateInputDetails.getFilterValidation(body);
            // // console.log(validation);
            // if (validation.error) {
            //     // console.log(validation.error.details);
            //     res.status(400);
            //     res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            // } else {
            const response = await jobsDbController.getFilter(body);
            // console.log(`Created.`, response);
            res.status(response.statusCode);
            res.send(response);
            //apm.captureError(response);
            // }

        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updateSelectedFilters = async (req, res) => {
        const body = req.body;
        // req.body.phone_number = req.auth.preferred_username;

        try {
            // let validation = await validateInputDetails.updateFilterValidation(body);

            // if (validation.error) {
            //     // console.log(validation.error.details);
            //     res.status(400);
            //     res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            // } else {
            const response = await jobsDbController.updateFilter(body);
            // console.log(`Created.`, response);
            res.status(response.statusCode);
            res.send(response);
            //apm.captureError(response);
            // }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    //jobs by jobid
    this.getJobsByJobId = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.getJobsByJobIdValidation(body);

            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data":{} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.getJobsByJobId(body);
                // console.log(`Created.`, response);
                // res.status(response.statusCode);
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

    //delete posted job
     this.deletePostedJob = async (req, res) => {
        const body = req.body;
        //console.log("body------>", body);
        // req.body.phone_number = req.auth.preferred_username;

        try {
            let validation = await validateInputDetails.deletePostedJobValidation(body);

            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                //apm.captureError(validation.error.details[0].message);
            } else {
                const response = await jobsDbController.deletePostedJob(body);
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