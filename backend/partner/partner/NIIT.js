let config = require("../../config/config.json");
const env = require("../../config/env");
const axios = require("axios");
const https = require("https");
const FormData = require("form-data");
const jwt = require('jsonwebtoken');
const partnerModel = require("../../db_models/partner/partner.model");
const learnerModel = require("../../db_models/learner/learner-profile.model");
const niit = async (body) => {
  try {
    console.log("In NIIT");
    const NIITApiUrl = config[env]["niit"].NIITUrl;
    const clientId = config[env]["niit"].client_id;
    // create NIIT Authorization token
    console.log("In generateJwtForNIIT");
    let partnerConfig = config[env]["niit"];
    const niit_email = "admin@niitfoundation.org";
    const expiry = getExpiry();
 
    const httpsagent = new https.Agent({
      rejectUnauthorized: false
    });

    const payload = {
      email: niit_email,
      expiry: expiry,
    };

    const token = jwt.sign(payload, partnerConfig.appsecret.toString());
    console.log("Generated token:", token);
    // Getting User Details
    const responseUserDetails = await learnerModel.getLearnerProfileDetails(
      body.user_id
    );
    console.log("User Details response ", responseUserDetails);
    const userDetails = responseUserDetails.data[0];

    // to check user exist or not
    let checkuserExistPayload = {
      username: userDetails.lrn_primary_phone_number,
    };

    const checkUser = await axios.post(
      NIITApiUrl + "/isuserexist",
      checkuserExistPayload,
      {
        params: {
          jwt: token,
          client_id: clientId,
        },
        httpsAgent: httpsagent,
      }
    );
    console.log("Check User Response ", checkUser.data);
    let isExist = checkUser?.data[0].status;
    let status;
    let sku_id;
    let courseId;
    if (body.opportunity_id.includes("SKU")) {
      [courseId, sku_id] = body.opportunity_id.split("SKU");
    } else {
      throw new Error("SKU ID not found");
    }
    console.log("Is exist ", isExist);
    // let sku_id = "PROD-4031108-One Month 2019";
    if (isExist) {
      // subscribe to the course
      status = await subscribeToCourse(userDetails.lrn_primary_phone_number, sku_id);
    } else {
      // create User
      status = await createUser(userDetails, sku_id);
    }
    let NIITResponse;
    if (status) {
      let link = `${NIITApiUrl}/login/redirect?jwt=${token}&client_id=${clientId}&useractive=true&username=${userDetails.lrn_primary_phone_number}&path=/user/course/${courseId}`;
      NIITResponse = {
        statusCode: 200,
        message: "Enrolled Successfully",
        status: true,
        redirect_via: "External Browser",
        link: link,
      };
      console.log("NIIT Response ", NIITResponse);
    } else {
      NIITResponse = {
        statusCode: 400,
        message: "Enroll failed",
        status: false,
        redirect_via: "External Browser",
        link: "",
      };
    }
    return NIITResponse;

    
  function getExpiry() {
    const currentTime = new Date();
    // adding 24hrs for the current time
    const nextDayTime = new Date(currentTime.getTime() + 24 * 60 * 60 * 1000);
    // getting unix timestamp for the time 24 hrs from now
    const unixTimestamp = Math.floor(nextDayTime.getTime() / 1000);
    console.log("Unix timestamp is ", unixTimestamp);
    return unixTimestamp;
  }
  async function subscribeToCourse(phoneNumber, sku_id) {
    // Subscribing to the course
    let subscribeCoursePayload = {
      sku: sku_id,
      username: phoneNumber,
    };

    const subscribeResponse = await axios.post(
      NIITApiUrl + "/subscribe/product",
      subscribeCoursePayload,
      {
        params: {
          jwt: token,
          client_id: clientId,
        },
        httpsAgent: httpsagent,
      }
    );
    console.log("Check User Response ", subscribeResponse);
    return subscribeResponse?.status == 200;
  }
  async function createUser(userDetails, sku_id) {
    const userBody = {
      username: userDetails.lrn_primary_phone_number,
      email: userDetails.lrn_primary_email,
      groups: "Youthhub-2024",
      firstname: userDetails.lrn_first_name,
      lastname: " ",
      mobile: userDetails.lrn_primary_phone_number,
      gender: userDetails.lrn_gender,
      city: " ",
      sku_id: sku_id,
    };
    const userCreateResponse = await axios.post(
      NIITApiUrl + "/createuser",
      userBody,
      {
        params: {
          jwt: token,
          client_id: clientId,
        },
        httpsAgent: httpsagent,
      }
    );
    console.log("Check User Response ", userCreateResponse);
    return subscribeResponse?.status == 201;

  }
  } catch (error) {
    console.log("Error from partner api =====> ", error);
    let errObj = { statusCode: 400, message: error };
    throw errObj;
  }

};

module.exports = niit;
