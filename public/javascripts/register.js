document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("registerForm");
    const msg = document.getElementById("registerMsg");
  
    if (!form) return;
  
    form.addEventListener("submit", async function (e) {
        e.preventDefault();
    
        msg.textContent = "";
        msg.className = "form-msg";
    
        const username = form.username.value.trim();
        const password = form.password.value;
        const age = form.age.value ? Number(form.age.value) : undefined;
    
        try {
            const res = await fetch("/api/users/user", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password, age })
            });
    
            const data = await res.json();
    
            if (data.ok === 1) {
            msg.textContent = "Registration successful. Redirecting to login...";
            msg.className = "form-msg success";
            window.location.href = "/login";
            } else {
            msg.textContent = data.message || "Registration failed. Please try again.";
            msg.className = "form-msg error";
            }
        } catch (err) {
            msg.textContent = "Network error. Please try again.";
            msg.className = "form-msg error";
            console.error(err);
        }
    });
});