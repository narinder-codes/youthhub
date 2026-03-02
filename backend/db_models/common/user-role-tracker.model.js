const dbConnection = require('../db');


function UserRoleDBModel() {

    this.updateUserRoleTracker = async (body) => {
        const user_id = body.user_id;
        console.log("user_id,", user_id);
        let user_persona = body.user_persona;

        try {
            const result = await dbConnection.getClient().query(`call public.create_update_user_role_tracker($1, $2, $3)`, [`UPDATE`, `${user_id}`, `${user_persona}`]);

            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details does not exist in DB", "data": {} };
            }
            return ({ "statusCode": 200, "message": "user role updated", "data": {} });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
}

module.exports = new UserRoleDBModel();