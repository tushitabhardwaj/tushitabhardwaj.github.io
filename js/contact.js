// ======================================
// CONTACT FORM
// ======================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        const contactForm =
            document.getElementById(
                "contact-form"
            );

        if (!contactForm) {
            return;
        }

        contactForm.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const name =
                    document.getElementById(
                        "contact-name"
                    ).value.trim();

                const email =
                    document.getElementById(
                        "contact-email"
                    ).value.trim();

                const subject =
                    document.getElementById(
                        "contact-subject"
                    ).value.trim();

                const message =
                    document.getElementById(
                        "contact-message"
                    ).value.trim();


                const emailBody = `
Hello Tushita,

${message}

Sender Name: ${name}
Sender Email: ${email}
                `.trim();


                const mailLink =
                    "mailto:tushitabhardwaj@gmail.com"
                    + "?subject="
                    + encodeURIComponent(subject)
                    + "&body="
                    + encodeURIComponent(emailBody);


                window.location.href =
                    mailLink;

            }
        );

    }
);