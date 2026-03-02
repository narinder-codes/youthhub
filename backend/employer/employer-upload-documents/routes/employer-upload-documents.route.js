//multer
const multer = require('multer');

const empUploadDocsController = require('../controller/employer-upload-documents.controller');
const auth = require('../../../middleware/auth');
let path = require("path");
 
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, path.join(__dirname, "../uploads/"));
      },
      filename: function (req, file, cb) {
        cb(null, file.originalname);
      },
})
const uploadStrategyImage = multer({ storage: storage, limits: { fileSize: 2000000 } }).single('image');

module.exports = app => {

     
    app.post('/api/empUploadDocs', uploadStrategyImage, auth.decode, empUploadDocsController.employerUploadDocsImage);
    app.get('/api/get-empUploadDocs', auth.decode, empUploadDocsController.getEmpUploadDocsImage);
    app.delete('/api/delete-empUploadDocs', auth.decode, empUploadDocsController.deleteEmpUploadDocsImage);
    app.put('/api/update-empUploadDocs', uploadStrategyImage, auth.decode, empUploadDocsController.updateEmpUploadDocsImage);

     
    app.get('/api/get-company-verification-status', auth.decode, empUploadDocsController.getVerificationStatus);
    
};