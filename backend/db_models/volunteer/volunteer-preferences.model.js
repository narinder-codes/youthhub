const dbConnection = require('../db');

function volunteerPreferencesDbController(){
    
    // volunteerPreferences details
    this.volunteerPreferences = async (body) =>{
        const account_login_id = body.user_id;
        const vol_area_of_interest_array = body.vol_area_of_interest;
        const area_of_interest1 = vol_area_of_interest_array[0].area_of_interest;
        console.log("inside array area of interest----------------", area_of_interest1);
        console.log("data", account_login_id);
        const area_of_interest2 = vol_area_of_interest_array[1] && vol_area_of_interest_array[1].area_of_interest;
        const area_of_interest3 = vol_area_of_interest_array[2] && vol_area_of_interest_array[2].area_of_interest;
        const vol_skill_interest_array = body.vol_skill_interest;
        const vol_skill_interest1 = vol_skill_interest_array[0].skill_interest;
        console.log("inside array skills----------------", vol_skill_interest1);
        console.log("data", account_login_id);
        const vol_skill_interest2 = vol_skill_interest_array[1] && vol_skill_interest_array[1].skill_interest;
        const vol_skill_interest3 = vol_skill_interest_array[2] && vol_skill_interest_array[2].skill_interest;
        let vol_availability_mode = body.vol_availability_mode;
        let vol_in_person_location1 = body.vol_in_person_location1;
        let vol_in_person_location2 = body.vol_in_person_location2;
        let vol_in_person_location3 = body.vol_in_person_location3;
        let vol_certificate_needed = body.vol_certificate_needed;
        let vol_current_field_of_work = body.vol_current_field_of_work;
        let vol_min_stiphend = body.vol_min_stiphend;
        let vol_max_stiphend = body.vol_max_stiphend;

        try {
            await dbConnection.getClient().query(`call volunteering.create_update_volunteer_preferences($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,[`INSERT`, account_login_id, vol_availability_mode, vol_certificate_needed, vol_min_stiphend, vol_max_stiphend, area_of_interest1, area_of_interest2, area_of_interest3, vol_in_person_location1, vol_in_person_location2, vol_in_person_location3, vol_current_field_of_work, vol_skill_interest1, vol_skill_interest2, vol_skill_interest3])
            return ({ "statusCode": 201, "message": "Created", "data": {} });
            } 
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.updatevolunteerPreferences = async (body) =>{
        const account_login_id = body.user_id;
        const vol_area_of_interest_array = body.vol_area_of_interest;
        const area_of_interest1 = vol_area_of_interest_array[0].area_of_interest;
        console.log("inside array area of interest----------------", area_of_interest1);
        console.log("data", account_login_id);
        const area_of_interest2 = vol_area_of_interest_array[1] && vol_area_of_interest_array[1].area_of_interest;
        const area_of_interest3 = vol_area_of_interest_array[2] && vol_area_of_interest_array[2].area_of_interest;
        const vol_skill_interest_array = body.vol_skill_interest;
        const vol_skill_interest1 = vol_skill_interest_array[0].skill_interest;
        console.log("inside array skills----------------", vol_skill_interest1);
        console.log("data", account_login_id);
        const vol_skill_interest2 = vol_skill_interest_array[1] && vol_skill_interest_array[1].skill_interest;
        const vol_skill_interest3 = vol_skill_interest_array[2] && vol_skill_interest_array[2].skill_interest;
        let vol_availability_mode = body.vol_availability_mode;
        let vol_in_person_location1 = body.vol_in_person_location1;
        let vol_in_person_location2 = body.vol_in_person_location2;
        let vol_in_person_location3 = body.vol_in_person_location3;
        let vol_certificate_needed = body.vol_certificate_needed;
        let vol_current_field_of_work = body.vol_current_field_of_work;
        let vol_min_stiphend = body.vol_min_stiphend;
        let vol_max_stiphend = body.vol_max_stiphend;
        try {
            await dbConnection.getClient().query(`call volunteering.create_update_volunteer_preferences($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16)`,[`UPDATE`, account_login_id, vol_availability_mode, vol_certificate_needed, vol_min_stiphend, vol_max_stiphend, area_of_interest1, area_of_interest2, area_of_interest3, vol_in_person_location1, vol_in_person_location2, vol_in_person_location3, vol_current_field_of_work, vol_skill_interest1, vol_skill_interest2, vol_skill_interest3])
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
            } 
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }

    this.getVolunteerPreferences = async (data) => {
        const user_id = data;

        try {       
            const result = await dbConnection.getClient().query(`select * from volunteering.get_vol_profile_preferences_vw WHERE account_login_id= $1`, [`${user_id}`]);
            // console.log("skills=====>",result.rows);            
            
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist", "data": {} };
            }
                let learnerSchema = {
                    "user_id": result.rows[0].account_login_id,
                    "vol_area_of_interest": [
                        {
                            "area_of_interest": result.rows[0].vol_area_of_interest1
                        },
                        {
                            "area_of_interest": result.rows[0].vol_area_of_interest2
                        },
                        {
                            "area_of_interest": result.rows[0].vol_area_of_interest3
                        }
                    ],
                    "vol_skill_interest": [
                        {
                            "skill_interest": result.rows[0].vol_skill_interest1
                        },
                        {
                            "skill_interest": result.rows[0].vol_skill_interest2
                        },
                        {
                            "skill_interest": result.rows[0].vol_skill_interest3
                        }
                    ],
                    "vol_availability_mode": result.rows[0].vol_availability_mode,
                    "vol_in_person_location": result.rows[0].vol_in_person_location1,
                    "vol_certificate_needed": result.rows[0].vol_certificate_needed,
                    "vol_min_stiphend": result.rows[0].vol_min_stiphend,
                    "vol_max_stiphend": result.rows[0].vol_max_stiphend,
                    "vol_current_field_of_work": result.rows[0].vol_current_field_of_work  
                }
            return { "statusCode": 200, "message": "", "data": learnerSchema };
        }
        catch (err) {
            console.log("err from db====>", err);
            throw ({ "statusCode": 500, "message": err, "data": {} });
        }
    }
}
module.exports = new volunteerPreferencesDbController();