// Initialise the rotating introduction text after the page has loaded.
document.addEventListener("DOMContentLoaded", function () {
    const typedElement = document.querySelector("#element");

    if (typedElement && typeof Typed !== "undefined") {
        new Typed("#element", {
            strings: [
                "RF Field Engineer",
                "UAV, UGV and Tactical Communication System Integration",
                "Embedded Systems",
                "Industrial Automation"
            ],
            typeSpeed: 50,
            backSpeed: 25,
            loop: true
        });
    }
});
