var kid = new URLSearchParams(location.search).get('kid') === '2' ? '2' : '1';
var progressSection = document.createElement('div');
document.getElementById('dash').before(progressSection);
StudyDrafts.dashboard(progressSection, kid);
