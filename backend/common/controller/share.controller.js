const shareDBModel = require('../../db_models/common/share.model');
const validateInputDetails = require('../validations/share.validation');

function share() {

    this.enableDisableShare = async (req, res) => {
        const body = req.body;
        try {
            let validation = await validateInputDetails.enableDisableShareDBModel(body);
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await shareDBModel.enableDisableShare(body);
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

module.exports = new share();