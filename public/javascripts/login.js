document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("loginForm");
    const msg = document.getElementById("loginMsg");
  
    if (!form) return;
  
    form.addEventListener("submit", async function (e) {
        e.preventDefault();
    
        msg.textContent = "";
        msg.className = "form-msg";
    
        const username = form.username.value.trim();
        const password = form.password.value;
    
        try {
            const res = await fetch("/api/users/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ username, password })
            });
    
            const data = await res.json();
    
            if (data.ok === 1) {
            const token = res.headers.get("Authorization");
            if (token) {
                localStorage.setItem("token", token);
            }
    
            msg.textContent = "Login successful. Redirecting...";
            msg.className = "form-msg success";
    
            window.location.href = "/products";
            } else {
            msg.textContent = "Invalid username or password.";
            msg.className = "form-msg error";
            }
        } catch (err) {
            msg.textContent = "Network error. Please try again.";
            msg.className = "form-msg error";
            console.error(err);
        }
    });
});