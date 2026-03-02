const dbConnection = require('../db');

function jobViewDbController() {

    
    this.jobViewDetails = async (body) => {
        console.log("body========>",body);
        const user_id = body.user_id;
        const job_id = body.job_id[0];
        const employer_id = body.employer_id;
        console.log("job_id========>",job_id,typeof(job_id));

        try {
            
            await dbConnection.getClient().query(`call public.create_update_job_views($1, $2, $3, $4)`, ['INSERT', `${user_id}`, `${job_id}`, `${employer_id}`]);
            
          
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        
        }
    }

  


}

module.exports = new jobViewDbController();