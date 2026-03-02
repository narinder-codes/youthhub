const updateUserRoleDBModel = require('../../db_models/common/user-role-tracker.model');
const validateInputDetails = require('../validations/check-partner-EmailRequirement.validation');
const apm = require('../../middleware/apm');

function checkEmailRequirement() {

    this.getEmailRequirement = async (req, res) => {
        const body = req.body.user_id;

        try {
            let validation = await validateInputDetails.checkUserIdValidation(body);
            if (validation.error) {
                // console.log(validation.error.details);
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {

                const keyValuePairs = {
                     'skillify': false ,
                     'niit': true ,
                     'easyshiksha': true,
                     'anudip': true,
                     'edubridge': true
                }

                // res.status(response.statusCode);
                res.send({ "statusCode": 200, "message": "", "data": keyValuePairs });
            }
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

}

module.exports = new checkEmailRequirement();