const masterDetailsdbController = require('../../../db_models/jobseeker/master-details.model');
const apm = require('../../../middleware/apm');


function user() {
    this.getMasterDetails = async (req, res) => {
        try {
            
                const response = await masterDetailsdbController.getMasterDetails();
                
                res.status(response.statusCode);
                res.send(response);
               
            
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.getMasterDetails1 = async (req, res) => {
        try {
                
                const data = req.params.data;
                const response = await masterDetailsdbController.getMasterDetails1(data);
                
                res.status(response.statusCode);
                res.send(response);
                
            
        } catch (err) {
            console.log("err====>", err);
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

}

module.exports = new user();