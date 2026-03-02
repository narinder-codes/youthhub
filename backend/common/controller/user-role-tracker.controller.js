const updateUserRoleDBModel = require('../../db_models/common/user-role-tracker.model');
const validateInputDetails = require('../validations/user-role-tracker.validation');
const apm = require('../../middleware/apm');

function userRole() {

    this.updateUserRole = async (req, res) => {
        const body = req.body;

        try {
            let validation = await validateInputDetails.updateUserRoleValidation(body);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await updateUserRoleDBModel.updateUserRoleTracker(body);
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

module.exports = new userRole();