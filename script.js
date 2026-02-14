var music = document.getElementById("bgMusic");

function goToPage(pageNumber) {

    var pages = document.getElementsByClassName("page");

    for (var i = 0; i < pages.length; i++) {
        pages[i].classList.remove("active");
    }

    document.getElementById("page" + pageNumber).classList.add("active");

    // Play music when reaching page 3
    if (pageNumber == 3) {
        music.play();
    }
}
