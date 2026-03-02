function schema() {
    this.preferencesSchema = async(data) => {
        let jobseekerSchema = {
            "user_id": data[0].account_login_id,
            "preferred_job_domain": [
                {
                    "domain_name": data[0].preferred_job_domain1
                },
                {
                    "domain_name": data[0].preferred_job_domain2
                },
                {
                    "domain_name": data[0].preferred_job_domain3
                }
            ],
            "preferred_skill": [
                {
                    "preferred_skill_name": data[0].preferred_skill1,
                    "preferred_skill_proficiency": data[0].preferred_skill1_proficiency
                },
                {
                    "preferred_skill_name": data[0].preferred_skill2,
                    "preferred_skill_proficiency": data[0].preferred_skill2_proficiency
                },
                {
                    "preferred_skill_name": data[0].preferred_skill3,
                    "preferred_skill_proficiency": data[0].preferred_skill3_proficiency
                },
                {
                    "preferred_skill_name": data[0].preferred_skill4,
                    "preferred_skill_proficiency": data[0].preferred_skill4_proficiency
                },
                {
                    "preferred_skill_name": data[0].preferred_skill5,
                    "preferred_skill_proficiency": data[0].preferred_skill5_proficiency
                }
            ],
            "last_month_salary": data[0].last_month_salary == null ? "0" : data[0].last_month_salary,
            "preferred_work_location": [
                {
                    "location": data[0].preferred_work_location1
                },
                {
                    "location": data[0].preferred_work_location2
                },
                {
                    "location": data[0].preferred_work_location3
                }
            ]
        }
        return jobseekerSchema;
    }

    this.additionalInfoSchema = async(data) => {
        console.log("data===>",data[0]);
        let addInfoSchema = {
            "user_id": data[0].account_login_id,
            "preffered_industries":[data[0].preferred_industry1, data[0].preferred_industry2, data[0].preferred_industry3],
            "preferred_job_type":data[0].preferred_job_type,
            "preferred_mode_of_work":data[0].preferred_mode_of_work,
            "preffered_work_time": data[0].preferred_work_time,
            "additional_link": data[0].additional_link
        }
        return addInfoSchema;
    }
}
module.exports = new schema();