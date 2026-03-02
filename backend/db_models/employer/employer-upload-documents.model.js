const dbConnection = require('../db');

function cvBuildingDbController() {

    this.blobURLforEmployerDocsUpload = async (user_id, emp_account_login_id, fileName, image) => {
        try {
            

            let existDocs = await dbConnection.getClient().query(`select * from public.get_employer_upload_documents_vw where employer_account_login_id = $1`, [`${emp_account_login_id}`]);
             

            let emp_pan = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_pan_card_image;
             

            let emp_telephone = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_telephone_bill;
            

            let emp_logo = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_company_logo;
             

            let emp_upload_docs = image;

            let employer_pan_card_image = ((emp_pan === null) && (emp_upload_docs.includes('pan')) ? emp_upload_docs : emp_pan);
             

            let employer_telephone_bill = ((emp_telephone === null) && (emp_upload_docs.includes('telephone')) ? emp_upload_docs : emp_telephone);
             

            let employer_company_logo = ((emp_logo === null) && (emp_upload_docs.includes('logo')) ? emp_upload_docs : emp_logo);
             

            await dbConnection.getClient().query(`call public.create_update_employer_upload_documents($1, $2, $3, $4, $5, $6)`, [`INSERT`, `${user_id}`, `${emp_account_login_id}`, employer_pan_card_image, employer_telephone_bill, employer_company_logo]);
            
            let finalUrl = ((fileName === 'pan') ? employer_pan_card_image : ((fileName === 'telephone') ? employer_telephone_bill : ((fileName === 'logo') ? employer_company_logo : null)));
            
            return ({ "statusCode": 200, "message": `${fileName} image URL uploaded successfully`, "data": { "URL": finalUrl } });
        }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    
    this.blobURLforEmpDocsUpload = async (user_id, image, status) => {
        try {
            let emp_pan;
            let emp_telephone;
            let emp_logo;
            let existDocs = await dbConnection.getClient().query(`select * from public.get_employer_upload_documents_vw where employer_account_login_id = $1`, [user_id]);
             

            if (status == "pan") {
                emp_pan = image;
                emp_telephone = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_telephone_bill;
                emp_logo = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_company_logo;
            }
            else if(status == "telephone"){
                emp_pan = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_pan_card_image;;
                emp_telephone = image;
                emp_logo = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_company_logo;
            }
            else if(status == "logo"){
                emp_pan = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_pan_card_image;;
                emp_telephone = (existDocs.rows.length === 0) ? null : existDocs.rows[0].employer_telephone_bill;
                emp_logo = image;
            }
            
            await dbConnection.getClient().query(`call public.create_update_employer_upload_documents($1, $2, $3, $4, $5, $6)`, [`INSERT`, user_id, user_id, emp_pan, emp_telephone, emp_logo]);
            if (status == "pan") {
                return ({ "statusCode": 200, "message": `${status} image URL uploaded successfully`, "data": { "URL": emp_pan } });
            } else if (status == "telephone") {
                return ({ "statusCode": 200, "message": `${status} image URL uploaded successfully`, "data": { "URL": emp_telephone } });
            } else if (status == "logo") {
                return ({ "statusCode": 200, "message": `${status} image URL uploaded successfully`, "data": { "URL": emp_logo } });
            }
    }
        catch (err) {
            console.log("err from db====>", err);
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }
    this.getBlobURLforEmployerDocsUpload = async (emp_account_login_id) => {
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_upload_documents_vw where employer_account_login_id = $1`, [`${emp_account_login_id}`]);
            if (result.rows.length === 0) {
                return ({ "statusCode": 200, "message": "User details does not exist", "data": {} });
            }
            return ({ "statusCode": 200, "message": "", "data": result.rows });
          
        }
        catch (err) {
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

    this.deleteBlobURLforEmployerDocsUpload = async (user_id, employer_account_login_id, file_name) => {
        try {
            let employer_pan_card_image;
            let employer_telephone_bill;
            let employer_company_logo;
            const result = await dbConnection.getClient().query(`SELECT * FROM public.get_employer_upload_documents_vw WHERE employer_account_login_id = $1;`, [`${user_id}`]);
            
            switch (file_name) {
                case 'pan': {
                    employer_pan_card_image = null;
                    employer_telephone_bill = (result.rows.length == 1) ? result.rows[0].employer_telephone_bill : null;
                    employer_company_logo = (result.rows.length == 1) ? result.rows[0].employer_company_logo : null;
                    
                    break;
                }
                case 'telephone': {
                    employer_pan_card_image = (result.rows.length == 1) ? result.rows[0].employer_pan_card_image : null;
                    employer_telephone_bill = null;
                    employer_company_logo = (result.rows.length == 1) ? result.rows[0].employer_company_logo : null;
                    
                    break;
                }
                case 'logo': {
                    employer_pan_card_image = (result.rows.length == 1) ? result.rows[0].employer_pan_card_image : null;
                    employer_telephone_bill = (result.rows.length == 1) ? result.rows[0].employer_telephone_bill : null;
                    employer_company_logo = null;
                   
                    break;
                }
            }

            await dbConnection.getClient().query(`call public.create_update_employer_upload_documents($1, $2, $3, $4, $5, $6)`, [`UPDATE`, `${user_id}`, `${employer_account_login_id}`, employer_pan_card_image, employer_telephone_bill, employer_company_logo]);
                    
            return ({ "statusCode": 200, "message": "URL deleted" });
        }
        catch (err) {
                console.log("err from db====>", err);
                let errObj = { "statusCode": 500, "message": err };
                throw errObj;
            }
        }

    this.getVerificationStatusDetails = async (emp_account_login_id) => {
        try {
            const result = await dbConnection.getClient().query(`select * from public.get_employer_current_verification_vw where employer_account_login_id = $1`, [`${emp_account_login_id}`]);
            if (result.rows.length === 0) {
                return ({ "statusCode": 200, "message": "Employer details does not exist", "data": {} });
            }
            return ({ "statusCode": 200, "message": "", "data": result.rows });
            
        }
        catch (err) {
            let errObj = { "statusCode": 500, "message": err };
            throw errObj;
        }
    }

}

    module.exports = new cvBuildingDbController();