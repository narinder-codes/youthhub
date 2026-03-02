const validateInputDetails = require('../validations/pathways.validation');
const pathwaysdbController = require('../../../db_models/pathways-admin/pathways.model');
let config = require('../../../config/config.json');
const env = require('../../../config/env');
const fs = require('fs');
const csv = require('csv-parser');

const { BlobServiceClient } = require('@azure/storage-blob');
const { parseAsync } = require('json2csv');

//Azure configuration
const AZURE_STORAGE_CONNECTION_STRING = config[env].AZURE_STORAGE_CONNECTION_STRING;
const uploadOptions = { bufferSize: 4 * 1024 * 1024, maxBuffers: 20 };

if (!AZURE_STORAGE_CONNECTION_STRING) {
    throw Error('Azure Storage Connection string not found');
}

const blobServiceClient = BlobServiceClient.fromConnectionString(
    AZURE_STORAGE_CONNECTION_STRING
);

const containerName = config[env].CONTAINER_NAME;
const containerClient = blobServiceClient.getContainerClient(containerName);

function pathways() {
  this.getPathways = async (req, res) => {
    const body = req.body.user_id;
    try {
      let validation = await validateInputDetails.getPathwaysDetailsValidation(
        body
      );

      if (validation.error) {
        res.status(400);
        res.send({
          statusCode: 400,
          message: validation.error.details[0].message,
        });
      } else {
        const response = await pathwaysdbController.getPathwaysDetails(body);
        res.status(response.statusCode);
        res.send(response);
      }
    } catch (err) {
      console.log("err====>", err);
      res.status(err.statusCode);
      res.send(err);
      //apm.captureError(err);
    }
  };
  this.getPathwaysById = async (req, res) => {
    const body = req.body;

    try {
      let validation =
        await validateInputDetails.getPathwaysDetailsByIdValidation(body);

      if (validation.error) {
        res.status(400);
        res.send({
          statusCode: 400,
          message: validation.error.details[0].message,
        });
      } else {
        const response = await pathwaysdbController.getPathwaysDetailsById(
          body
        );
        res.status(response.statusCode);
        res.send(response);
      }
    } catch (err) {
      console.log("err====>", err);
      res.status(err.statusCode);
      res.send(err);
      //apm.captureError(err);
    }
  };
  this.getPathwayId = async (req, res) => {
    const body = req.body.user_id;
    try {
      let validation = await validateInputDetails.getPathwaysIdValidation(body);

      if (validation.error) {
        res.status(400);
        res.send({
          statusCode: 400,
          message: validation.error.details[0].message,
        });
      } else {
        const response = await pathwaysdbController.getPathwaysId(body);
        res.status(response.statusCode);
        res.send(response);
      }
    } catch (err) {
      console.log("err====>", err);
      res.status(err.statusCode);
      res.send(err);
      //apm.captureError(err);
    }
  };

    this.createPathway = async (req, res) => {
        const body = req.body;
        console.log("body", body.user_id);
        try {
            let validation = await validateInputDetails.createPathwayValidation(body);
            console.log('after validation');
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysdbController.createPathwayDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.updatePathway= async (req, res) => {
        const body = req.body;
        console.log('body', body);
        try {
            let validation = await validateInputDetails.updatePathwayValidation(body);
            console.log('after validation');
            if (validation.error) {
                res.status(400);
                res.send({ "statusCode": 400, "message": validation.error.details[0].message });
            } else {
                const response = await pathwaysdbController.updatePathwayDetails(body);
                res.status(response.statusCode);
                res.send(response);
            }
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
        }
    }

    this.uploadAdminAttachments = async (req, res) => {
        try {
            const file = req.file;
  
            // Check if file exists
            if (!file) {
                return res.status(400).send({ statusCode: 400, message: "No attachment uploaded" });
            }
            // let userName = req.body.user_id;
            // console.log("userName----------------", userName);
            const timestamp = Date.now();
            const blobFileName = `Pathway-Admin-${timestamp}-${req.file.originalname}`;
            console.log("blobName------------------", blobFileName);
            const filePath = file.path;
            //console.log("filePath------------------", filePath);
            const blockBlobClientFile = containerClient.getBlockBlobClient(blobFileName);
            //console.log("blockBlobClientFile------------------", blockBlobClientFile);
            await blockBlobClientFile.uploadFile(filePath);
            const blobURL = blockBlobClientFile.url;
            console.log("Blob URL after upload: ", blobURL);
            //const blobURLDB = await adminDBController.blobURLforattchment(userName, blobURL);
            //console.log("blobURLDB--------------", blobURLDB);
            if(blobURL){
                return res.status(200).send({ statusCode: 200, message: "Attchment uploaded", URL: blobURL })
            }
            fs.unlinkSync(filePath);
            //apm.captureError(blobURLDB);
            

        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }

    this.deleteAdminAttachments = async (req, res) => {
        try {
            let fileURL = req.query.fileURL;
            console.log('fileURL: ' + fileURL);
            const getLastItem = theURL => theURL.substring(theURL.lastIndexOf('/') + 1);
            let fileName = await getLastItem(fileURL);
            console.log('filename-------------------', fileName);
            let blockBlobClient = containerClient.getBlockBlobClient(fileName);
            const azureResponse = await blockBlobClient.deleteIfExists({ deleteSnapshots: "include" });
            console.log("azureresponse------------", azureResponse);
            let resultObj = { statusCode: 200, message: `Attachment URL deleted from azure` }
            res.send(resultObj);
            //apm.captureError(resultObj);
        } catch (err) {
            res.status(err.statusCode);
            res.send(err);
            //apm.captureError(err);
        }
    }
    
    
    this.uploadCSVFile = async (req, res) => {
      // const data = {
      //   file: req.file,
      //   id: req.id
      // }
      console.log("Request is ", req);
      console.log("Request1 is ", req.body);
      const file = req.file;
      const pathway_id = req.body.id;

      // console.log('body', data);
      try {
        // let validation = await validateInputDetails.updatePathwayValidation(body);
        // console.log('after validation');
        // if (validation.error) {
        //     res.status(400);
        //     res.send({ "statusCode": 400, "message": validation.error.details[0].message });
        // } else {

        // const resultCSV = await parseAsync(data.file);
        // fs.writeFileSync("mapingFile.csv", file);
        // console.log("Log before function is calledc", resultCSV);
        console.log("File is ", file);
        const response = await pathwaysdbController.uploadCSVFileDetails(
          file.path,
          pathway_id
        );
        // res.status(response.statusCode);
        // res.send(response);
        console.log("Response is ", response);
        res.status(200);
        res.send({ message: "success" });
        // }
      } catch (err) {
        res.status(err.statusCode);
        res.send(err);
      }
    };

    this.uploadmappingFile = async (req, res) => {
      const body = req.body;
      console.log("Body ", body);
      try {
        const file = req.file;
        console.log("File is ", file);
        let validation = await validateInputDetails.csvFileValidation(body);
        console.log("After Validation");
        if (validation.error) {
          res.status(400);
          res.send({
            statusCode: 400,
            message: validation.error.details[0].message,
          });
        } else if (!file) {
          res.status(400);
          res.send({ statusCode: 400, message: "CSV File not found" });
        } else {
          const masterDetails = await pathwaysdbController.getMasterDetails();
          console.log("Master Details is ", masterDetails);
          const response = await validateCSV(file, masterDetails);
          console.log("Response is ", response);

          const timestamp = Date.now();
          const blobFileName = `Pathway-Admin-${timestamp}-${req.file.originalname}`;
          console.log("blobName------------------", blobFileName);
          const filePath = file.path;
          //console.log("filePath------------------", filePath);
          const blockBlobClientFile =
            containerClient.getBlockBlobClient(blobFileName);
          //console.log("blockBlobClientFile------------------", blockBlobClientFile);
          await blockBlobClientFile.uploadFile(filePath);
          const blobURL = blockBlobClientFile.url;
          console.log("Blob URL after upload: ", blobURL);
          //const blobURLDB = await adminDBController.blobURLforattchment(userName, blobURL);
          //console.log("blobURLDB--------------", blobURLDB);
          if (blobURL) {
            const csvFileResponse =
              await pathwaysdbController.uploadCSVFileDetails(
                file.path,
                body.pathway_id,
                body.admin_name,
                blobURL
              );
            console.log("Response is ", csvFileResponse);
            res.status(csvFileResponse.statusCode);
            res.send(csvFileResponse);
            // return res
            //   .status(200)
            //   .send({
            //     statusCode: 200,
            //     message: "Attchment uploaded",
            //     data:{URL: blobURL},
            //   });
          }
          // fs.unlinkSync(filePath);
          // console.log("Result is ", result);
          // res.status(result.statusCode);
          // res.send(result);
          // console.log("Error is ", errors);
          // if (errors.length > 0) {
          //   let errorObj = { "statusCode": 400, "message": 'error is csv rows', "data": {errors} };
          //   res.send(errorObj);
          // } else {
          //   res.send({ "statusCode": 200, "message": 'Success', "data": {} });
          // }
        }
      } catch (err) {
        console.log("Error coming ", err);
        res.status(err.statusCode);
        res.send(err);
        //apm.captureError(err);
      }
    };

    function validateCSV(file, masterDetails) {
      return new Promise((resolve, reject) => {
        const requiredHeaders = [
          "gender",
          "min_age",
          "max_age",
          "pin_code",
          "institution",
          "program_code",
          "interested_opportunity",
          "mobility",
          "education",
          "phone_number",
        ]; // Expected headers
        const errors = [];
        let counter = 1;

        let headersValidated = false;

        fs.createReadStream(file.path)
          .pipe(csv())
          .on("headers", (headers) => {
            console.log("Headers is ", headers);
            // Validate headers
            const missingHeaders = requiredHeaders.filter(
              header =>
                !headers.some(existingHeader => existingHeader.toLowerCase() === header.toLowerCase())
            );
            console.log("Missing Headers ", missingHeaders);
            if (missingHeaders.length > 0) {
              errors.push(`Missing headers: ${missingHeaders.join(", ")}`);
            } else {
              headersValidated = true;
            }
          })
          .on("data", (row, index) => {
            // Validate each row
            console.log("DATA is ", row);

            // if (row.Gender.length>0){
            //   const validGenders = ['male', 'female', 'all'];
            //   if(!validGenders.includes(row.Gender.toLowerCase())){
            //     errors.push(`Invalid gender at row number: ${counter}`);
            //     // errors.push(`Invalid gender at row : ${JSON.stringify(row)}`);
            //   }
            // }

            const minAge = Number(row.min_age);
            const maxAge = Number(row.max_age);
            if (row.min_age.length > 0 && !isNaN(minAge)) {
              if (minAge < 14) {
                errors.push(
                  `Invalid AgeMin at row number: ${counter} (AgeMin must be at least 14)`
                );
              }
            }

            if (row.max_age.length > 0 && !isNaN(maxAge)) {
              if (maxAge > 99) {
                errors.push(
                  `Invalid AgeMax at row number: ${counter} (AgeMax must not exceed 99)`
                );
              }
            }
            console.log("row min age is ", minAge);
            console.log("row max age is ", maxAge);
            if (
              row.min_age.length > 0 &&
              row.max_age.length > 0 &&
              !isNaN(minAge) &&
              !isNaN(maxAge)
            ) {
              console.log("inside if");
              if (minAge > maxAge) {
                errors.push(
                  `Invalid age range at row number: ${counter} (AgeMin cannot be greater than AgeMax)`
                );
              }
              console.log("comparing ", maxAge < minAge);
              if (maxAge < minAge) {
                errors.push(
                  `Invalid age range at row number: ${counter} (AgeMax cannot be less than AgeMin)`
                );
              }
            }

            const pinCode = Number(row.pin_code);
            if (row.pin_code.length > 0 && !isNaN(pinCode)) {
              console.log("row pincodes is ", pinCode);
              const pincodeRegex = /^[1-9][0-9]{5}$/;
              if (!pincodeRegex.test(pinCode)) {
                errors.push(
                  `Invalid -pincode at row number: ${counter} (Pincode must be a 6-digit number not starting with 0)`
                );
              }
            }

            const phoneNumber = Number(row.phone_number);
            if (row.phone_number.length > 0 && !isNaN(phoneNumber)) {
              const mobileRegex = /^[6-9][0-9]{9}$/;
              if (!mobileRegex.test(phoneNumber)) {
                errors.push(
                  `Invalid mobile number at row number: ${counter} (Mobile number must be a 10-digit number starting with 6, 7, 8, or 9)`
                );
              }
            }
            Object.entries(row).forEach(([key, value]) => {
              if (!value || value.trim() === "") {
                return;
              }
              if (
                key === "gender" &&
                !masterDetails["gender"].some(
                  (gender) => gender.toLowerCase() === value.toLowerCase()
                )
              ) {
                errors.push(`Invalid value "${value}" in column "${key}"`);
              }
              if (
                key === "institution" &&
                !masterDetails["institution_name"].some(
                  (institution) =>
                    institution.toLowerCase() === value.toLowerCase()
                )
              ) {
                errors.push(`Invalid value "${value}" in column "${key}"`);
              }
              if (
                key === "program_code" &&
                !masterDetails["program_code"].some(
                  (program) => program.toLowerCase() === value.toLowerCase()
                )
              ) {
                errors.push(`Invalid value "${value}" in column "${key}"`);
              }
              if (
                key === "interested_opportunity" &&
                !masterDetails["interest"].some(
                  (interest) => interest.toLowerCase() === value.toLowerCase()
                )
              ) {
                errors.push(`Invalid value "${value}" in column "${key}"`);
              }
              if (
                key === "mobility" &&
                !masterDetails["user_mobility"].some(
                  (mobility) => mobility.toLowerCase() === value.toLowerCase()
                )
              ) {
                errors.push(`Invalid value "${value}" in column "${key}"`);
              }
              if (
                key === "education" &&
                !masterDetails["education_level"].some(
                  (education) => education.toLowerCase() === value.toLowerCase()
                )
              ) {
                errors.push(`Invalid value "${value}" in column "${key}"`);
              }
            });

            // if (!row.email || !row.email.includes("@")) {
            //   errors.push(`Invalid email at row: ${JSON.stringify(row)}`);
            // }
            counter++;
          })
          .on("end", () => {
            if (!headersValidated) {
              console.log("Headers validation failed.");
            }
            if (errors.length > 0) {
              console.log("Validation errors:", errors);
              let errorObj = {
                statusCode: 400,
                message: "error is csv rows",
                data: { errors },
              };
              // res.send(errorObj);
              
            fs.unlinkSync(file.path);
              reject(errorObj);
            } else {
              console.log("CSV is valid.");
              // res.send({ "statusCode": 200, "message": 'Success', "data": {} });
              // resolve("Resolved Value");
              resolve({ statusCode: 200, message: "Success", data: {} });
            }
          })
          .on("error", (err) => {
            console.error("Error reading CSV:", err);
            let errorObj = {
              statusCode: 400,
              message: "error reading CSV",
              data: { err },
            };
            throw errorObj;
          });
      });
    }

    this.clonePathway = async (req, res) => {
      const body = req.body;
      console.log("body", body.user_id);
      try {
        let validation = await validateInputDetails.clonePathwayValidation(
          body
        );
        console.log("after validation");
        if (validation.error) {
          res.status(400);
          res.send({
            statusCode: 400,
            message: validation.error.details[0].message,
          });
        } else {
          const response = await pathwaysdbController.clonePathwayDetails(body);
          res.status(response.statusCode);
          res.send(response);
        }
      } catch (err) {
        res.status(err.statusCode);
        res.send(err);
        //apm.captureError(err);
      }
    };  
  this.getPathwayAttachment = async (req, res) => {
  try {
      const response = await pathwaysdbController.getPathwayAttachment();
      res.status(response.statusCode);
      res.send(response);
  } catch (err) {
    console.log("err====>", err);
  };
}
}
module.exports = new pathways();
