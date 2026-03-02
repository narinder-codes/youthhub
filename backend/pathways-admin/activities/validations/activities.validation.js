const Joi = require('joi');

function validateInputDetails() {
    this.getActivitiesDetailsValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }
      this.getActivitiesDetailsByIdValidation = async (body) => {
       
        const JoiSchema = Joi.object().keys({
          user_id: Joi.string().required(),
          pathway_id: Joi.string().required(),
          activity_id: Joi.string().required()
         }).options({abortEarly: false});
      
      return JoiSchema.validate(body);
    }
     this.getActivityIdValidation = async (user) => {

        const user_id = Joi.string().required();
        return user_id.validate(user);

    }

    this.updateActivityValidation = async (user) => {
        const JoiSchema = Joi.object().keys({ 
          user_id: Joi.string().required(),
          activity: Joi.array().items({
            activity_id: Joi.string().optional(),
            activity_name: Joi.string().required(),
            activity_code_from_source:Joi.string().required(),
            activity_offered_by_partner: Joi.string().optional(),
            activity_category: Joi.string().required(),
            activity_artefact_url: Joi.string().optional(),
            activity_desciption: Joi.string().required(),
            time_to_complete: Joi.number().optional(),
            time_measurements: Joi.string().optional(),
            activity_link: Joi.string().optional(),
            activity_cost: Joi.number().optional(),
            activity_partner_logo: Joi.string().optional(),
            activity_cover_image: Joi.string().optional(),
            admin_name: Joi.string().required(),
            active: Joi.boolean().optional(),
          }),            
      }).options({ abortEarly: false });

      return JoiSchema.validate(user)
  }
    
    this.createActivityValidation = async (user) => {

      const JoiSchema = Joi.object().keys({
          user_id: Joi.string().required(),
          activity: Joi.array().items({
            activity_id: Joi.string().optional(),
            activity_name: Joi.string().required(),
            activity_code_from_source:Joi.string().required(),
            activity_offered_by_partner: Joi.string().optional(),
            activity_category: Joi.string().required(),
            activity_artefact_url: Joi.string().optional(),
            activity_desciption: Joi.string().required(),
            time_to_complete: Joi.number().optional(),
            time_measurements: Joi.string().optional(),
            activity_link: Joi.string().optional(),
            activity_cost: Joi.number().optional(),
            activity_partner_logo: Joi.string().optional(),
            activity_cover_image: Joi.string().optional(),
            admin_name: Joi.string().required(),
            active: Joi.boolean().optional(),
          }),            
      }).options({ abortEarly: false });

      return JoiSchema.validate(user)
  }

  this.CSVMappingActivityValidation = async (user) => {

    const JoiSchema = Joi.object().keys({
          user_id: Joi.string().required(),
          activity: Joi.array().items({
          pathway_id: Joi.string().required(),
          activity_id: Joi.string().required(),
          upload_file_link:Joi.string().required(),
          admin: Joi.string().required(),
          active: Joi.boolean().required(),
        }),            
    }).options({ abortEarly: false });

    return JoiSchema.validate(user)
}

this.updateCSVMappingActivityValidation = async (user) => {

  const JoiSchema = Joi.object().keys({
        user_id: Joi.string().required(),
        activity: Joi.array().items({
        pathway_id: Joi.string().required(),
        activity_id: Joi.string().required(),
        upload_file_link:Joi.string().required(),
        admin: Joi.string().required(),
        active: Joi.boolean().required(),
      }),            
  }).options({ abortEarly: false });

  return JoiSchema.validate(user)
}
}
    
module.exports = new validateInputDetails();