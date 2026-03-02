let config = require("../../config/config.json");
const env = require("../../config/env");
const axios = require("axios");
const https = require('https');
const partnerModel = require("../../db_models/partner/partner.model");
// process.env.NODE_TLS_REJECT_UNAUTHORIZED = '0';

const skillfy = async (body) => {
  // get Course link
  try {
    console.log("In getting course link");
    const SkillfyApiUrl = config[env]["skillfy"].url;

    const httpsagent1 = new https.Agent({
      rejectUnauthorized: false
  });

    // Getting User Details
    const responseUserDetails = await partnerModel.getEnrolledDetails(
      body.user_id
    );
    console.log("User Details response ", responseUserDetails);
    const userDetails = responseUserDetails.data[0];

    const userBody = {
      name: userDetails.user_name,
      phone_number: userDetails.phone_number,
      password_for_phone_number: userDetails.password_for_phone_number,
      email: userDetails.email,
      password_for_email: userDetails.password_for_email,
      profession: userDetails.current_edu_status,
      gender: userDetails.gender,
      current_status: userDetails.current_edu_status,
      organization_name: userDetails.organization_name,
      education_qualification: userDetails.education_qualificaiton,
      skilling_background: userDetails.skilling_background,
      skilling_institution_name: userDetails.skilling_instution_name,
      disability_status: userDetails.disability_status,
      user_language: userDetails.user_language,
    };

    // Encoding userDetails to base64
    const base64UserBody = Buffer.from(JSON.stringify(userBody), "utf-8").toString("base64");
    const base64CourseID = Buffer.from(JSON.stringify(Number(body.opportunity_id)), "utf-8").toString(
      "base64"
    );

    const payload = {
      courseId: base64CourseID,
      userDetails: base64UserBody,
    };

    const skillfyHeaders = {
      'x-api-key': 'LRuXYtw1agbwydO8uf4DWQxeIAkAnmc1yOIm0VWAbKSXl3oJzFJ2qwbGZvpVvgiV'
    };

    // calling Registration api
    const enrolledResponse = await axios.post(SkillfyApiUrl, payload, {headers: skillfyHeaders, httpsAgent : httpsagent1});
    console.log("Enrolled Response ", enrolledResponse);
    console.log("link Response ", enrolledResponse.data);
    let skillfyResponse;
    if (enrolledResponse?.data) {
      skillfyResponse = {
        statusCode: 200,
        message: "Enrolled Successfully",
        status: true,
        redirect_via: "External Browser",
        link: enrolledResponse.data.data.link,
      };
      console.log("Skillfy Response ", skillfyResponse);
    } else {
      skillfyResponse = {
        statusCode: 400,
        message: "Enroll failed",
        status: false,
        redirect_via: "External Browser",
        link: "",
      };
      console.log("Skillfy Response ", skillfyResponse);
    }
    return skillfyResponse;
  } catch (error) {
    console.log("Error from partner api =====> ", error);
    let errObj = { statusCode: 400, message: error };
    throw errObj;
  }
};

module.exports = skillfy;
