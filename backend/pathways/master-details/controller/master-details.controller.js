const masterDetailsdbController = require('../../../db_models/pathways/master-details.model');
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

    this.getInstitutionCode = async (req, res) => {
        try {
                const response = await masterDetailsdbController.getInstitutionCode();
                res.status(response.statusCode);
                res.send(response);   
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getProgrammeCode = async (req, res) => {
        try {
                const response = await masterDetailsdbController.getProgrammeCode();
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