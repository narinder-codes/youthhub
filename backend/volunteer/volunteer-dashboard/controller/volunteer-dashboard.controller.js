
const validateInputDetails = require('../validations/volunteer-dashboard.validation');
const apm = require('../../../middleware/auth');
const volunteerDashboardDbController = require('../../../db_models/volunteer/volunteer-dashboard.model')


function volunteerDashboard() {

    // this.getLearnerbookmarkCourses = async (req, res) => {
    //     const body = req.body.user_id;
    //     try {
    //         let validation = await validateInputDetails.getLearnerbookmarkCoursesValidation(body);

    //         if (validation.error) {
    //             res.status(400);
    //             res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });
    //         } else {
    //             const response = await upskilllingPreferencesDbController.getLearnerbookmarkCourses(body);
    //             res.status(response.statusCode);
    //             res.send(response);
    //         }
    //     } catch (err) {
    //         res.status(err.statusCode);
    //         res.send(err);
    //         apm.captureError(err);
    //     }
    // }
 
    this.getVolunteerOpportunitiesRegistration = async (req, res) => {
        const body = req.body.user_id;
        const query = req.query.opp_completion_status
        try {
            let validation = await validateInputDetails.getVolunteerOpportunitiesRegistrationValidation(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message, "data": {} });

            } else {
                const response = await volunteerDashboardDbController.getVolunteerOpportunitiesRegistration(body,query); 
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            apm.captureError(err);
        }
    }





}

module.exports = new volunteerDashboard();