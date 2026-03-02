const dashboardDbController = require('../../../db_models/employer/employer-dashboard.model');
const validateInputDetails = require('../validations/employer-dashboard.validation');
const apm = require('../../../middleware/apm');


function user() {
    this.getEmployerDashboardCount = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
              
            } else {
                const response = await dashboardDbController.getEmployerDashboardCountDetails(body);
               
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

    this.getEmployerDashboardApplicants = async (req, res) => {
        const body = req.body;
        body.job_id = req.params.job_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardApplicantsValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await dashboardDbController.getEmployerDashboardApplicantsDetails(body);
                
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

    this.getEmployerDashboardOpenPosition = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
           
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await dashboardDbController.getEmployerDashboardOpenPositionDetails(body);
                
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

    this.getEmployerDashboardApplications = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
            
            if (validation.error) {
               
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await dashboardDbController.getEmployerDashboardApplicationsDetails(body);
              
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

    this.getEmployerDashboardTotalViews = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await dashboardDbController.getEmployerDashboardTotalViewsDetails(body);
               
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

    this.getEmployerDashboardTotalHires = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
               
            } else {
                const response = await dashboardDbController.getEmployerDashboardTotalHiresDetails(body);
             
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

    this.getEmployerDashboardJobseekerViewedDetails = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
            
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await dashboardDbController.getEmployerDashboardJobseekerViewedDetails(body);
                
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

    this.getEmployerDashboardJobseekerHiredDetails = async (req, res) => {
        const body = req.body.user_id;
        try {
            let validation = await validateInputDetails.getEmployerDashboardValidation(body);
            
            if (validation.error) {
                
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await dashboardDbController.getEmployerDashboardJobseekerHiredDetails(body);
                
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
        const body = req.params.jobseeker_id; 
        try {
            let validation = await validateInputDetails.getJobseekerProfileValidation(body);
             
            if (validation.error) {
                 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                 
            } else {
                const response = await dashboardDbController.getJobseekerProfileDetails(body);
                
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

    this.getJobseekerEducationDetails = async (req, res) => { 
        const body = req.params.jobseeker_id;

        try {
            let validation = await validateInputDetails.getJobseekerEducationValidation(body);

            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                 
            } else {
                const response = await dashboardDbController.getJobseekerEducationDetails(body);
                 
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

    this.getJobseekerExperienceDetails = async (req, res) => { 
        const body = req.params.jobseeker_id;

        try {
            let validation = await validateInputDetails.getJobseekerExperienceValidation(body);

            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                 
            } else {
                const response = await dashboardDbController.getJobseekerExperienceDetails(body);
                 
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

    this.getJobseekerSkillDetails = async (req, res) => {
         
        const body = req.params.jobseeker_id;

        try {
            let validation = await validateInputDetails.getJobseekerSkillsValidation(body);

            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await dashboardDbController.getJobseekerSkills(body);
                 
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

    this.getJobseekerAdditionalInfoDetails = async (req, res) => {
        
        const body = req.params.jobseeker_id; 
        try {
            let validation = await validateInputDetails.getJobseekerAdditionalInfoValidation(body);
             
            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                 
            } else {
                const response = await dashboardDbController.getJobseekerAdditionalInfo(body);
                 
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

    this.getJobseekerResume = async (req, res) => {
        const body = req.params.jobseeker_id; 
        try {
            let validation = await validateInputDetails.getJobseekerResumeValidation(body);
             
            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                 
            } else {
                const response = await dashboardDbController.getJobseekerResumeDetails(body);
                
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

    this.updateEmployerDashboardJobStatus = async (req, res) => {
        const body = req.body; 
        try {
            let validation = await validateInputDetails.employerDashboardJobStatusValidation(body);
             
            if (validation.error) {
                 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                
            } else {
                const response = await dashboardDbController.employerDashboardJobStatus(body);
                 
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

    this.getEmployerDashboardJobStatus = async (req, res) => {
        const body={};
        body.jobseeker_id = req.query.jobseeker_id;
        body.job_id = req.query.job_id;
        body.user_id = req.body.user_id; 
        try {
            let validation = await validateInputDetails.getEmployerDashboardJobStatus(body);
             
            if (validation.error) { 
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
                 
            } else {
                const response = await dashboardDbController.getEmployerDashboardJobStatus(body);
                 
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