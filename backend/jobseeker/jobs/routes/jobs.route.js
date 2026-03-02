const userController = require("../controller/jobs.controller");
const auth = require("../../../middleware/auth");

module.exports = app => {
    //bookmark APIs
    app.post('/api/bookmarkDetails', auth.decode, userController.bookmarkDetails);
    app.get('/api/get-bookmarkDetails', auth.decode, userController.getBookmarkDetails);
    app.put('/api/update-bookmarkDetails', auth.decode, userController.updateBookmarkDetails);

    //applied jobs APIs
    app.post('/api/appliedJobsDetails', auth.decode, userController.appliedJobsDetails);
    app.get('/api/get-appliedJobsDetails', auth.decode, userController.getAppliedJobsDetails);
    app.put('/api/update-appliedJobsDetails', auth.decode, userController.updateAppliedJobsDetails);

    //report jobs APIs
    app.post('/api/reportJobs', auth.decode, userController.reportJobs);
    app.get('/api/get-reportJobs', auth.decode, userController.getReportJobs);

    //user selected filters APIs
    app.post('/api/selectedFilters', auth.decode, userController.selectedFilters);
    app.get('/api/get-selectedFilters', auth.decode, userController.getSelectedFilters);
    app.put('/api/update-selectedFilters', auth.decode, userController.updateSelectedFilters);

    //get jobs by jobid APIs
    app.post('/api/get-jobs-by-jobId', userController.getJobsByJobId);

    //delete posted job
    app.delete('/api/delete-job', auth.decode, userController.deletePostedJob);

};