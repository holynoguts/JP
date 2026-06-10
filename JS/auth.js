function switchTab(tab) {
    const loginForm = document.getElementById('form-login');
    const regForm = document.getElementById('form-reg');
    const loginBtn = document.getElementById('tab-login-btn');
    const regBtn = document.getElementById('tab-reg-btn');

    if (tab === 'login') {
        if (loginForm) loginForm.style.display = 'block';
        if (regForm) regForm.style.display = 'none';
        if (loginBtn) {
            loginBtn.style.borderBottom = '2px solid #007aff';
            loginBtn.style.color = '#333';
        }
        if (regBtn) {
            regBtn.style.borderBottom = 'none';
            regBtn.style.color = '#777';
        }
    } else {
        if (loginForm) loginForm.style.display = 'none';
        if (regForm) regForm.style.display = 'block';
        if (loginBtn) {
            loginBtn.style.borderBottom = 'none';
            loginBtn.style.color = '#777';
        }
        if (regBtn) {
            regBtn.style.borderBottom = '2px solid #007aff';
            regBtn.style.color = '#333';
        }
    }
}

function handleRegister() {
    const name = document.getElementById("reg-name").value.trim();
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value.trim();

    if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert("Invalid email format.");
        return;
    }
    if (password.length < 4) {
        alert("Password must be at least 4 characters long.");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    if (users.some(u => u.email === email)) {
        alert("This email is already registered.");
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem("users", JSON.stringify(users));
    alert("Account created successfully! You can now sign in.");
    switchTab('login');
}

function handleLogin() {
    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value.trim();

    if (!email || !password) {
        alert("Please enter your email and password.");
        return;
    }

    const users = JSON.parse(localStorage.getItem("users")) || [];
    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert("Invalid email or password.");
        return;
    }

    localStorage.setItem("currentUser", JSON.stringify(user));
    alert("Login successful.");
    window.location.href = "auth.html";
}

function renderProfilePage() {
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    const formsWindow = document.getElementById("auth-forms-window");
    const profileView = document.getElementById("profile-view");

    if (!currentUser) {
        if (formsWindow) formsWindow.style.display = "block";
        if (profileView) profileView.style.display = "none";
        return;
    }

    if (formsWindow) formsWindow.style.display = "none";
    if (profileView) profileView.style.display = "block";

    document.getElementById("profile-welcome-title").textContent = currentUser.name;
    document.getElementById("profile-email-text").textContent = `Email: ${currentUser.email}`;

    const actionsContainer = document.getElementById("profile-actions");
    if (actionsContainer) {
        actionsContainer.innerHTML = `
            <button onclick="logoutUser()" style="background:#ff5f56; border:none; color:white; padding:8px 18px; border-radius:6px; cursor:pointer; font-size:13px; font-weight:600; transition: background 0.15s ease;">Logout</button>
        `;
    }

    const globalOrders = JSON.parse(localStorage.getItem("ordersRegistry")) || [];
    const userOrders = globalOrders.filter(order => order.userEmail === currentUser.email);
    const historyContainer = document.getElementById("orders-history-container");

    if (!historyContainer) return;

    if (userOrders.length === 0) {
        historyContainer.innerHTML = `<p style="color:#888; font-size:13px; padding:20px 0; border-top:1px dashed #ddd;">You haven't placed any orders yet.</p>`;
        return;
    }

    let historyHTML = `
        <div class="finder-list-header" style="grid-template-columns: 2fr 1fr 2fr 1.5fr; background:#f5f5f7; border-radius:6px 6px 0 0; display: grid;">
            <span>Date</span>
            <span>Items</span>
            <span>Address</span>
            <span style="text-align:right">Total</span>
        </div>
    `;

    userOrders.reverse().forEach(order => {
        historyHTML += `
            <div class="mac-cart-item" style="grid-template-columns: 2fr 1fr 2fr 1.5fr; padding:12px 24px; border-bottom:1px solid #f5f5f7; display: grid; align-items: center;">
                <span style="font-size:13px; color:#333; font-weight:500;">${order.date}</span>
                <span style="font-size:13px; color:#515154;">${order.itemsCount} pcs</span>
                <span style="font-size:13px; color:#515154; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;" title="${order.address}">${order.address}</span>
                <span style="font-size:13px; font-family:monospace; font-weight:600; text-align:right; color:#1d1d1f;">₸${order.total.toLocaleString()}.00</span>
            </div>
        `;
    });

    historyContainer.innerHTML = historyHTML;
}

document.addEventListener("DOMContentLoaded", renderProfilePage);