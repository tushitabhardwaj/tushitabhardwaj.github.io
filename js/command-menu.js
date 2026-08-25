document.addEventListener("DOMContentLoaded", () => {
    const menu = document.getElementById("command-menu");
    const openButton = document.getElementById("command-trigger");
    const closeButton = document.getElementById("command-close");
    const menuLinks = menu.querySelectorAll("a");

    function openMenu() {
        menu.classList.add("open");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        menu.classList.remove("open");
        document.body.style.overflow = "";
    }

    openButton.addEventListener("click", openMenu);
    closeButton.addEventListener("click", closeMenu);

    menuLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });

    menu.addEventListener("click", (event) => {
        if (event.target === menu) {
            closeMenu();
        }
    });

    document.addEventListener("keydown", (event) => {
        if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
            event.preventDefault();
            menu.classList.contains("open") ? closeMenu() : openMenu();
        }

        if (event.key === "Escape") {
            closeMenu();
        }
    });
});