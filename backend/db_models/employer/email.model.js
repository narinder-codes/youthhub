const dbConnection = require('../db');

function emailDbController() {
    this.getDocumentURLs = async (auth) => {
        const user_id = auth;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_upload_documents_vw WHERE employer_account_login_id= $1`, [`${user_id}`]);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
 
    this.updateVerificationStatus = async (auth) => {
        const user_id = auth;
        let current_verification_status;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`, [`${user_id}`]);
            if (result.rows[0] === undefined || result.rows[0].current_verification_status === null || result.rows[0].current_verification_status === 'Documents Uploaded to System') {
                current_verification_status = 'Documents Uploaded to System';
            }
            else if (result.rows[0].current_verification_status === 'Additional information requested') {
                current_verification_status = 'Additional information requested';
            }

            let verification_comments = (result.rows.length == 1) ? result.rows[0].verification_comments : null;
            await dbConnection.getClient().query(`call public.update_employer_verification_status($1, $2, $3, $4)`, [`UPDATE`, `${user_id}`, `${current_verification_status}`, `${verification_comments}`]);
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.updateVerificationStatusEmail = async (auth) => {
        const user_id = auth;
        let current_verification_status;
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_current_verification_vw WHERE employer_account_login_id= $1`, [`${user_id}`]);
            if (result.rows[0].current_verification_status === 'Documents Uploaded to System') {
                current_verification_status = 'Verification Initiated';
            }
            else if (result.rows[0].current_verification_status === 'Additional information requested') {
                current_verification_status = 'Additional information provided';
            }
            let verification_comments = (result.rows.length == 1) ? result.rows[0].verification_comments : null;
            await dbConnection.getClient().query(`call public.update_employer_verification_status($1, $2, $3, $4)`, [`UPDATE`, `${user_id}`, `${current_verification_status}`, `${verification_comments}`]);
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
    this.getNotificationUsers = async(start,end) =>{
        const offset = start;
        const limit = end;
        // let emailData = [
        //     { to: "bangar.vishal1992@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "giriraj3498@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "patilvaishnvi123@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "pavankumarfnd@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "rmanusha152002@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "rohiths1598@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "shwetalibangar4@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "smitahadawale448@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "vantagetestcg@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "varshajmalimath@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "vivek.v.powar@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "youthhubtest9@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "madhu.sajja@capgemini.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "ramana6266@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "rmanusha152002@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "rohiths1598@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "paras.charaya1997@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     { to: "shrutiyewale99@gmail.com", subject: "Testing email", body: "FYI it is email notification" },
        //     // Add more recipients as needed...
        // ];
        try{
            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_email_notifications_vw OFFSET $1 LIMIT $2`,[`${offset}`,`${limit}`]);
            // const result = emailData.slice(offset, offset+limit);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": [] };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
}

module.exports = new emailDbController();