const jobViewDbController = require('../../../db_models/jobseeker/job-views.model');
const getJobsByJobId = require('../../../db_models/jobseeker/jobs.model');
const validateInputDetails = require('../validations/job-views.validation');
const apm = require('../../../middleware/apm');


function user() {
    
    this.jobView = async (req, res) => {
        const body = req.body;
        try {
            let result = await getJobsByJobId.getJobsByJobId(body);
            if (result.statusCode === 200) {
                body.employer_id = result.data[0].job_source;
                console.log("body.employer_id", body.employer_id);
                let validation = await validateInputDetails.jobViewValidation(body);
                
                if (validation.error) {
                    res.status(400);
                    res.send({ "statusCode": 400, "message": validation.error.details[0].message });
                    
                } else {
                    const response = await jobViewDbController.jobViewDetails(body);
                    res.status(response.statusCode);
                    res.send(response);
                }
            } else {
                res.send({ "statusCode": 400, "message": "JobId is not present in DB" });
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