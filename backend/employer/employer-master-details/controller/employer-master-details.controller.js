const employerMasterDetailsdbController = require('../../../db_models/employer/employer-master-details.model');
const apm = require('../../../middleware/apm'); 


function user() {

    this.getEmployerMasterDetails = async (req, res) => {
        try { 
                const data = req.params.data;
                const response = await employerMasterDetailsdbController.getEmployerMasterDetails(data);
                 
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