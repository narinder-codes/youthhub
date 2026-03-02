const dbConnection = require('../db');

function jobsDbController() {

    
    this.bookmarkDetails = async (body) => {

        const user_id = body.user_id;
        const bookmark_job1 = body.bookmark_job1;
        const bookmark_job1_partner = body.bookmark_job1_partner;
        const bookmark_job2 = body.bookmark_job2;
        const bookmark_job2_partner = body.bookmark_job2_partner
        const bookmark_job3 = body.bookmark_job3;
        const bookmark_job3_partner = body.bookmark_job3_partner;
        const bookmark_job4 = body.bookmark_job4;
        const bookmark_job4_partner = body.bookmark_job4_partner;
        const bookmark_job5 = body.bookmark_job5;
        const bookmark_job5_partner = body.bookmark_job5_partner;

        try {

           
            await dbConnection.getClient().query(`call public.create_update_job_seeker_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['INSERT', `${user_id}`, `${bookmark_job1}`, `${bookmark_job1_partner}`, `${bookmark_job2}`, `${bookmark_job2_partner}`, `${bookmark_job3}`, `${bookmark_job3_partner}`, `${bookmark_job4}`, `${bookmark_job4_partner}`, `${bookmark_job5}`, `${bookmark_job5_partner}`]);
           
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
          
        }
    }

    this.getBookmarkDetails = async (auth) => {

        const user_id = auth;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_bookmarks_vw WHERE account_login_id= $1`, [`${user_id}`]);
            


            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
           
        }
    }

    this.updateBookmarkDetails = async (body) => {

        const user_id = body.user_id;
        const bookmark_job1 = body.bookmark_job1;
        const bookmark_job1_partner = body.bookmark_job1_partner;
        const bookmark_job2 = body.bookmark_job2;
        const bookmark_job2_partner = body.bookmark_job2_partner
        const bookmark_job3 = body.bookmark_job3;
        const bookmark_job3_partner = body.bookmark_job3_partner;
        const bookmark_job4 = body.bookmark_job4;
        const bookmark_job4_partner = body.bookmark_job4_partner;
        const bookmark_job5 = body.bookmark_job5;
        const bookmark_job5_partner = body.bookmark_job5_partner;

        try {

            const result = await dbConnection.getClient().query(`call public.create_update_job_seeker_bookmarks($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['UPDATE', `${user_id}`, `${bookmark_job1}`, `${bookmark_job1_partner}`, `${bookmark_job2}`, `${bookmark_job2_partner}`, `${bookmark_job3}`, `${bookmark_job3_partner}`, `${bookmark_job4}`, `${bookmark_job4_partner}`, `${bookmark_job5}`, `${bookmark_job5_partner}`]);
         
            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err });
            
        }
    }

    
    this.appliedJobs = async (body) => {
        const user_id = body.user_id;
        const jobs = body.jobs;

        try {

            for (const element of jobs) {
                const job_id = element.job_id;
                const employer_id = element.employer_id;
                const current_application_status = element.status_of_job;

                await dbConnection.getClient().query(`call public.create_update_job_seeker_applications($1, $2, $3, $4, $5)`, [`INSERT`, `${user_id}`, `${job_id}`, `${employer_id}`, `${current_application_status}`]);
                
            }

            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getAppliedJobs = async (auth) => {
        const user_id = auth;

        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_applications_vw WHERE user_id= $1`, [`${user_id}`]);
                       

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateAppliedJobs = async (body) => {

        const user_id = body.user_id;
        const jobs = body.jobs;
        console.log("jobs===>", jobs);

        try {

            for (const element of jobs) {
                const job_id = element.job_id;
                const employer_id = element.employer_id;
                const current_application_status = element.status_of_job;
                const job_id_exist = await dbConnection.getClient().query(`select job_id from public.get_job_seeker_applications_vw WHERE user_id= $1 and job_id= $2`, [`${user_id}`, `${job_id}`]);

                if ((job_id_exist.rows).length > 0) {
                    if (job_id_exist.rows[0].job_id === job_id) {
                        await dbConnection.getClient().query(`call public.create_update_job_seeker_applications($1, $2, $3, $4, $5)`, [`UPDATE`, `${user_id}`, `${job_id}`, `${employer_id}`, `${current_application_status}`]);
                    }
                } else {
                    await dbConnection.getClient().query(`call public.create_update_job_seeker_applications($1, $2, $3, $4, $5)`, [`INSERT`, `${user_id}`, `${job_id}`, `${employer_id}`, `${current_application_status}`]);
                }
            }

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    
    // this.reportJobs = async (body) => {

    //     const user_id = body.user_id;
    //     const jobs = body.jobs;

    //     try {
    //         for (const element of jobs) {
    //             const job_id = element.job_id;
    //             const grievance_comments = element.report_description;

    //             await dbConnection.getClient().query(`call public.create_update_job_grievance($1, $2, $3, $4)`, ['INSERT', `${user_id}`, `${job_id}`, `${grievance_comments}`]);
    //         }

    //         return ({ "statusCode": 201, "message": "Created", "data": {} });
    //     }
    //     catch (err) {
    //         console.log("err from db====>", err);
    //         throw ({ "statusCode": 500, "message": err, "data": {} });
    //     }
    // }

    this.reportJobs = async (body) => {

        const user_id = body.user_id;
        const job_id = body.job_id;
        const job_source = body.job_source;
        const job_title = body.job_title;
        const account_login_id_of_initiator = body.account_login_id_of_initiator;
        const first_name = body.first_name;
        const primary_email = body.primary_email;
        const primary_phone_number = body.primary_phone_number;
        const report_comments = body.report_comments;
        const report_status = body.report_status;
        const attachment = body.attachment;
        console.log('report_status', report_status);

        try {
            
            await dbConnection.getClient().query(`call public.create_update_report_a_job($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)`, ['INSERT', user_id, job_id, job_source, job_title, account_login_id_of_initiator, first_name, primary_email, primary_phone_number, report_comments, report_status, attachment]);
            // console.log(`Created.`, result);
            
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            // res.status(400);
            // res.send(err);
        }
    }

    this.getReportJobs = async (job_id, job_source, account_login_id_of_initiator) => {

        try {
           
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_report_jobs_vw WHERE job_id = $1 AND job_source = $2 AND account_login_id_of_initiator = $3`, [`${job_id}`, `${job_source}`, `${account_login_id_of_initiator}`], );
          console.log('result:', result.rows);

            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
            
        }
    }

    this.filter = async (body) => {
        const user_id = body.user_id;
        const search_criteria1 = body.search_criteria1;
        const search_criteria2 = body.search_criteria2;
        const search_criteria3 = body.search_criteria3;
        const search_criteria4 = body.search_criteria4;
        const search_criteria5 = body.search_criteria5;
        const filter1 = JSON.stringify(body.filter1);
        const filter2 = body.filter2;
        const filter3 = body.filter3;
        const filter4 = body.filter4;
        const filter5 = body.filter5;
        const bookmark_job1 = body.bookmark_job1;
        const bookmark_job2 = body.bookmark_job2;
        const bookmark_job3 = body.bookmark_job3;
        const bookmark_job4 = body.bookmark_job4;
        const bookmark_job5 = body.bookmark_job5;
        console.log("filter1=====>", body);

        try {

            const result = await dbConnection.getClient().query(`call public.create_update_job_seeker_bookmark_filter($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`, ['INSERT', `${user_id}`, `${search_criteria1}`, `${search_criteria2}`, `${search_criteria3}`, `${search_criteria4}`, `${search_criteria5}`, `${filter1}`, `${filter2}`, `${filter3}`, `${filter4}`, `${filter5}`, `${bookmark_job1}`, `${bookmark_job2}`, `${bookmark_job3}`, `${bookmark_job4}`, `${bookmark_job5}`]);
          

            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }
            return { "statusCode": 201, "message": "Created", "data": {} };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getFilter = async (auth) => {
        const user_id = auth;

        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_bookmark_filter_vw WHERE account_login_id= $1`, [`${user_id}`]);
            

            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updateFilter = async (body) => {
        
        const user_id = body.user_id;
        const search_criteria1 = body.search_criteria1;
        const search_criteria2 = body.search_criteria2;
        const search_criteria3 = body.search_criteria3;
        const search_criteria4 = body.search_criteria4;
        const search_criteria5 = body.search_criteria5;
        const filter1 = JSON.stringify(body.filter1);
        const filter2 = body.filter2;
        const filter3 = body.filter3;
        const filter4 = body.filter4;
        const filter5 = body.filter5;
        const bookmark_job1 = body.bookmark_job1;
        const bookmark_job2 = body.bookmark_job2;
        const bookmark_job3 = body.bookmark_job3;
        const bookmark_job4 = body.bookmark_job4;
        const bookmark_job5 = body.bookmark_job5;

        try {

            const result = await dbConnection.getClient().query(`call public.create_update_job_seeker_bookmark_filter($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17)`, ['UPDATE', `${user_id}`, `${search_criteria1}`, `${search_criteria2}`, `${search_criteria3}`, `${search_criteria4}`, `${search_criteria5}`, `${filter1}`, `${filter2}`, `${filter3}`, `${filter4}`, `${filter5}`, `${bookmark_job1}`, `${bookmark_job2}`, `${bookmark_job3}`, `${bookmark_job4}`, `${bookmark_job5}`]);
           

            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }
            return { "statusCode": 200, "message": "Updated", "data": {} };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getJobsByJobId = async (body) => {
        const job_id = body.job_id;
        let jobId = '';
        for (let val of job_id) {
            let value = JSON.stringify(val);
            jobId = jobId + ',' + value;
             console.log("jobId========>",jobId);              
        }
        jobId = jobId.slice(1);
        jobId = jobId.replaceAll(`"`, `'`);

        try {


            const result = await dbConnection.getClient().query(`select * from public.get_job_master_vw WHERE job_id in (${jobId})`);

            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "JobId is not present in DB", "data": {} };
            }
                return { "statusCode": 200, "message": "", "data": result.rows };
            
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.deletePostedJob = async (body) => {

        const user_id = body.user_id;
        let job_id = body.job_id;
        let job_source = body.job_source;
        console.log("user_id=====>", user_id);

        try {

            const result = await dbConnection.getClient().query(`call public.create_update_job_status($1, $2, $3, $4)`, ['DELETE', `${user_id}`, `${job_id}`, `${job_source}`]);
          

            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }
            return { "statusCode": 200, "message": "Deleted", "data": {} };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }
}

module.exports = new jobsDbController();
