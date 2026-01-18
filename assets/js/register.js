document.getElementById("registerForm").onsubmit = function (e) {
            e.preventDefault();

            // التحقق من مطابقة كلمة المرور
            if (password.value !== confirmPassword.value) {
                msg.innerHTML = "<span class='text-danger'>Passwords do not match ✖</span>";
                return;
            }

            let user = {
                name: name.value,
                email: email.value,
                password: password.value
            };

            localStorage.setItem("user", JSON.stringify(user));
            msg.innerHTML = "<span class='text-success'>Account created successfully ✔</span>";
            setTimeout(() => window.location.href = "login.html", 1500);
        };