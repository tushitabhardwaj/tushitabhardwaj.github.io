// Automatically display current year

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const currentYear =
            document.getElementById(
                "current-year"
            );

        if (currentYear) {

            currentYear.textContent =
                new Date().getFullYear();

        }

    }
);