
function login() {

    const btn = document.getElementById("loginBtn");
    const error = document.getElementById("error");

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    error.innerText = "";

    btn.classList.add("loading");
    btn.innerText = "Đang đăng nhập...";
    btn.disabled = true;

    setTimeout(() => {

        /* ====== 1. ADMIN CỨNG ====== */
        const adminAccount = {
            username: "admin",
            password: "123",
            role: "admin"
        };

        if (
            username === adminAccount.username &&
            password === adminAccount.password
        ) {
            localStorage.setItem("chill_user", JSON.stringify(adminAccount));
            window.location.href = "../Internal/admin.html";
            return;
        }

        /* ====== 2. NHÂN VIÊN TỪ LOCALSTORAGE ====== */
        const staffAccounts = JSON.parse(
            localStorage.getItem("chill_staff_accounts")
        ) || [];

        const staff = staffAccounts.find(
            s => s.username === username && s.password === password
        );

        if (!staff) {
            error.innerText = "❌ Sai tài khoản hoặc mật khẩu";
            btn.classList.remove("loading");
            btn.innerText = "Đăng nhập";
            btn.disabled = false;
            return;
        }

        localStorage.setItem("chill_user", JSON.stringify(staff));
        window.location.href = "../Internal/admin.html";

    }, 800);
}
document.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        login();
    }
});
