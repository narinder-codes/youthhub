const pathwaysController = require("../controller/pathways.controller");
const auth = require("../../../middleware/pathwaysAdminAuth");
let path = require("path");

const multer = require('multer');
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../uploads/"));
      },
      filename: function (req, file, cb) {
        cb(null, file.originalname);
      },
})
const uploadStrategyFile = multer({ storage: storage, limits: { fileSize: 2000000 } }).single('file');

module.exports = app =>{

    //  to get pathways list
    app.get('/api/pathways-admin/get-admin-PathwaysList', auth.decode, pathwaysController.getPathways);
    
    // to get pathways list by Pathway Id
    app.post('/api/pathways-admin/get-admin-PathwaysListById', auth.decode, pathwaysController.getPathwaysById);
    
    // to get unique pathway id
    app.get('/api/pathways-admin/get-pathwayId',auth.decode, pathwaysController.getPathwayId);

     //create a pathway
     app.post('/api/pathways-admin/create-pathway',auth.decode, pathwaysController.createPathway);

     //update the pathway
     app.put('/api/pathways-admin/update-pathway', auth.decode, pathwaysController.updatePathway);

     app.post('/api/pathways-admin/pathway-admin-attachments', uploadStrategyFile, auth.decode, pathwaysController.uploadAdminAttachments);

     app.delete('/api/pathways-admin/pathway-admin-delete-attachments', auth.decode, pathwaysController.deleteAdminAttachments);

     app.post('/api/pathways-admin/pathway-admin-uploadCSV-attachments',uploadStrategyFile, auth.decode, pathwaysController.uploadmappingFile);

    //  app.post('/api/pathway-admin-uploadCSV', uploadStrategyFile, auth.decode, pathwaysController.uploadCSVFile);

     //clone pathway
     app.post('/api/pathways-admin/clone-pathway',auth.decode, pathwaysController.clonePathway);
     
     //default attachment url
     app.get('/api/pathways-admin/get-pathwayAttachment', pathwaysController.getPathwayAttachment);





};