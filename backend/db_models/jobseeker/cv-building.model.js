const dbConnection = require('../db');

function cvBuildingDbController() {

   
    this.educationDetails = async (body) => {
        console.log("body====>", body.education);
        const user_id = body.user_id;
        const education = body.education;

        try {

            for (const element of education) {

                let education_institute_name = element.school;
                let education_grade = element.field_of_study;
                let grade_start_date = element.start_date || element.year_of_passing || null;
                let grade_end_date = element.end_date || element.year_of_passing || null;
                let education_institute_address = element.city;
                let percentage_range = element.percentage_range;
                console.log("grade_start_date", grade_start_date);

                await dbConnection.getClient().query(`call public.create_update_job_seeker_education($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)`, ['INSERT', `${user_id}`, `${education_institute_name}`, `${education_grade}`, grade_start_date, grade_end_date, ``, `${education_institute_address}`, ``, `${percentage_range}`]);

            }
            

            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getEducationDetails = async (auth) => {

        const user_id = auth;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_education_vw WHERE account_login_id= $1`, [`${user_id}`]);
            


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
    this.updateEducationDetails = async (body) => {

        const user_id = body.user_id;
        const education = body.education;

        try {

            for (const element of education) {

                let education_institute_name = element.school;
                let education_grade = element.field_of_study;
                let grade_start_date = element.start_date;
                let grade_end_date = element.year_of_passing ? element.year_of_passing : element.end_date;
                

                await dbConnection.getClient().query(`call public.create_update_job_seeker_education($1, $2, $3, $4, $5, $6)`, ['UPDATE', `${user_id}`, `${education_institute_name}`, `${education_grade}`, `${grade_start_date}`, `${grade_end_date}`]);

            }


          

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });

        }
    }

   
    this.experienceDetails = async (body) => {

        const user_id = body.user_id;
        const experiences = body.experiences;
       
        try {
            console.log("experiences------>", experiences.length);
            if (experiences.length === 0) {
                await dbConnection.getClient().query(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6, $7)`, ['INSERT', `${user_id}`, null, null, null, null, null]);
            } else {
                for (const element of experiences) {
                    console.log("company_name");
                    let performed_job_role = element.job_title;
                    let company_name = element.company_name;
                    let start_date = element.start_date || null;
                    let end_date = element.end_date || null;
                    let performed_job_responsibilities = element.responsibilities;
                    console.log("company_name", company_name);
                    await dbConnection.getClient().query(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6, $7)`, ['INSERT', `${user_id}`, `${company_name}`, `${performed_job_role}`, `${performed_job_responsibilities}`, start_date, end_date]);
                }
            }
            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getExperienceDetails = async (auth) => {

        const user_id = auth;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_experience_vw WHERE account_login_id= $1`, [`${user_id}`]);
            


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
    this.updateExperienceDetails = async (body) => {

        const user_id = body.user_id;
        const experiences = body.experiences;
      
        try {

            for (const element of experiences) {

                let job_title = element.job_title;
                let company_name = element.company_name;
                let start_date = element.start_date;
                let end_date = element.end_date;
             

                const change_in_existing_data = await dbConnection.getClient().query(`select * from public.get_job_seeker_experience_vw WHERE (account_login_id= $1) and ((company_name= $2) or (performed_job_role = $3))`, [`${user_id}`, `${company_name}`, `${job_title}`]);

                if ((change_in_existing_data.rows).length > 0) {
                    if (change_in_existing_data.rows[0].account_login_id === user_id) {
                        console.log("job_title=====>", job_title);
                        await dbConnection.getClient().query(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6)`, [`UPDATE`, `${user_id}`, `${company_name}`, `${job_title}`, `${start_date}`, `${end_date}`]);
                    }
                } else {
                    await dbConnection.getClient().query(`call public.create_update_job_seeker_experience($1, $2, $3, $4, $5, $6)`, ['INSERT', `${user_id}`, `${company_name}`, `${job_title}`, `${start_date}`, `${end_date}`]);
                }
            }

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err });
            
        }
    }

  
    this.jobseekerResumeDetails = async (body) => {

        const user_id = body.user_id;
        const career_objective = body.career_objective;
        const dont_show_my_profile_to_current_employer = body.dont_show_my_profile_to_current_employer;
        const receive_email_updates = body.receive_email_updates;
        const profile_visible_to_others = body.profile_visible_to_others;

        try {

            const data = await dbConnection.getClient().query(`select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`, [user_id]);
            const resume_url = (data.rows.length == 1) ? data.rows[0].resume_url : null;
            const profile_photo_url = (data.rows.length == 1) ? data.rows[0].profile_photo_url : null;
            const yuwaah_resume_url = (data.rows.length == 1) ? data.rows[0].yuwaah_resume_url : null;

            await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6,$7,$8,$9)`, ['INSERT', user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);

            return ({ "statusCode": 201, "message": "Created", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
          
        }
    }

    this.getJobseekerResumeDetails = async (auth) => {

        const user_id = auth;
        try {

            const result = await dbConnection.getClient().query(`select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`, [user_id]);
            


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

    this.updateJobseekerResumeDetails = async (body) => {

        const user_id = body.user_id;
        const career_objective = body.career_objective;
        const dont_show_my_profile_to_current_employer = body.dont_show_my_profile_to_current_employer;
        const receive_email_updates = body.receive_email_updates;
        const profile_visible_to_others = body.profile_visible_to_others;


        try {


            const data = await dbConnection.getClient().query(`select * from public.get_job_seeker_resume_vw WHERE account_login_id= $1`, [user_id]);
            const resume_url = (data.rows.length == 1) ? data.rows[0].resume_url : null;
            const profile_photo_url = (data.rows.length == 1) ? data.rows[0].profile_photo_url : null;
            const yuwaah_resume_url = (data.rows.length == 1) ? data.rows[0].yuwaah_resume_url : null;

            const result = await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6,$7,$8,$9)`, ['UPDATE', user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);
           

            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }

            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
          
         
        }
    }

 
    this.blobURLforCV = async (user_id, file) => {
        try {
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let career_objective = (result.rows.length == 1) ? result.rows[0].career_objective : null;
            let resume_url = file;
            let dont_show_my_profile_to_current_employer = (result.rows.length == 1) ? result.rows[0].dont_show_my_profile_to_current_employer : false;
            let receive_email_updates = (result.rows.length == 1) ? result.rows[0].receive_email_updates : false;
            let profile_photo_url = (result.rows.length == 1) ? result.rows[0].profile_photo_url : null;
            let yuwaah_resume_url = (result.rows.length == 1) ? result.rows[0].yuwaah_resume_url : null;
            let profile_visible_to_others = (result.rows.length == 1) ? result.rows[0].profile_visible_to_others : false;
            await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);
            
            return ({ "statusCode": 200, "message": "Resume URL uploaded successfully", "data": { "URL": resume_url } });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.getBlobURLCV = async (user_id) => {
        try {
            
            const result = await dbConnection.getClient().query(`SELECT yuwaah_resume_url FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let blobURL = result.rows[0].yuwaah_resume_url;
            
            return blobURL;
        }
        catch (err) {
            let errObj = { "statusCode": 500, "message": err, "data": {} };
            throw errObj;
        }
    }

    this.deleteBlobURLCV = async (user_id, file) => {
        try {
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let career_objective = (result.rows.length == 1) ? result.rows[0].career_objective : null;
            let resume_url = (result.rows.length == 1) ? result.rows[0].resume_url : null;
            let dont_show_my_profile_to_current_employer = (result.rows.length == 1) ? result.rows[0].dont_show_my_profile_to_current_employer : false;
            let receive_email_updates = (result.rows.length == 1) ? result.rows[0].receive_email_updates : false;
            let profile_photo_url = (result.rows.length == 1) ? result.rows[0].profile_photo_url : null;
            let yuwaah_resume_url = null;
            let profile_visible_to_others = (result.rows.length == 1) ? result.rows[0].profile_visible_to_others : false;
            await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);
          
            return ({ "statusCode": 200, "message": "URL deleted" });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.createResumeURL = async (user_id, file) => {
        try {
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let career_objective = (result.rows.length == 1) ? result.rows[0].career_objective : null;
            let resume_url = (result.rows.length == 1) ? result.rows[0].resume_url : null;
            let dont_show_my_profile_to_current_employer = (result.rows.length == 1) ? result.rows[0].dont_show_my_profile_to_current_employer : false;
            let receive_email_updates = (result.rows.length == 1) ? result.rows[0].receive_email_updates : false;
            let profile_photo_url = (result.rows.length == 1) ? result.rows[0].profile_photo_url : null;
            let yuwaah_resume_url = file;
            let profile_visible_to_others = (result.rows.length == 1) ? result.rows[0].profile_visible_to_others : false;
            await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);
            
            return ({ "statusCode": 200, "message": "Resume URL uploaded successfully", "data": { "URL": yuwaah_resume_url } });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.blobURLforImage = async (user_id, file) => {
        try {
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let career_objective = (result.rows.length == 1) ? result.rows[0].career_objective : null;
            let resume_url = (result.rows.length == 1) ? result.rows[0].resume_url : null;
            let dont_show_my_profile_to_current_employer = (result.rows.length == 1) ? result.rows[0].dont_show_my_profile_to_current_employer : false;
            let receive_email_updates = (result.rows.length == 1) ? result.rows[0].receive_email_updates : false;
            let profile_photo_url = file;
            let yuwaah_resume_url = (result.rows.length == 1) ? result.rows[0].yuwaah_resume_url : null;
            let profile_visible_to_others = (result.rows.length == 1) ? result.rows[0].profile_visible_to_others : false;
            await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);
            
            return ({ "statusCode": 200, "message": "Profile image URL uploaded successfully", "data": { "URL": profile_photo_url } });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.getBlobURLImage = async (user_id) => {
        try {
            
            const result = await dbConnection.getClient().query(`SELECT profile_photo_url FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let blobURL = result.rows[0].profile_photo_url;
            
            return blobURL;
        }
        catch (err) {
            
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.deleteBlobURLImage = async (user_id, file) => {
        try {
            
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_job_seeker_resume_vw WHERE account_login_id = $1;`, [user_id]);
            let career_objective = (result.rows.length == 1) ? result.rows[0].career_objective : null;
            let resume_url = (result.rows.length == 1) ? result.rows[0].resume_url : null;
            let dont_show_my_profile_to_current_employer = (result.rows.length == 1) ? result.rows[0].dont_show_my_profile_to_current_employer : false;
            let receive_email_updates = (result.rows.length == 1) ? result.rows[0].receive_email_updates : false;
            let profile_photo_url = null;
            let yuwaah_resume_url = (result.rows.length == 1) ? result.rows[0].yuwaah_resume_url : null;
            let profile_visible_to_others = (result.rows.length == 1) ? result.rows[0].profile_visible_to_others : false;
            await dbConnection.getClient().query(`call public.create_update_job_seeker_resume($1, $2, $3, $4, $5, $6, $7, $8, $9)`, [`UPDATE`, user_id, career_objective, resume_url, dont_show_my_profile_to_current_employer, receive_email_updates, profile_photo_url, yuwaah_resume_url, profile_visible_to_others]);
           
            return ({ "statusCode": 200, "message": "URL deleted" });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

}

module.exports = new cvBuildingDbController();