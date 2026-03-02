const preferencesController = require("../controller/upskilling-preferences.controller");
const auth = require("../../../middleware/learnerAuth");

module.exports = app => {
    app.post('/api/upskilling-preferences', auth.decode,preferencesController.upskillingPreferences);
    app.put('/api/update-upskilling-preferences', auth.decode,preferencesController.updatePreferences);
    app.get('/api/get-upskilling-preferences',auth.decode,preferencesController.getUpskillingPreferences);

    app.post('/api/coursebookmarkDetails', auth.decode, preferencesController.courseBookmarkDetails);
    app.put('/api/update-coursebookmarkDetails', auth.decode, preferencesController.updateCourseBookmarkDetails);
    app.get('/api/get-learner-bookmark-Courses',auth.decode,preferencesController.getLearnerbookmarkCourses);
    app.get('/api/get-learner-course-registration',auth.decode,preferencesController.getLearnerCourseRegistration);
};