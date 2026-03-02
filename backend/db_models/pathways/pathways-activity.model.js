const dbConnection = require('../db');


function PathwaysAdminDBModel() {

    this.getPathwaysActivityDetailsDB = async (phoneNumber) => {
        console.log("user_id: ", phoneNumber);
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_pathway_user_activity_vw where user_phone_number = $1`, [phoneNumber]);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User activity details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateActivityStatusDetailsDB = async (body, user_id) => {
        console.log('body', body);
       
        try {
            let result = await dbConnection.getClient().query(`select * from pathways.get_pathway_user_activity_vw WHERE user_phone_number= $1`, [user_id]);
            console.log("db result", result.rows[0]);
            let pathway_id = body.pathway_id;
            let activity_id = body.activity_id;
            let activity_current_status = body.activity_current_status;
            
                await dbConnection.getClient().query(`call pathways.create_update_user_activity($1, $2, $3, $4, $5)`, ['UPDATE', user_id, pathway_id, activity_id, activity_current_status]);

            console.log('inside db model');
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.getPathwaysSummaryAssignedDetailsDB = async (phoneNumber) => {
        console.log("user_id: ", phoneNumber);
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_user_pathway_summary_assigned_vw where user_phone_number = $1`, [phoneNumber]);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User pathway summary details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getPathwaysSummaryInprogressDetailsDB = async (phoneNumber) => {
        console.log("user_id: ", phoneNumber);
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_user_pathway_summary_inprogress_vw where user_phone_number = $1`, [phoneNumber]);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User pathway summary details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getPathwaysSummaryCompletedDetailsDB = async (phoneNumber) => {
        console.log("user_id: ", phoneNumber);
        try {
            const result = await dbConnection.getClient().query(`select * from pathways.get_user_pathway_summary_completed_vw where user_phone_number = $1`, [phoneNumber]);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User pathway summary details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getPathwaysSummaryDetailsDB = async (phoneNumber) => {
        console.log("user_id: ", phoneNumber);
        try {
            const result = await dbConnection.getClient().query(`SELECT * FROM pathways.get_user_pathway_summary_by_status_vw where user_phone_number = $1`, [phoneNumber]);
            console.log("result--------------", result.rows[0]);

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User pathway summary details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }



      this.getPathwaysDetailsById = async (pathwayId) => {
        try {
          const result = await dbConnection
            .getClient()
            .query(`select * from pathways.get_pathways_vw WHERE pathway_id = $1`, [
                pathwayId,
            ]);
          console.log("Result ", result);
    
          if (result.rows.length === 0) {
            return { statusCode: 200, message: "No record found", data: {} };
          }
          const activityResult = await dbConnection
            .getClient()
            .query(
              `select * from pathways.get_pathway_activites_vw WHERE pathway_id = $1`,
              [pathwayId]
            );
          console.log("Activity Result ", activityResult);
    
          if (activityResult.rows.length === 0) {
            return { statusCode: 200, message: "", data: result.rows };
          }
          //   const finalResult = [...result.rows, ...activityResult.rows];
          //   let finalResult = (result.rows[0].activities = []);
          let finalResult = result.rows;
          if (!finalResult[0].activities) {
            finalResult[0].activities = [];
          }
          finalResult[0].activities.push(...activityResult.rows);
          console.log("Final result ", finalResult);
          return {
            statusCode: 200,
            message: "",
            data: finalResult,
          };
        } catch (err) {
          console.log("err from db====>", err);
          throw { statusCode: 500, message: err, data: {} };
        }
      };

}

module.exports = new PathwaysAdminDBModel();