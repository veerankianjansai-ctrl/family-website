function showPage(pageId) {
    document.querySelectorAll('.page').forEach(function(p) {
        p.style.display = 'none';
    });
    document.getElementById(pageId).style.display = 'block';

    document.querySelectorAll('.navbar .nav-link').forEach(function(link) {
        link.classList.toggle('active', link.dataset.page === pageId);
    });

    document.getElementById('backBar').style.display =
        (pageId === 'home') ? 'none' : 'block';

    if (window.jQuery) {
        $('#menu').collapse('hide');
    }

    window.scrollTo(0, 0);
}

showPage('home');
