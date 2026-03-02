const dbConnection = require('../db');
let config = require('../../config/config.json');
const env = require('../../config/env');

function activitiesdbController() {

    this.getActivityDetails = async(auth) =>{

        const user_id = auth;
        console.log("user_id ", user_id);
        try{
            const result = await dbConnection.getClient().query(`select * from pathways.get_activites_vw ORDER BY activity_id DESC`);;
            console.log("Result ", result);

            if(result.rows.length === 0){
                return { "statusCode": 200, "message": "No record found", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch(err){
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }
    this.getActivityByActivityId = async(body) =>{

        const pathway_id = body.pathway_id;
        const activity_id = body.activity_id;

        console.log("Details ", body);
        try{
            const result = await dbConnection.getClient().query(`select * from pathways.get_pathway_activites_vw WHERE pathway_id = $1 AND activity_id = $2`, [pathway_id, activity_id]);;
            console.log("Result ", result);

            if(result.rows.length === 0){
                return { "statusCode": 200, "message": "No record found", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch(err){
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getActivityId = async(auth) =>{

        const user_id = auth;
        console.log("user_id ", user_id);
        try{

            const result = await dbConnection.getClient().query(`select * from pathways.get_next_activity_id_vw`);
            console.log("Result ", result);

            if(result.rows.length === 0){
                return { "statusCode": 200, "message": "No Id found", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch(err){
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.createActivityDetails = async (body) => {
        console.log("body====>", body.activity);
        const activity = body.activity;
    
        try {
          for (const element of activity) {
            let activity_id = 0;
            let activity_name = element.activity_name;
            let activity_code_from_source = element.activity_code_from_source;
            let activity_offered_by_partner = element.activity_offered_by_partner;
            let activity_category = element.activity_category;
            let activity_artefact_url = element.activity_artefact_url;
            let activity_desciption = element.activity_desciption;
            let time_to_complete = element.time_to_complete;
            let time_measurements = element.time_measurements;
            let activity_link = element.activity_link;
            let activity_cost = element.activity_cost;
            let activity_partner_logo = element.activity_partner_logo;
            let activity_cover_image = element.activity_cover_image;
            let admin_name = element.admin_name;
            let active = element.active;
    
            await dbConnection.getClient().query(`call pathways.create_update_activity($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`, ["INSERT", activity_id, `${activity_name}`, `${activity_code_from_source}`, `${activity_offered_by_partner}`, `${activity_category}`, `${activity_artefact_url}`, `${activity_desciption}`, time_to_complete, `${time_measurements}`, `${activity_link}`, activity_cost, `${activity_partner_logo}`, `${activity_cover_image}`, `${admin_name}`, active]);
          }
    
          return { statusCode: 201, message: "Created", data: {} };
        } catch (err) {
          console.log("err from db====>", err);
          throw { statusCode: 500, message: err, data: {} };
        }
      };
    
    
      this.updateActivityDetails = async (body) => {
    
        console.log("body====>", body.activity);
        const activity = body.activity;
    
        try {
          for (const element of activity) {
            let activity_id = element.activity_id;
            let activity_name = element.activity_name;
            let activity_code_from_source = element.activity_code_from_source;
            let activity_offered_by_partner = element.activity_offered_by_partner;
            let activity_category = element.activity_category;
            let activity_artefact_url = element.activity_artefact_url;
            let activity_desciption = element.activity_desciption;
            let time_to_complete = element.time_to_complete;
            let time_measurements = element.time_measurements;
            let activity_link = element.activity_link;
            let activity_cost = element.activity_cost;
            let activity_partner_logo = element.activity_partner_logo;
            let activity_cover_image = element.activity_cover_image;
            let admin_name = element.admin_name;
            let active = element.active;
    
            await dbConnection.getClient().query(`call pathways.create_update_activity($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`, ["UPDATE", activity_id, `${activity_name}`, `${activity_code_from_source}`, `${activity_offered_by_partner}`, `${activity_category}`, `${activity_artefact_url}`, `${activity_desciption}`, time_to_complete, `${time_measurements}`, `${activity_link}`, activity_cost, `${activity_partner_logo}`, `${activity_cover_image}`, `${admin_name}`, active]);
          }
    
          return { statusCode: 200, message: "Updated", data: {} };
        } catch (err) {
          console.log("err from db====>", err);
          throw { statusCode: 500, message: err, data: {} };
        }
      };

      this.CSVMappingActivityDetails = async (body) => {
        console.log("body====>", body.activity);
        const activity = body.activity;
    
        try {
          for (const element of activity) {
            let activity_id = element.activity_id;
            let pathway_id = element.pathway_id;
            let upload_file_link = element.upload_file_link;
            let admin = element.admin;
            let active = element.active;
    
            await dbConnection.getClient().query(`call pathways.create_update_pathway_activity($1, $2, $3, $4, $5, $6)`, ["INSERT", pathway_id, activity_id, `${upload_file_link}`, `${admin}`, active]);
          }
    
          return { statusCode: 201, message: "Created", data: {} };
        } catch (err) {
          console.log("err from db====>", err);
          throw { statusCode: 500, message: err, data: {} };
        }
      };

      this.updateCSVMappingActivityDetails = async (body) => {
        console.log("body====>", body.activity);
        const activity = body.activity;
    
        try {
          for (const element of activity) {
            let activity_id = element.activity_id;
            let pathway_id = element.pathway_id;
            let upload_file_link = element.upload_file_link;
            let admin = element.admin;
            let active = element.active;
    
            await dbConnection.getClient().query(`call pathways.create_update_pathway_activity($1, $2, $3, $4, $5, $6)`, ["DELETE", pathway_id, activity_id, `${upload_file_link}`, `${admin}`, active]);
          }
    
          return { statusCode: 200, message: "Deleted", data: {} };
        } catch (err) {
          console.log("err from db====>", err);
          throw { statusCode: 500, message: err, data: {} };
        }
      };
}

module.exports = new activitiesdbController();