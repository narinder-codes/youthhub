const dbFlyvheelConnection = require('../db');
const fs = require('fs');
const copyFrom = require('pg-copy-streams').from


function webhookDbController() {
    this.jobListsWebhookDetails = async (csvFile) => {
        try {
            console.log(`In jobListsWebhookDetails `);
            fs.writeFileSync("cleanedup.csv", csvFile);
            

            let stream = dbFlyvheelConnection.getClient().query(copyFrom(`COPY job_master_tbl FROM STDIN DELIMITERS ',' CSV HEADER`))
            return new Promise((resolve, reject) => {
            let fileStream = fs.createReadStream('cleanedup.csv');
            fileStream.pipe(stream);
            fileStream.on('error', (error) => {
                console.log('Error ', error);
            })
            stream.on('error', reject);
            stream.on('finish', resolve);
        }).then(() => {
            return { "statusCode": 200, "message": "Record inserted successfully"}
        }).catch((error) => { return { "statusCode": 400, "message": error, "data" : {} } });
    }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.getCandidates = async (jobId) => {
        try {
            const result = await dbFlyvheelConnection.getClient().query(`select * from public.get_job_seeker_post_profile_API_vw WHERE job_id= $1`, [`${jobId}`]);
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "There is no record for given jobId", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.applicationStatusDetails = async (body) => {
        console.log(typeof (body));

        try {
            for (const element of body) {
                let job_source = element.job_source;
                let user_name = element.user_name;
                let email_id = element.email_id;
                let mobile_no = element.mobile_no;
                let date_of_birth = element.date_of_birth;
                let job_number = element.job_number;
                let employer_id = element.employer_id;
                let current_application_status = element.current_application_status;
                console.log("element of array", element);

                if ((element.current_application_status != "Applied") && (element.current_application_status != "Viewed") && (element.current_application_status != "Interviewed") && (element.current_application_status != "Rejected") && (element.current_application_status != "Hired")) {
                    return ({ "statusCode": 400, "message": `Invalid Application status for JobId ${job_number}` });
                }

                const result = await dbFlyvheelConnection.getClient().query(
                `SELECT seeker.account_login_id FROM job_seeker_profile_tbl seeker 
                INNER JOIN public.job_application_tbl application 
                ON application.account_login_id = seeker.account_login_id
                WHERE seeker.active = 1 AND seeker.primary_email = $1
                AND seeker.primary_phone_number = $2 AND application.employer_id = $3
                AND application.job_number = $4`, [`${email_id}`, `${mobile_no}`, `${employer_id}`, `${job_number}`]);
                if (result.rowCount > 0) {
                    await dbFlyvheelConnection.getClient().query(`call public.update_job_seeker_application_status_from_partner($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, `${job_source}`, `${user_name}`, `${email_id}`, `${mobile_no}`, `${date_of_birth}`, `${job_number}`, `${employer_id}`, `${current_application_status}`]);
                } else {
                    return ({ "statusCode": 400, "message": `No results found for this job ID ${job_number}` });
                }
            }
            return ({ "statusCode": 200, "message": "Application status updated successfully" });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

}

module.exports = new webhookDbController();