function toggleNav() {
    var elements = document.getElementsByClassName('toggle-nav');
    for (var i = 0; i < elements.length; i++) {
        elements[i].classList.toggle('show');
    }
}
