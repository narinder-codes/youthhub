const Joi = require('joi');

function validateInputDetails() {

    //userId validation
    this.checkUserIdValidation = async (user) => {
       
        const user_id = Joi.string().required();
        return user_id.validate(user);
    }

}


module.exports = new validateInputDetails();