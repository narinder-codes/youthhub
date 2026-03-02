const dbConnection = require("../db");
let config = require("../../config/config.json");
const env = require("../../config/env");
const fs = require('fs');
const {from} = require('pg-copy-streams');
const csv = require('csv-parser');
const { Transform } = require('stream');

function pathwaysdbController() {
  this.getPathwaysDetails = async (auth) => {
    const user_id = auth;
    console.log("user_id ", user_id);
    try {
      const result = await dbConnection
        .getClient()
        .query("select * from pathways.get_pathways_vw ORDER BY pathway_id DESC");
      console.log("Result ", result);

      if (result.rows.length === 0) {
        return { statusCode: 200, message: "No record found", data: {} };
      }
      return { statusCode: 200, message: "", data: result.rows };
    } catch (err) {
      console.log("err from db====>", err);
      throw { statusCode: 500, message: err, data: {} };
    }
  };
  this.getPathwaysDetailsById = async (body) => {
    const admin_id = body.user_id;
    const pathway_id = body.pathway_id;
    console.log("body ", body);
    try {
      const result = await dbConnection
        .getClient()
        .query(`select * from pathways.get_pathways_vw WHERE pathway_id = $1`, [
          pathway_id,
        ]);
      console.log("Result ", result);

      if (result.rows.length === 0) {
        return { statusCode: 200, message: "No record found", data: {} };
      }
      const activityResult = await dbConnection
        .getClient()
        .query(
          `select * from pathways.get_pathway_activites_vw WHERE pathway_id = $1`,
          [pathway_id]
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
  this.getPathwaysId = async (auth) => {
    const user_id = auth;
    console.log("user_id ", user_id);
    try {
      const result = await dbConnection
        .getClient()
        .query(`select * from pathways.get_next_pathway_id_vw`);
      console.log("Result ", result);

      if (result.rows.length === 0) {
        return { statusCode: 200, message: "No Id found", data: {} };
      }
      return { statusCode: 200, message: "", data: result.rows };
    } catch (err) {
      console.log("err from db====>", err);
      throw { statusCode: 500, message: err, data: {} };
    }
  };

    this.createPathwayDetails = async (body) => {
        console.log('inside db model');
        
        let admin_email_id = body.user_id
        let admin_name = body.admin_name
        let pathway_id = 0;
        let pathway_name = body.pathway_name 
        let pathway_logo = body.pathway_logo
        let pathway_csv_link = body.upload_file_link
        let published_date = body.published_date
        let published_by = body.published_by
        let unpublished_date = body.unpublished_date
        let unpublished_by = body.unpublished_by
        let pathway_description = body.pathway_description
        let time_to_complete = body.time_to_complete? body.time_to_complete: 0
        let time_measurements = body.time_measurements
        let activity_by_sequence = body.activity_by_sequence
        let cover_image_url = body.cover_image_url
        let pathway_status = body.pathway_status
        let active = body.active
        console.log('db model', body);
       try {
           const result = await dbConnection.getClient().query(`call pathways.create_update_pathways($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`, ['INSERT',`${admin_email_id}`,`${admin_name}`,`${pathway_id}`, `${pathway_name}`, `${pathway_logo}`,`${pathway_csv_link}`, `${published_date}`,`${published_by}`, `${unpublished_date}`, `${unpublished_by}`, `${pathway_description}`,`${time_to_complete}`, `${time_measurements}`, `${activity_by_sequence}`, `${cover_image_url}`,`${pathway_status}`,`${active}`]);
           console.log('result count', result.rowCount);
           if (result.rowCount === 0) {
               return { "statusCode": 400, "message": "pathway Id doesnot exist in DB", "data": {} };
           }
           return ({ "statusCode": 201, "message": "created", "data": {} });
       }
       catch (err) {
           let errorObj = { "statusCode": 500, "message": err, "data": {} };
           throw errorObj;
       }
   }

   this.updatePathwayDetails = async (body) => {
       let admin_email_id = body.user_id
       let admin_name = body.admin_name
       let pathway_id = body.pathway_id
       let pathway_name = body.pathway_name 
       let pathway_logo = body.pathway_logo
       let pathway_csv_link = body.upload_file_link
       let published_date = body.published_date
       let published_by = body.published_by
       let unpublished_date = body.unpublished_date
       let unpublished_by = body.unpublished_by
       let pathway_description = body.pathway_description
       let time_to_complete = body.time_to_complete
       let time_measurements = body.time_measurements
       let activity_by_sequence = body.activity_by_sequence
       let cover_image_url = body.cover_image_url
       let pathway_status = body.pathway_status
       let active = body.active
      try {
        const result = await dbConnection.getClient().query(`call pathways.create_update_pathways($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18)`, ['UPDATE',`${admin_email_id}`,`${admin_name}`,`${pathway_id}`, `${pathway_name}`, `${pathway_logo}`,`${pathway_csv_link}`, `${published_date}`,`${published_by}`, `${unpublished_date}`, `${unpublished_by}`, `${pathway_description}`,`${time_to_complete}`, `${time_measurements}`, `${activity_by_sequence}`, `${cover_image_url}`,`${pathway_status}`,`${active}`]);
          if (result.rowCount === 0) {
              return { "statusCode": 400, "message": "pathway Id doesnot exist in DB", "data": {} };
          }
          return ({ "statusCode": 200, "message": "Updated", "data": {} });
      }
      catch (err) {
          let errorObj = { "statusCode": 500, "message": err, "data": {} };
          throw errorObj;
      }
  }

  this.getPathwayAttachment= async () => {
    try {
      const result = await dbConnection.getClient().query(`select * from pathways.get_default_pathway_logo_vw`);
      console.log("Result ", result);
      if (result.rows.length === 0) {
        return { statusCode: 200, message: "No attachment found", data: {} };
      }
      return { statusCode: 200, message: "", data: result.rows };
    } catch (err) {
      console.log("err from db====>", err);
      throw { statusCode: 500, message: err, data: {} };
    }
  }

  this.clonePathwayDetails = async (body) => {
    console.log("inside db model");

    let admin_email_id = body.user_id;
    let admin_name = body.admin_name;
    let pathway_id = body.pathway_id;

    console.log("db model", body);
    try {
      const results = await dbConnection
        .getClient()
        .query(`call pathways.clone_pathways($1, $2, $3)`, [
          `${admin_email_id}`,
          `${admin_name}`,
          `${pathway_id}`,
        ]);
      console.log("result ", results);
      console.log("result1 ", results.rows[0]);
      //  const outParamValue = rows[0].result;
      //  console.log('output parameter value ', outParamValue);
      //  console.log('result count', result.rowCount);
      if (results.rows.length === 0) {
        return { statusCode: 400, message: "No clone id found", data: {} };
      }
      return { statusCode: 200, message: "success", data: results.rows };
    } catch (err) {
      console.error("Error calling procedure:", err);
      let errorObj = { statusCode: 500, message: err, data: {} };
      throw errorObj;
    }
  };

  this.getMasterDetails = async () => {
    let obj = {};
    try {
      //  const results = await dbConnection.getClient().query(`call pathways.clone_pathways($1, $2, $3)`, [`${admin_email_id}`,`${admin_name}`,`${pathway_id}`]);
      let user_mobility = await dbConnection
        .getClient()
        .query(`select * from pathways.get_category_master_user_mobility_vw`);
      obj.user_mobility = user_mobility.rows.map(
        (element) => element.sub_category_name
      );

      let education_level = await dbConnection
        .getClient()
        .query(
          `select * from pathways.get_category_master_user_education_level_vw`
        );
      obj.education_level = education_level.rows.map(
        (element) => element.sub_category_name
      );

      const institution_name = await dbConnection
        .getClient()
        .query(`select * from pathways.get_institution_code_vw`);
      obj.institution_name = institution_name.rows.map(
        (element) => element.school_name
      );

      const program_code = await dbConnection
        .getClient()
        .query(`select * from pathways.get_programme_code_vw`);
      obj.program_code = program_code.rows.map((element) => element.unit_name);

      const interest = await dbConnection
        .getClient()
        .query(`select * from pathways.get_category_master_interests_vw`);
      obj.interest = interest.rows.map((element) => element.sub_category_name);

      const gender = await dbConnection
        .getClient()
        .query(`select * from pathways.get_category_master_gender_vw`);
      obj.gender = gender.rows.map((element) => element.sub_category_name);

      return obj;
    } catch (err) {
      console.error("Error calling procedure:", err);
      let errorObj = { statusCode: 500, message: err, data: {} };
      throw errorObj;
    }
  };

  this.uploadCSVFileDetails = async (
    csvfile,
    pathwayId,
    adminName,
    fileLink
  ) => {
    // let csvFile = body.file;
    // let pathway_id = body.id;
    console.log("inside model file");
    console.log("file ", csvfile);
    console.log("id ", pathwayId);
    console.log("adminName ", adminName);
    console.log("file link ", fileLink);

    try {
      async function addPathwayIdColumn() {
        return new Transform({
          objectMode: true,
          transform(row, encoding, callback) {
            console.log("Row is ", row);
            row.pathway_id = pathwayId;
            row.upload_file_link = fileLink;
            row.create_date = new Date(Date.now()).toISOString();
            // row.create_date = new Date().toISOString().replace('Z', '+05:30');
            row.create_by = adminName;
            // row.update_date = new Date(Date.now()).toISOString();
            // row.update_date = new Date().toISOString().replace('Z', '+05:30');
            // row.update_by = 'admin';
            console.log("New Row is ", row);
            callback(null, row);
          },
        });
      }
      async function objectToCsv() {
        return new Transform({
          objectMode: true,
          transform(row, encoding, callback) {
            // Convert the object back to a CSV row
            const csvRow = Object.values(row).join(",") + "\n";
            console.log("CSV Row is ", csvRow);
            callback(null, csvRow);
          },
        });
      }
      // fs.writeFileSync("pathwayscleanedup.csv", csvfile);

      // let stream = dbConnection.getClient().query(copyFrom(`COPY pathways.get_pathway_allocation_vw FROM STDIN DELIMITERS ',' CSV HEADER`))
      const copyStream = await dbConnection
        .getClient()
        .query(
          from(
            `COPY pathways.pathway_allocation_tbl (serial_no,gender,min_age,max_age,pin_code,institution,program_code,interested_opportunity,mobility,education,phone_number,pathway_id,upload_file_link,create_date,create_by) FROM STDIN WITH (FORMAT CSV, DELIMITER ',');`
          )
        );
      console.log("stream", copyStream);

      const fileStream = fs.createReadStream(csvfile);
      console.log("File stream is ", fileStream);
      fileStream
        .pipe(csv())
        .pipe(await addPathwayIdColumn())
        .pipe(await objectToCsv())
        .pipe(await copyStream)
        .on("finish", () => {
          console.log("Data successfully loaded into the database");
          console.log("Completed");
          fs.unlinkSync(csvfile);
          // return { "statusCode": 200, "message": "Data successfully loaded into the database", "data": {} };
          // client.end();
        })
        .on("error", (err) => {
          console.error("Error while loading data:", err);
          throw {
            statusCode: 400,
            message: "Error while loading data",
            data: { err },
          };
          // client.end();
        });
      //   return new Promise((resolve, reject) => {
      //   let fileStream = fs.createReadStream('cleanedup.csv');
      //   fileStream.pipe(stream);
      //   fileStream.on('error', (error) => {
      //       console.log('Error ', error);
      //   })
      //   stream.on('error', reject);
      //   stream.on('finish', resolve);
      // }).then(() => {
      //   return { "statusCode": 200, "message": "Record inserted successfully"}
      // }).catch((error) => {
      //       console.log("eRRRRRor 11 ", error);
      //   return { "statusCode": 400, "message": error, "data" : {} }
      //   });

      return {
        statusCode: 200,
        message: "Data successfully loaded into the database",
        data: { url: fileLink },
      };
    } catch (err) {
      let errorObj = { statusCode: 500, message: err, data: {} };
      throw errorObj;
    }
  };

}

module.exports = new pathwaysdbController();
