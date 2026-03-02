const learnerController = require("../controller/learner-certification.controller");
const auth = require("../../../middleware/learnerAuth");

module.exports = app => {
    app.get('/api/learner-certification', auth.decode, learnerController.getCertificate);
    app.post('/api/course-registration', auth.decode, learnerController.courseRegistration);
    app.post('/api/course-feedback', auth.decode, learnerController.courseFeedback);
    app.put('/api/update-course-status', auth.decode, learnerController.updatecourseStatus);
};