
$(document).ready(function () {

    // Display current date
    let today = new Date();

    $("#currentDate").text(
        "Date: " + today.toLocaleDateString()
    );

    // Welcome message
    console.log("Welcome to My Personal Website!");

    // Navigation active effect
    let currentPage = window.location.pathname.split("/").pop();

    $(".navbar a").each(function () {

        if ($(this).attr("href") === currentPage) {
            $(this).addClass("active");
        }

    });

});

// Print function
function printPage() {
    window.print();
}
