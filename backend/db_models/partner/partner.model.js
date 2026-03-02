const dbFlyvheelConnection = require('../db');
const fs = require('fs');
const copyFrom = require('pg-copy-streams').from


function webhookDbModel() {
    this.jobListsWebhookDetails = async (csvFile) => {
        try {
            console.log(`In jobListsWebhookDetails `);
            fs.writeFileSync("cleanedup.csv", csvFile);
           

            let stream = dbFlyvheelConnection.getClient().query(copyFrom(`COPY job_master_stg_tbl FROM STDIN DELIMITERS ',' CSV HEADER`))
            console.log('stream', stream);            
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
        }).catch((error) => { 
                console.log("eRRRRRor 11 ", error);
            return { "statusCode": 400, "message": error, "data" : {} } 
            });
    }
        catch (err) {
             console.log("eRRRRRor 222", error);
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

                if ((element.current_application_status != "Applied") && (element.current_application_status != "Viewed") && (element.current_application_status != "Interviewed") && (element.current_application_status != "Rejected") && (element.current_application_status != "Hired") && (element.current_application_status != "Joined")) {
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

    

    this.courseListsWebhookDetails = async (csvFile) => {
        try {
            console.log(`In courseListsWebhookDetails `);
            fs.writeFileSync("cleanedup_course.csv", csvFile);
            

            let stream = dbFlyvheelConnection.getClient().query(copyFrom(`COPY learning.course_master_stg_tbl FROM STDIN DELIMITERS ',' CSV HEADER`))
            console.log('!!!!!!!!!! ', stream);
            return new Promise((resolve, reject) => {
            let fileStream = fs.createReadStream('cleanedup_course.csv');
            fileStream.pipe(stream);
            fileStream.on('error', (error) => {
                console.log('Error ', error);
            })
            stream.on('error', reject);
            stream.on('finish', resolve);
        }).then(() => {
            return { "statusCode": 200, "message": "Record inserted successfully"}
        }).catch((error) => { 
            console.log("err from db====> 111111111 ", error);
            return { "statusCode": 400, "message": error, "data" : {} } 
        });
    }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }


    this.courseStatusDetails = async (body) => {
        console.log(typeof (body));

        try {
            for (const element of body) {
                let user_name = element.user_name;
                let email_id = element.email_id;
                let mobile_no = element.mobile_no;
                let course_id = element.course_id;
                let course_partner_name = element.course_partner_name.toLowerCase();
                let course_name = element.course_name;
                let course_completion_status = element.course_completion_status;
                let course_subpartner_name = element.course_subpartner_name;
                let course_certificate_link = element.course_certificate_link;
                let course_certified_date = element.course_certified_date;
                console.log("element of array", element);

               

                const result = await dbFlyvheelConnection.getClient().query(
                `SELECT lrn.account_login_id FROM learning.learning_profile_tbl lrn
                INNER JOIN learning.course_registration_tbl reg
                ON reg.lrn_account_login_id = lrn.account_login_id
                WHERE lrn.active = 1 and reg.active = 1
                AND lrn.lrn_primary_phone_number = $1 AND LOWER(reg.course_partner_name) = LOWER($2)
                AND reg.course_id = $3`, [`${mobile_no}`, `${course_partner_name}`, `${course_id}`]);
                if (result.rowCount > 0) {
                    await dbFlyvheelConnection.getClient().query(`call learning.update_course_completion_status($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, [`UPDATE`, user_name, email_id, mobile_no, course_id, course_partner_name, course_name, course_completion_status, course_subpartner_name, course_certificate_link, course_certified_date]);
                } else {
                    return ({ "statusCode": 400, "message": `No record found` });
                }
            }
            return ({ "statusCode": 200, "message": "Course status updated successfully" });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getEnrolledDetails = async (user_id) => {
        try {
            const result = await dbFlyvheelConnection.getClient().query(`select * from learning.get_DR_reddys_API2_vw WHERE account_login_id= $1`, [`${user_id}`]);
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "No record found", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    // Pillar III
    this.volunteerListsWebhookDetails = async (csvFile) => {
        try {
            console.log(`In volunteerListsWebhookDetails `);
            fs.writeFileSync("cleanedup_volunteer.csv", csvFile);
            //const client = await getClient();
            // console.log(`client connected `);
            // const result = await client.query(`\COPY flyvheel_jobs_list FROM '../cleanedup.csv' DELIMITERS ',' CSV QUOTE '''';`);
            // \COPY my_table FROM 'C:/Users/bahusse/Desktop/file2.txt' DELIMITERS ',' CSV QUOTE '''';
            // console.log(`Created.`, result);

            let stream = dbFlyvheelConnection.getClient().query(copyFrom(`COPY volunteering.volunteering_opportunity_master_stg_tbl FROM STDIN DELIMITERS ',' CSV HEADER`))
            console.log('!!!!!!!!!! ', stream);
            return new Promise((resolve, reject) => {
            let fileStream = fs.createReadStream('cleanedup_volunteer.csv');
            fileStream.pipe(stream);
            fileStream.on('error', (error) => {
                console.log('Error ', error);
            })
            stream.on('error', reject);
            stream.on('finish', resolve);
        }).then(() => {
            return { "statusCode": 200, "message": "Record inserted successfully"}
        }).catch((error) => { 
            console.log("err from db====> 111111111 ", error);
            return { "statusCode": 400, "message": error, "data" : {} } 
        });
    }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.volOppStatusDetails = async (body) => {
        console.log(typeof (body));

        try {
            for (const element of body) {
                let user_name = element.user_name;
                let email_id = element.email_id;
                let mobile_no = element.mobile_no;
                let vol_op_id = element.vol_op_id;
                let vol_op_partner_name = element.vol_op_partner_name;
                let vol_op_title = element.vol_op_title;
                let vol_op_completion_status = element.vol_op_completion_status;
                let vol_op_subpartner_name = element.vol_op_subpartner_name;
                let vol_op_certificate_link = element.vol_op_certificate_link;
                let vol_op_certified_date = element.vol_op_certified_date;
                console.log("element of array", element);

                const result = await dbFlyvheelConnection.getClient().query(
                `SELECT vol_pro.account_login_id FROM volunteering.volunteer_profile_tbl vol_pro
                INNER JOIN volunteering.volunteering_opportunity_registration_tbl vol_reg
                ON vol_reg.vol_op_account_login_id = vol_pro.account_login_id
                WHERE vol_pro.active = 1 and vol_reg.active = 1
                AND vol_pro.vol_primary_phone_number = $1 AND vol_reg.vol_op_partner_name = $2
                AND vol_reg.vol_op_id = $3`, [`${mobile_no}`, `${vol_op_partner_name}`, `${vol_op_id}`]);
                if (result.rowCount > 0) {
                    await dbFlyvheelConnection.getClient().query(`call volunteering.update_volunteering_opportunity_completion_status($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11)`, [`UPDATE`, user_name, email_id, mobile_no, vol_op_id, vol_op_partner_name, vol_op_title, vol_op_completion_status, vol_op_subpartner_name, vol_op_certificate_link, vol_op_certified_date]);
                } else {
                    return ({ "statusCode": 400, "message": `No registrations found for this opportunity` });
                }
            }
            return ({ "statusCode": 200, "message": "Volunteer opportunity status updated successfully" });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getJobsDetails = async () => {
        try {
            const result = await dbFlyvheelConnection.getClient()
            .query(`select job_id, job_title, job_description, job_work_location1, mode_of_work, min_experinace, minmum_salary::numeric(10,0), maximum_salary::numeric(10,0), minimum_age, maximum_age, minimum_education, skills_required, employement_type, job_start_date, job_post_date, link_to_apply, number_of_positions, salary_range, company_name, company_address, shift_type, interview_date, responsibility, documents_required, apply_via, work_place, work_hours, working_days from public.job_master_tbl where active = 1`);
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "No record found", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    //p2e courses
    //inserCourses
}

module.exports = new webhookDbModel();
