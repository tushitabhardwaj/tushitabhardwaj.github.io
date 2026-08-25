// ======================================
// MOBILE NAVIGATION
// ======================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const menuButton =
            document.querySelector(
                ".mobile-menu-button"
            );

        const navigation =
            document.querySelector(
                ".nav-links"
            );

        const navigationLinks =
            document.querySelectorAll(
                ".nav-links a"
            );

        if (!menuButton || !navigation) {
            return;
        }


        function closeMenu() {

            navigation.classList.remove(
                "open"
            );

            menuButton.classList.remove(
                "active"
            );

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            document.body.style.overflow =
                "";

        }


        menuButton.addEventListener(
            "click",
            function () {

                const isOpen =
                    navigation.classList.toggle(
                        "open"
                    );

                menuButton.classList.toggle(
                    "active",
                    isOpen
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    isOpen
                );

                document.body.style.overflow =
                    isOpen ? "hidden" : "";

            }
        );


        navigationLinks.forEach(
            function (link) {

                link.addEventListener(
                    "click",
                    closeMenu
                );

            }
        );

    }
);