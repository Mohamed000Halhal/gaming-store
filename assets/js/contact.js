        const form = document.getElementById("contactForm");
        const msg = document.getElementById("formMessage");

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            msg.textContent = "Message being sent...";
            msg.className = "message success show";

            setTimeout(() => {
                msg.textContent = "Sent Successfully";
                form.reset();
            }, 1000);
        });