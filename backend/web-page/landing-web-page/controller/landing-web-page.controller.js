const landingWebPageDBModel = require('../../../db_models/web-page/landing-web-page.model');
const apm = require('../../../middleware/apm');

function user() {

    this.getPartner = async (req, res) => {
        try {
                const response = await landingWebPageDBModel.getPartnerDetails();
                res.status(response.statusCode);
                res.send(response);
            
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getFeedback = async (req, res) => {
        try {
                const response = await landingWebPageDBModel.getFeedbackDetails();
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