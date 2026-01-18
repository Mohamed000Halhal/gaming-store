document.getElementById("loginForm").onsubmit = function(e){
    e.preventDefault();

    let user = JSON.parse(localStorage.getItem("user"));
    if(!user){
        msg.innerHTML = "<span class='text-danger'>No account registered</span>";
        return;
    }

    if(email.value === user.email && password.value === user.password){
        localStorage.setItem("loggedIn", "true"); // حفظ حالة تسجيل الدخول
        msg.innerHTML = "<span class='text-success'>Logged in successfully ✔</span>";
        setTimeout(()=> window.location.href="dashboard.html", 1000); // تحويل للصفحة المحمية
    } else {
        msg.innerHTML = "<span class='text-danger'>Invalid credentials ✖</span>";
    }
};