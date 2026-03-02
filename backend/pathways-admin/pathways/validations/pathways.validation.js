const Joi = require('joi');

function validateInputDetails() {
    this.getPathwaysDetailsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }
      this.getPathwaysDetailsByIdValidation = async (body) => {
       
        const JoiSchema = Joi.object().keys({
            user_id: Joi.string().required(),
            pathway_id: Joi.string().required()
        }).options({abortEarly: false});
        
        return JoiSchema.validate(body);

    }
     this.getPathwaysIdValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

       this.createPathwayValidation = async (pathway) => {
        const JoiSchema = Joi.object().keys({
            user_id : Joi.string().required(),
            admin_email_id: Joi.string().required(),
            admin_name : Joi.string().required(),
            pathway_id : Joi.number().optional(),
            pathway_name : Joi.string().required(),
            pathway_logo : Joi.string().optional(),
            upload_file_link : Joi.string().optional(),
            published_date : Joi.string().optional(),
            published_by : Joi.string().optional(),
            unpublished_date : Joi.string().optional(),
            unpublished_by : Joi.string().optional(),
            pathway_description : Joi.string().required(),
            time_to_complete : Joi.number().optional(),
            time_measurements : Joi.string().optional(),
            activity_by_sequence : Joi.boolean().required(),
            cover_image_url : Joi.string().required(),
            pathway_status : Joi.string().required(),
            active : Joi.boolean().required(),
            
        }).options({ abortEarly: false });
        return JoiSchema.validate(pathway)
    }

    this.updatePathwayValidation = async (pathway) => {
        const JoiSchema = Joi.object().keys({
            user_id : Joi.string().required(),
            admin_email_id: Joi.string().required(),
            admin_name : Joi.string().required(),
            pathway_id : Joi.number().optional(),
            pathway_name : Joi.string().required(),
            pathway_logo : Joi.string().optional(),
            upload_file_link : Joi.string().optional(),
            published_date : Joi.string().optional(),
            published_by : Joi.string().optional(),
            unpublished_date : Joi.string().optional(),
            unpublished_by : Joi.string().optional(),
            pathway_description : Joi.string().required(),
            time_to_complete : Joi.number().optional(),
            time_measurements : Joi.string().optional(),
            activity_by_sequence : Joi.boolean().required(),
            cover_image_url : Joi.string().required(),
            pathway_status : Joi.string().required(),
            active : Joi.boolean().required(),
        }).options({ abortEarly: false });
        return JoiSchema.validate(pathway)
    }
    this.clonePathwayValidation = async (pathway) => {
      const JoiSchema = Joi.object()
        .keys({
          user_id: Joi.string().required(),
          admin_name: Joi.string().required(),
          pathway_id: Joi.number().required(),
        })
        .options({ abortEarly: false });
      return JoiSchema.validate(pathway);
    };
    this.csvFileValidation = async (pathway) => {
      const JoiSchema = Joi.object()
        .keys({
          user_id: Joi.string().required(),
          admin_name: Joi.string().required(),
          pathway_id: Joi.number().required(),
        })
        .options({ abortEarly: false });
      return JoiSchema.validate(pathway);
    };

}
    
module.exports = new validateInputDetails();