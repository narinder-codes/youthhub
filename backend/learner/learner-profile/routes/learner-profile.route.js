const learnerController = require("../controller/learner-profile.controller");
const auth = require("../../../middleware/learnerAuth");

module.exports = app => {
    app.post('/api/learner-profile', auth.decode, learnerController.saveLearnerProfile);
    app.put('/api/update-learner-profile', auth.decode, learnerController.updateLearnerProfile);
    app.get('/api/get-learner-profile', auth.decode, learnerController.getLearnerProfile);
    app.get('/api/get-learner-profile-completion', auth.decode, learnerController.getLearnerProfileCompletion);
    app.post('/api/learner-profile-completion', auth.decode, learnerController.learnerProfileCompletion);
};