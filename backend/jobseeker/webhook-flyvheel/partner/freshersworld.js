let request = require('request');

const easyApplyAPI = async (body, partnerConfig, callback) => {
    try {
        request.post(partnerConfig.partnerURL,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': partnerConfig.partnerAuth
                },
                json:
                {
                    user_name: body.user_name,
                    email_id: body.email_id,
                    mobile_no: body.mobile_no,
                    dob: body.dob,
                    city: body.city,
                    experience: body.experience,
                    education: body.education,
                    skill: body.skill,
                    role: body.role,
                    resume: body.resume,
                    job_id: body.job_id
                }
            },
            function (error, response, body) {
                if (!error) {
                    
                    return callback(null, body);
                } else if(response.statusCode != 200){
                    return callback(error, null);
                }
            });
    } catch (err) {
        console.log(err);
        throw err;
    }
}

module.exports = {
    easyApplyAPI
};