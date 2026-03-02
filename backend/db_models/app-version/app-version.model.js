const dbConnection = require('../db');

function AppVersionDBModel() {

    this.updateAppVersionDetails = async (body) => {
        const user_id = body.user_id;
        let login_id = body.login_id;
        let role = body.role;
        let app_version = body.app_version;
        try {
            const result = await dbConnection.getClient().query(`call public.update_user_app_version($1, $2, $3, $4)`, [`${role}`, `${login_id}`, `${user_id}`, `${app_version}`]);
            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details doesnot exist in DB", "data": {} };
            }
            return ({ "statusCode": 200, "message": "Updated", "data": {} });
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.loadAppVersionDetails = async (body) => {
        const user_id = body.user_id;
        let app_version = body.app_version;
        let release_date = body.release_date;
        let critical_release = body.critical_release;
        let release_comments = body.release_comments;
        
        try {
            const result = await dbConnection.getClient().query(`call public.create_youthhub_app_versions($1, $2, $3, $4, $5, $6)`, [`INSERT`,`${user_id}`, `${app_version}`, `${release_date}`, `${critical_release}`, `${release_comments}`]);
            if (result.rowCount === 0) {
                return { "statusCode": 400, "message": "User details does not exist in DB", "data": {} };
            }
            return ({ "statusCode": 200, "message": "Version added", "data": {} });
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }

    this.getAppVersionDetails = async () => {
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_youthhub_app_versions_vw;`);
            if (result.rows.length === 0) {
                return { "statusCode": 400, "message": "App version details does not exist", "data": {} };
            }
            return { "statusCode": 200, "message": "", "data": result.rows };
        }
        catch (err) {
            let errorObj = { "statusCode": 500, "message": err, "data": {} };
            throw errorObj;
        }
    }
}

module.exports = new AppVersionDBModel();