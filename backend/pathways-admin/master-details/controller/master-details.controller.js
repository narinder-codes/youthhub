const masterDetailsdbController = require('../../../db_models/pathways-admin/master-details.model');
const apm = require('../../../middleware/apm');

function user() {
    this.getMasterDetails = async (req, res) => {
        try {
                const response = await masterDetailsdbController.getMasterDetails();
                res.status(response.statusCode);
                res.send(response);   
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
}

module.exports = new user();