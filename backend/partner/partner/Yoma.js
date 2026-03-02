let config = require("../../config/config.json");
const env = require("../../config/env");
const axios = require("axios");
const https = require("https");
const FormData = require("form-data");
const jwt = require('jsonwebtoken');
const partnerModel = require("../../db_models/partner/partner.model");
const learnerModel = require("../../db_models/learner/learner-profile.model");
const { object } = require("joi");
const yoma = async () => {

    try{
        console.log("YOMA");
        const YomaUrl = config[env]["yoma"].yomaUrl;

        const httpsagents = new https.Agent({
            rejectUnauthorized: false
        });
    
        //get Course type
        const courseTypeResult = await axios.get(YomaUrl+ '/type');
        const courseTypeId = (courseTypeResult.data.find(type => type.name === 'Learning')?.id) || null;
        console.log("Course Type Id: " + courseTypeId);
        //get Course Language
        const courseLanguageResult = await axios.get(YomaUrl+ "/search/filter/language");
        const courseLanguageId = (courseLanguageResult.data.find(language => language.name === 'English')?.id) || null;
        console.log("Course Language Id : " + courseLanguageId);
        // get Course Country
        const courseCountryResult = await axios.get(YomaUrl+ "/search/filter/country");
        const courseCountryId= (courseCountryResult.data.find(country => country.name === 'Worldwide')?.id) || null;
        console.log("Course Country Id : " + courseCountryId);

        // Payload
        let offset = 1;
        let count =0;
        let results;
        let data = [];
        do{
            console.log("Count is " + count++);
            console.log("Offset is " + offset);
        const payload = {
            "pageNumber": offset,
            "pageSize": 50,
            "valueContains": null,
            "mostViewed": null,
            "publishedStates": [
                1,
                2
            ],
            "types": [
                courseTypeId
            ],
            "categories": null,
            "countries": [
                courseCountryId
            ],
            "languages": [
                courseLanguageId
            ],    
            "organizations": null,
            "commitmentIntervals": null,
            "zltoRewardRanges": null
        }
        console.log("Payload is " + JSON.stringify(payload));

         results = await axios.post(
            YomaUrl+ '/search',payload,{httpsagent: httpsagents}
        )
        // console.log("Results is: ", JSON.parse(JSON.stringify(results)));
        // console.log("Results is: ", JSON.parse(results));
        console.log("Results is: ", results.data.items.length);
        console.log("Count is: ", results.data["totalCount"]);
        data.push(...results.data?.items);
        offset++;
        // console.log( "Total count is: " + results.totalCount);
    } 
    while(results.data.items.length >0);

    const fieldsMapping = data.map(obj =>{
        return {
        course_id: obj.id,
        course_partner_name : "Yoma",
        course_subpartner_name :obj.organizationName,
        course_partner_logo : "https://yuwspkuatstr3.blob.core.windows.net/partner-logos/Yoma_Logo.png",
        course_category : obj.categories.length > 1? obj.categories.map(category => category.name).join(', ') : obj.categories[0].name || '',//categories
        course_display_image_link : "https://yuwspkuatstr3.blob.core.windows.net/partner-logos/Yoma_Banner_Image.png",
        course_title : obj.title,
        course_synopsis : obj.description,// description
        course_tag :obj?.keywords? obj.keywords.join(", ") : " ",
        course_qualification :" ",// o
        course_min_age_criteria :" ", // o
        course_field_of_study : obj.categories.length > 1? obj.categories.map(category => category.name).join(', ') : obj.categories[0].name || '',// o categories names
        course_duration :obj.commitmentIntervalDescription, //o
        course_start_date :obj?.dateStart? obj.dateStart.replace("T", " ").replace("+00:00", "+00"): " ",
        course_end_date : obj?.dateEnd? obj.dateEnd.replace("T", " ").replace("+00:00", "+00"): obj?.dateStart.replace("T", " ").replace("+00:00", "+00"),
        course_batch_size : obj?.participantLimit ? obj.participantLimit : 0,
        course_status : obj.status.toLowerCase() == "active" || obj.status.toLowerCase().includes('expired') ||obj.status.toLowerCase().includes('upload')  ? true : false, //if it is expired/upload only show it has active
        course_instructor_name :" ", // o
        is_course_free : true,
        course_fee : 0,
        course_fee_discounts : 0,
        course_description : obj.description,
        course_contents : obj.title,
        course_language : obj.languages.length >1 ? obj.languages.map(language => language.name).join(', ') : obj.languages[0].name || '',// languages
        is_course_offline : false,
        is_course_intructor_lead : false,
        is_course_hybrid : false, // o
        is_course_certified_available : false, // o
        course_held_at : "NA",
        course_level : obj.difficulty, //o
        course_link : obj.url,
        course_communication_email : " ", //o
        course_communication_phone : " ",
        course_certifiate_sample : obj.yomaInfoURL, // o
        course_credits : " ",// check other partners for the course credits 
        course_parent_code : " ", // o
        course_created_by : "Yoma", // o
        // course_created_date : " ", // o
        active : obj.status == "Active" ? 1 : 0
    };

})
    return fieldsMapping;

    } catch (error) {
        console.log("Error from partner api =====> ", error);
        let errObj = { statusCode: 400, message: error };
        throw errObj;
      }

};
const yoma2 = async(body) =>{
    
    let yomaResponse;
    if(body.link){
        yomaResponse ={
            "statusCode": 200,
            "message": "Registered Successfully",
            "status": true,
            "redirect_via": 'External Browser',
            "link": body.link
        } 
    }else{
        yomaResponse ={
            "statusCode": 400,
            "message": "Registered Failed",
            "status": false,
            "redirect_via": 'External Browser',
            "link": body.link
        }
    }
    return yomaResponse;
}

module.exports = {
    yoma,
    yoma2
};