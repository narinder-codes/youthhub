function schema() {
    this.skillsSchema = async(data) => {
        let employerSchema = {
            "user_id": data[0].account_login_id,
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
            ]
        }
        return employerSchema;
    }

    this.additionalInfoSchema = async(data) => {
        console.log("data===>",data[0]);
        let addInfoSchema = {
            "user_id": data[0].account_login_id,
            "preferred_language": [
                {
                    "preferred_language": data[0].preferred_language1,
                    "preferred_language_proficiency": data[0].language1_proficiency
                },
                {
                    "preferred_language": data[0].preferred_language2,
                    "preferred_language_proficiency": data[0].language2_proficiency
                },
                {
                    "preferred_language": data[0].preferred_language3,
                    "preferred_language_proficiency": data[0].language3_proficiency
                }
            ],
            "preferred_work_location": data[0].preferred_work_location4,
            "additional_link": data[0].additional_link
        }
        return addInfoSchema;
    }

}
module.exports = new schema();