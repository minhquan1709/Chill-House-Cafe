const currentUser =
    JSON.parse(localStorage.getItem("chill_user"));

if (!currentUser) {
    alert("Bạn chưa đăng nhập!");
    window.location.href = "../security/Login.html";
}
function applyPermission() {

    document.querySelectorAll(".sidebar li").forEach(li => {
        const page = li.dataset.page;

        if (
            currentUser.role === "staff" &&
            (page === "inventory" || page === "reports")
        ) {
            li.style.display = "none";
        }
    });
}

applyPermission();
function logout() {
    localStorage.removeItem("chill_user");
    window.location.href = "../security/Login.html";
}

function createStaff() {
    const username = prompt("Tên đăng nhập:");
    const password = prompt("Mật khẩu:");

    if (!username || !password) return;

    const users = JSON.parse(localStorage.getItem("chill_users")) || [];

    if (users.some(u => u.username === username)) {
        alert("Tài khoản đã tồn tại");
        return;
    }

    users.push({
        username,
        password,
        role: "staff"
    });

    localStorage.setItem("chill_users", JSON.stringify(users));

    alert("Đã tạo tài khoản nhân viên!");
}








let paymentMethod = "";
const menuItems = document.querySelectorAll('.sidebar li');
const title = document.getElementById('page-title');
const content = document.getElementById('page-content');

/* ===== MENU DATA ===== */
const MENU = [
    {
        id: 1,
        name: "Cà phê đen",
        price: 25000,
        img: "https://i.pinimg.com/736x/ed/ac/20/edac20a52abfab5add086cbd2a9defb9.jpg",
        recipe: {
            coffee: 20,   // gram
            water: 150    // ml
        }
    },
    {
        id: 2,
        name: "Cà phê sữa",
        price: 30000,
        img: "https://i.pinimg.com/736x/ed/ac/20/edac20a52abfab5add086cbd2a9defb9.jpg",
        recipe: {
            coffee: 20,
            milk: 30
        }
    },
    {
        id: 3,
        name: "Bạc xỉu",
        price: 32000,
        img: "https://i.pinimg.com/736x/ed/ac/20/edac20a52abfab5add086cbd2a9defb9.jpg",
        recipe: {
            coffee: 15,
            milk: 50
        }
    },
    {
        id: 4,
        name: "Bạc xỉu",
        price: 32000,
        img: "https://i.pinimg.com/736x/ed/ac/20/edac20a52abfab5add086cbd2a9defb9.jpg",
        recipe: {
            coffee: 15,
            milk: 50
        }
    },
    {
        id: 5,
        name: "Bạc xỉu",
        price: 32000,
        img: "https://i.pinimg.com/736x/ed/ac/20/edac20a52abfab5add086cbd2a9defb9.jpg",
        recipe: {
            coffee: 15,
            milk: 50
        }
    }
    
];


let orderItems = [];

/* ===== SIDEBAR ===== */
menuItems.forEach(item => {
    item.addEventListener('click', () => {
        menuItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');

        title.innerText = item.innerText;
        loadPage(item.dataset.page);
    });
});
function loadPage(page) {

    if (
        currentUser.role === "staff" &&
        (page === "inventory" || page === "reports")
    ) {
        alert("⛔ Bạn không có quyền truy cập!");
        return;
    }
    if (page === "dashboard") renderDashboard();
    else if (page === "orders") renderOrderPage();
    else if (page === "pending") renderPendingOrders();
    else if (page === "inventory") renderInventoryPage();
    else if (page === "reports") renderReportPage();
    else if (page === "staff") renderStaffPage(); // ✅ THÊM DÒNG NÀY
    else content.innerHTML = `<p>${title.innerText}</p>`;
}

/* ===== ORDER PAGE ===== */
function renderOrderPage() {
    content.innerHTML = `
        <div class="order-pos">

            <div class="menu-panel">
                <input type="text" id="searchMenu" placeholder="🔍 Tìm món...">
                <div class="menu-grid" id="menuGrid"></div>
            </div>

            <div class="order-panel">
                <table>
                    <thead>
                        <tr>
                            <th>Món</th>
                            <th>SL</th>
                            <th>Ghi chú</th>
                            <th>Giá</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody id="orderList"></tbody>
                </table>

                <h3 class="total">
                    Tổng tiền: <span id="totalPrice">0</span> VNĐ
                    <br>
                    <button type="button" onclick="openPayment()">
                        💳 Thanh toán
                    </button>
                </h3>
            </div>

        </div>
    `;

    document.getElementById("searchMenu")
        .addEventListener("input", renderMenu);

    renderMenu();
    renderOrderList();
}

/* ===== MENU ===== */
function renderMenu() {
    const grid = document.getElementById("menuGrid");
    const keyword = document.getElementById("searchMenu").value.toLowerCase();

    grid.innerHTML = "";

    MENU.filter(item => item.name.toLowerCase().includes(keyword))
        .forEach(item => {
            grid.innerHTML += `
                <div class="menu-item" onclick="addToOrder(${item.id})">
                    <img src="${item.img}">
                    <h4>${item.name}</h4>
                    <p>${item.price.toLocaleString()} VNĐ</p>
                </div>
            `;
        });
}

/* ===== ORDER ===== */
function addToOrder(id) {
    const item = MENU.find(i => i.id === id);
    const exist = orderItems.find(i => i.id === id);

    if (exist) exist.qty++;
    else {
        orderItems.push({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: 1,
            note: ""
        });
    }

    renderOrderList();
}

function renderOrderList() {
    const list = document.getElementById("orderList");
    const totalEl = document.getElementById("totalPrice");

    if (!list) return;

    list.innerHTML = "";
    let total = 0;

    orderItems.forEach((item, index) => {
        const sum = item.qty * item.price;
        total += sum;

        list.innerHTML += `
            <tr>
                <td>${item.name}</td>
                <td>
                    <input type="number" min="1" value="${item.qty}"
                        onchange="updateQty(${index}, this.value)">
                </td>
                <td>
                    <textarea rows="1"
                        onchange="updateNote(${index}, this.value)"
                    >${item.note}</textarea>
                </td>
                <td>${sum.toLocaleString()}</td>
                <td>
                    <button onclick="removeItem(${index})">❌</button>
                </td>
            </tr>
        `;
    });

    totalEl.innerText = total.toLocaleString();
}

function updateQty(i, val) {
    orderItems[i].qty = parseInt(val) || 1;
    renderOrderList();
}

function updateNote(i, val) {
    orderItems[i].note = val;
}

function removeItem(i) {
    orderItems.splice(i, 1);
    renderOrderList();
}

/* ===== MODAL FIX CỐT LÕI ===== */
function closeModal() {
    document.querySelectorAll(".modal").forEach(m => m.remove());
}

/* ===== PAYMENT ===== */
function openPayment() {
    closeModal(); // ⭐ CỰC KỲ QUAN TRỌNG

    if (orderItems.length === 0) {
        alert("Chưa có món nào!");
        return;
    }

    const modal = document.createElement("div");
    modal.className = "modal";
    modal.onclick = closeModal;

    modal.innerHTML = `
        <div class="modal-box" onclick="event.stopPropagation()">
            <h3>Chọn hình thức thanh toán</h3>

            <button type="button" onclick="pay('Tiền mặt')">💵 Tiền mặt</button>
            <button type="button" onclick="pay('Chuyển khoản')">📱 Chuyển khoản</button>
            <button type="button" onclick="pay('Thẻ')">💳 Thẻ</button>
        </div>
    `;

    document.body.appendChild(modal);
}

function pay(method) {
    paymentMethod = method; // lưu hình thức thanh toán
    closeModal();

    let total = orderItems.reduce(
        (sum, i) => sum + i.qty * i.price, 0
    );

    const modal = document.createElement("div");
    modal.className = "modal";
    modal.onclick = closeModal;

    modal.innerHTML = `
        <div class="modal-box invoice" onclick="event.stopPropagation()">
            
            <h2 class="shop-name">☕ CHILL HOUSE</h2>
            <p class="shop-address">123 Đường ABC, Quận 1</p>

            <hr>

            <table class="invoice-table">
                <thead>
                    <tr>
                        <th>Tên món</th>
                        <th>SL</th>
                        <th>Giá</th>
                    </tr>
                </thead>
                <tbody>
                    ${orderItems.map(i => `
                        <tr>
                            <td>${i.name}</td>
                            <td>${i.qty}</td>
                            <td>${(i.price * i.qty).toLocaleString()}</td>
                        </tr>
                    `).join("")}
                </tbody>
            </table>

            <hr>

            <p class="invoice-total">
                TỔNG TIỀN: <span>${total.toLocaleString()} VNĐ</span>
            </p>

            <p class="invoice-method">
                Thanh toán: <b>${method}</b>
            </p>

            <button onclick="finishOrder()">✅ Hoàn tất</button>

        </div>
    `;

    document.body.appendChild(modal);
}
function finishOrder() {

    deductInventory(); // ⭐ TRỪ KHO

    const invoices =
        JSON.parse(localStorage.getItem("chill_invoices")) || [];

    const now = new Date();

    invoices.push({
        timestamp: now.getTime(),
        day: now.getDate(),
        month: now.getMonth() + 1,
        year: now.getFullYear(),
        total: orderItems.reduce(
            (sum, i) => sum + i.qty * i.price, 0
        )
    });


    localStorage.setItem(
        "chill_invoices",
        JSON.stringify(invoices)
    );

    document.querySelectorAll(".modal").forEach(m => m.remove());

    orderItems = [];
    renderOrderList();

    alert("✅ Thanh toán thành công!");
}


function renderReportPage() {

    content.innerHTML = `
        <div class="report-box">

            <div class="report-filter">
                <select id="reportMonth"></select>
                <select id="reportYear"></select>
                <button onclick="generateReport()">📊 Thống kê</button>
            </div>

            <h3 id="reportTotal">Tổng doanh thu: 0 VNĐ</h3>

            <table class="report-table">
                <thead>
                    <tr>
                        <th>Ngày</th>
                        <th>Số hóa đơn</th>
                        <th>Doanh thu</th>
                    </tr>
                </thead>
                <tbody id="reportBody"></tbody>
            </table>

        </div>
    `;

    initReportFilter();
}
function initReportFilter() {
    const monthSelect = document.getElementById("reportMonth");
    const yearSelect = document.getElementById("reportYear");

    // Tháng
    for (let m = 1; m <= 12; m++) {
        monthSelect.innerHTML += `<option value="${m}">Tháng ${m}</option>`;
    }

    // Năm (từ 2024 → hiện tại)
    const currentYear = new Date().getFullYear();
    for (let y = 2024; y <= currentYear; y++) {
        yearSelect.innerHTML += `<option value="${y}">${y}</option>`;
    }

    // Mặc định tháng hiện tại
    monthSelect.value = new Date().getMonth() + 1;
    yearSelect.value = currentYear;

    generateReport();
}
function generateReport() {

    const month = parseInt(document.getElementById("reportMonth").value);
    const year = parseInt(document.getElementById("reportYear").value);

    const body = document.getElementById("reportBody");
    const totalEl = document.getElementById("reportTotal");

    body.innerHTML = "";
    totalEl.innerText = "Tổng doanh thu: 0 VNĐ";

    const invoices =
        JSON.parse(localStorage.getItem("chill_invoices")) || [];

    const daily = {};
    let grandTotal = 0;

    invoices.forEach(inv => {

        if (inv.month === month && inv.year === year) {

            if (!daily[inv.day]) {
                daily[inv.day] = {
                    count: 0,
                    total: 0
                };
            }

            daily[inv.day].count++;
            daily[inv.day].total += inv.total;
            grandTotal += inv.total;
        }
    });

    const days = Object.keys(daily).sort((a, b) => a - b);

    if (days.length === 0) {
        body.innerHTML = `
            <tr>
                <td colspan="3" style="text-align:center">
                    ❌ Chưa có hóa đơn nào!
                </td>
            </tr>
        `;
        return;
    }

    days.forEach(day => {
        body.innerHTML += `
            <tr>
                <td>${day}/${month}/${year}</td>
                <td>${daily[day].count}</td>
                <td>${daily[day].total.toLocaleString()} VNĐ</td>
            </tr>
        `;
    });

    totalEl.innerText =
        "Tổng doanh thu: " + grandTotal.toLocaleString() + " VNĐ";
}





function renderInventoryPage() {

    const inventory =
        JSON.parse(localStorage.getItem("chill_inventory")) || {};

    content.innerHTML = `
        <div class="inventory-box">
            <h3>📦 Quản lý kho nguyên liệu</h3>

            <table class="inventory-table">
                <thead>
                    <tr>
                        <th>Nguyên liệu</th>
                        <th>Tồn kho</th>
                        <th>Đơn vị</th>
                        <th>Cảnh báo</th>
                        <th>Trạng thái</th>
                        <th>Điều chỉnh</th>
                    </tr>
                </thead>
                <tbody>
                    ${
                        Object.keys(inventory).length === 0
                        ? `
                            <tr>
                                <td colspan="6" style="text-align:center">
                                    ❌ Chưa có dữ liệu kho
                                </td>
                            </tr>
                          `
                        : Object.keys(inventory).map(key => {
                            const i = inventory[key];
                            return `
                                <tr>
                                    <td>${i.name}</td>
                                    <td>${i.stock}</td>
                                    <td>${i.unit}</td>
                                    <td>${i.alert}</td>
                                    <td>
                                        ${
                                            i.stock <= i.alert
                                            ? `<span class="status-low">⚠️ Sắp hết</span>`
                                            : `<span class="status-ok">✅ Bình thường</span>`
                                        }
                                    </td>
                                    <td>
                                        <button onclick="adjustStock('${key}')">
                                            ✏️ Nhập kho
                                        </button>
                                    </td>
                                </tr>
                            `;
                        }).join("")
                    }
                </tbody>
            </table>
        </div>
    `;
}




function adjustStock(key) {

    const inventory =
        JSON.parse(localStorage.getItem("chill_inventory"));

    const item = inventory[key];

    const value = prompt(
        `Nhập tồn kho mới cho ${item.name} (${item.unit}):`,
        item.stock
    );

    if (value === null) return;

    item.stock = parseInt(value) || item.stock;

    localStorage.setItem(
        "chill_inventory",
        JSON.stringify(inventory)
    );

    renderInventoryPage();
}

function deductInventory() {
    let inventory =
        JSON.parse(localStorage.getItem("chill_inventory")) || {};

    console.log("TRƯỚC KHI TRỪ:", JSON.stringify(inventory));

    orderItems.forEach(order => {
        const menuItem = MENU.find(m => m.id === order.id);
        if (!menuItem || !menuItem.recipe) return;

        Object.keys(menuItem.recipe).forEach(key => {
            if (!inventory[key]) return;

            inventory[key].stock -=
                menuItem.recipe[key] * order.qty;

            if (inventory[key].stock < 0)
                inventory[key].stock = 0;
        });
    });

    console.log("SAU KHI TRỪ:", JSON.stringify(inventory));

    localStorage.setItem(
        "chill_inventory",
        JSON.stringify(inventory)
    );
}


(function initInventory() {

    let inventory =
        JSON.parse(localStorage.getItem("chill_inventory"));

    // ❗ Nếu chưa có hoặc đang là mảng []
    if (!inventory || Array.isArray(inventory)) {

        inventory = {
            coffee: {
                id: "coffee",
                name: "Cà phê bột",
                stock: 5000,
                unit: "g",
                alert: 500
            },
            milk: {
                id: "milk",
                name: "Sữa đặc",
                stock: 3000,
                unit: "ml",
                alert: 300
            },
            water: {
                id: "water",
                name: "Nước",
                stock: 20000,
                unit: "ml",
                alert: 2000
            }
        };

        localStorage.setItem(
            "chill_inventory",
            JSON.stringify(inventory)
        );

        console.log("✅ Kho đã được khởi tạo lại đúng cấu trúc");
    }

})();
const STAFFS = [
    { id: 1, name: "Nguyễn Văn A", role: "Thu ngân" },
    { id: 2, name: "Trần Thị B", role: "Pha chế" },
    { id: 3, name: "Lê Văn C", role: "Quản lý" },
    { id: 4, name: "Phạm Thị D", role: "Nhân viên" },
    { id: 5, name: "Hoàng Văn E", role: "Nhân viên" },
    { id: 6, name: "Lê Văn C", role: "Nhân viên" }
];

function renderStaffPage() {

    const logs =
        JSON.parse(localStorage.getItem("chill_attendance")) || [];

    content.innerHTML = `
        <div class="staff-box">
            <h3>👥 Quản lý nhân sự</h3>
            ${currentUser.role === "admin"
                ? `<button onclick="createStaff()">➕ Tạo tài khoản nhân viên</button>`
                : ""
            }


            <table class="inventory-table">
                <thead>
                    <tr>
                        <th>Nhân viên</th>
                        <th>Chức vụ</th>
                        <th>Trạng thái</th>
                        <th>Hành động</th>
                        <th>Chi tiết</th>
                    </tr>
                </thead>
                <tbody>
                    ${STAFFS.map(s => {
                        const active = logs.find(
                            l => l.staffId === s.id && !l.checkOut
                        );

                        return `
                            <tr>
                                <td>${s.name}</td>
                                <td>${s.role}</td>
                                <td>
                                    ${active
                                        ? "🟢 Đang làm"
                                        : "🔴 Nghỉ làm"}
                                </td>
                                <td>
                                    ${active
                                        ? `<button onclick="checkout(${s.id})">⏹ Kết ca</button>`
                                        : `<button onclick="scanFace(${s.id})">📷 Quét khuôn mặt</button>`
                                    }
                                </td>
                                <td>
                                    <button onclick="viewStaffDetail(${s.id})">
                                        🔍 Xem
                                    </button>
                                </td>
                            </tr>
                        `;
                    }).join("")}
                </tbody>
            </table>
        </div>
    `;
}


function checkout(staffId) {

    const logs =
        JSON.parse(localStorage.getItem("chill_attendance")) || [];

    const log = logs.find(
        l => l.staffId === staffId && !l.checkOut
    );

    if (!log) return;

    log.checkOut = Date.now();
    log.totalSeconds = Math.floor(
        (log.checkOut - log.checkIn) / 1000
    );

    localStorage.setItem(
        "chill_attendance",
        JSON.stringify(logs)
    );

    renderStaffPage();
}
function viewStaffDetail(staffId) {

    const staff = STAFFS.find(s => s.id === staffId);
    const logs =
        JSON.parse(localStorage.getItem("chill_attendance")) || [];

    const history = logs.filter(l => l.staffId === staffId);

    content.innerHTML = `
        <h3>📋 Lịch sử ca – ${staff.name}</h3>

        <table class="staff-table">
            <thead>
                <tr>
                    <th>Vào ca</th>
                    <th>Tan ca</th>
                    <th>Thời gian</th>
                </tr>
            </thead>
            <tbody>
                ${history.map(l => `
                    <tr>
                        <td>${formatTime(l.checkIn)}</td>
                        <td>
                            ${l.checkOut
                                ? formatTime(l.checkOut)
                                : "⏳ Đang làm"}
                        </td>
                        <td>
                            ${l.totalSeconds
                                ? formatDuration(l.totalSeconds)
                                : "-"}
                        </td>
                    </tr>
                `).join("")}
            </tbody>
        </table>

        <button onclick="renderStaffPage()">⬅ Quay lại</button>
    `;
}
function formatTime(ts) {
    const d = new Date(ts);
    return d.toLocaleTimeString("vi-VN");
}

function formatDuration(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    return `${h}h ${m}m ${s}s`;
}
let currentStaffScan = null;
let currentStream = null;

function scanFace(staffId) {
    currentStaffScan = staffId;

    const modal = document.createElement("div");
    modal.className = "modal";
    modal.onclick = closeCamera;

    modal.innerHTML = `
        <div class="modal-box camera-box" onclick="event.stopPropagation()">
            <h3>📷 Quét khuôn mặt</h3>

            <video id="camera" autoplay playsinline></video>

            <div class="camera-actions">
                <button onclick="confirmCheckIn()">✅ Xác nhận</button>
                <button onclick="closeCamera()">❌ Hủy</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    startCamera();
}
function startCamera() {
    navigator.mediaDevices.getUserMedia({ video: true })
        .then(stream => {
            currentStream = stream;
            document.getElementById("camera").srcObject = stream;
        })
        .catch(() => {
            alert("❌ Không truy cập được camera");
            closeCamera();
        });
}
function confirmCheckIn() {

    const logs =
        JSON.parse(localStorage.getItem("chill_attendance")) || [];

    logs.push({
        staffId: currentStaffScan,
        checkIn: Date.now(),
        checkOut: null,
        totalSeconds: 0
    });

    localStorage.setItem(
        "chill_attendance",
        JSON.stringify(logs)
    );

    alert("✅ Vào ca thành công");

    closeCamera();

    // ❌ TẠM COMMENT DÒNG NÀY
    // renderStaffPage();
}

function checkout(staffId) {
    currentStaffScan = staffId;

    const modal = document.createElement("div");
    modal.className = "modal";
    modal.onclick = closeCamera;

    modal.innerHTML = `
        <div class="modal-box camera-box" onclick="event.stopPropagation()">
            <h3>📷 Quét khuôn mặt kết ca</h3>

            <video id="camera" autoplay playsinline></video>

            <div class="camera-actions">
                <button onclick="confirmCheckout()">⏹ Kết ca</button>
                <button onclick="closeCamera()">❌ Hủy</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    startCamera();
}
function confirmCheckout() {

    const logs =
        JSON.parse(localStorage.getItem("chill_attendance")) || [];

    const log = logs.find(
        l => l.staffId === currentStaffScan && !l.checkOut
    );

    if (!log) return;

    log.checkOut = Date.now();
    log.totalSeconds = Math.floor(
        (log.checkOut - log.checkIn) / 1000
    );

    localStorage.setItem(
        "chill_attendance",
        JSON.stringify(logs)
    );

    closeCamera();
    renderStaffPage();
}
function closeCamera() {
    if (currentStream) {
        currentStream.getTracks().forEach(t => t.stop());
        currentStream = null;
    }
    closeModal();
}
function createStaff() {

    const username = prompt("Nhập tài khoản nhân viên:");
    const password = prompt("Nhập mật khẩu:");

    if (!username || !password) {
        alert("❌ Thiếu thông tin");
        return;
    }

    const staffAccounts = JSON.parse(
        localStorage.getItem("chill_staff_accounts")
    ) || [];

    staffAccounts.push({
        username,
        password,
        role: "staff"
    });

    localStorage.setItem(
        "chill_staff_accounts",
        JSON.stringify(staffAccounts)
    );

    alert("✅ Đã tạo tài khoản nhân viên!");
}
function renderDashboard() {
    const invoices = JSON.parse(localStorage.getItem("chill_invoices")) || [];
    const attendance = JSON.parse(localStorage.getItem("chill_attendance")) || [];
    const inventoryObj = JSON.parse(localStorage.getItem("chill_inventory")) || {};

    const today = new Date();

    /* ===== DOANH THU HÔM NAY ===== */
    const todayRevenue = invoices
        .filter(i =>
            i.day === today.getDate() &&
            i.month === today.getMonth() + 1 &&
            i.year === today.getFullYear()
        )
        .reduce((sum, i) => sum + i.total, 0);

    /* ===== HÓA ĐƠN HÔM NAY ===== */
    const todayInvoices = invoices.filter(i =>
        i.day === today.getDate() &&
        i.month === today.getMonth() + 1 &&
        i.year === today.getFullYear()
    ).length;

    /* ===== ĐƠN HIỆN TẠI ===== */
    const currentOrders =
        JSON.parse(localStorage.getItem("current_order")) || [];
    const currentOrderCount = currentOrders.length;

    /* ===== NHÂN VIÊN ĐANG LÀM (THEO CA) ===== */
    const workingStaff = attendance.filter(a => !a.checkOut).length;

    /* ===== KHO SẮP HẾT ===== */
    const inventory = Object.values(inventoryObj);
    const lowStock = inventory.filter(i => i.stock <= i.alert);

    /* ===== HÓA ĐƠN GẦN NHẤT ===== */
    const recentInvoices = invoices.slice(-5).reverse();

    document.getElementById("page-content").innerHTML = `
        <div class="dashboard-cards">
            <div class="card">
                <h4>💰 Doanh thu hôm nay</h4>
                <p>${todayRevenue.toLocaleString()} VNĐ</p>
            </div>

            <div class="card">
                <h4>🧾 Hóa đơn hôm nay</h4>
                <p>${todayInvoices}</p>
            </div>

            <div class="card">
                <h4>👨‍🍳 Nhân viên đang làm</h4>
                <p>${workingStaff}</p>
            </div>
        </div>

        <div class="chart-grid">
            <div class="chart-box">
                <h3>📊 Doanh thu 7 ngày</h3>
                <canvas id="revenueChart"></canvas>
            </div>

            <div class="chart-box">
                <h3>🧾 Hóa đơn 7 ngày</h3>
                <canvas id="invoiceChart"></canvas>
            </div>

            <div class="chart-box">
                <h3>👥 Nhân sự</h3>
                <canvas id="staffChart"></canvas>
            </div>
        </div>

        <h3>🧾 Hóa đơn gần nhất</h3>
        <table class="table">
            <tr>
                <th>Thời gian</th>
                <th>Tổng tiền</th>
            </tr>
            ${recentInvoices.map(i => `
                <tr>
                    <td>${new Date(i.timestamp).toLocaleTimeString("vi-VN")}</td>
                    <td>${i.total.toLocaleString()} VNĐ</td>
                </tr>
            `).join("")}
        </table>

        <h3>🚨 Nguyên liệu sắp hết</h3>
        <ul>
            ${
                lowStock.length
                ? lowStock.map(i => `<li>${i.name} (${i.stock}${i.unit})</li>`).join("")
                : "<li>Không có</li>"
            }
        </ul>
    `;
    drawRevenueChart();
    drawInvoiceChart();
    drawStaffChart();

}


function drawRevenueChart() {
    const invoices = JSON.parse(localStorage.getItem("chill_invoices")) || [];

    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);

        labels.push(d.getDate() + "/" + (d.getMonth() + 1));

        const total = invoices
            .filter(inv =>
                inv.day === d.getDate() &&
                inv.month === d.getMonth() + 1 &&
                inv.year === d.getFullYear()
            )
            .reduce((sum, inv) => sum + inv.total, 0);

        data.push(total);
    }

    new Chart(document.getElementById("revenueChart"), {
        type: "bar",
        data: {
            labels,
            datasets: [{
                label: "Doanh thu (VNĐ)",
                data
            }]
        }
    });
}
function drawInvoiceChart() {
    const invoices = JSON.parse(localStorage.getItem("chill_invoices")) || [];

    const labels = [];
    const data = [];

    for (let i = 6; i >= 0; i--) {
        const d = new Date();
        d.setDate(d.getDate() - i);

        labels.push(d.getDate() + "/" + (d.getMonth() + 1));

        const count = invoices.filter(inv =>
            inv.day === d.getDate() &&
            inv.month === d.getMonth() + 1 &&
            inv.year === d.getFullYear()
        ).length;

        data.push(count);
    }

    new Chart(document.getElementById("invoiceChart"), {
        type: "line",
        data: {
            labels,
            datasets: [{
                label: "Số hóa đơn",
                data,
                fill: false
            }]
        }
    });
}
function drawStaffChart() {
    const logs = JSON.parse(localStorage.getItem("chill_attendance")) || [];

    const working = logs.filter(l => !l.checkOut).length;
    const off = STAFFS.length - working;

    new Chart(document.getElementById("staffChart"), {
        type: "doughnut",
        data: {
            labels: ["Đang làm", "Nghỉ"],
            datasets: [{
                data: [working, off]
            }]
        }
    });
}
/* ===== HIỂN THỊ HÓA ĐƠN CHỜ THANH TOÁN ===== */
function renderPendingOrders() {

    const orders =
        JSON.parse(localStorage.getItem("chill_pending_orders")) || [];

    content.innerHTML = `
        <h2>⏳ Hóa đơn chờ thanh toán</h2>

        <table class="inventory-table">
            <thead>
                <tr>
                    <th>Phiếu</th>
                    <th>Bàn</th>
                    <th>Món</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                    <th>Hành động</th>
                </tr>
            </thead>
            <tbody>
                ${
                    orders.length === 0
                    ? `
                        <tr>
                            <td colspan="6" style="text-align:center">
                                ❌ Không có hóa đơn chờ
                            </td>
                        </tr>
                      `
                    : orders.map((order, index) => `
                        <tr>
                            <td>#${index + 1}</td>
                            <td><b>${order.table}</b></td>
                            <td>
                                <ul>
                                    ${order.items.map(i => `
                                        <li>
                                            ${i.name} x ${i.qty}
                                            ${i.note ? `<br><i>📝 ${i.note}</i>` : ""}
                                        </li>
                                    `).join("")}
                                </ul>
                            </td>
                            <td>
                                <b>${order.total.toLocaleString()} VNĐ</b>
                            </td>
                            <td>⏳ Chờ thanh toán</td>
                            <td>
                                <button class="btn-pay"
                                    onclick="payPending('${order.id}')">
                                    💵 Thanh toán
                                </button>
                            </td>
                        </tr>
                    `).join("")
                }
            </tbody>
        </table>
    `;
}

function payPending(orderId) {

    let pending =
        JSON.parse(localStorage.getItem("chill_pending_orders")) || [];

    const order = pending.find(o => o.id === orderId);
    if (!order) return;

    /* ===== LƯU VÀO HÓA ĐƠN ===== */
    const invoices =
        JSON.parse(localStorage.getItem("chill_invoices")) || [];

    const now = new Date();

    invoices.push({
        ...order,
        day: now.getDate(),
        month: now.getMonth() + 1,
        year: now.getFullYear(),
        timestamp: now.getTime()
    });

    localStorage.setItem(
        "chill_invoices",
        JSON.stringify(invoices)
    );

    /* ===== XÓA KHỎI FIREBASE (CỐT LÕI) ===== */
    firebase.database()
        .ref("orders/" + orderId)
        .remove();

    /* ===== XÓA KHỎI LOCAL ===== */
    pending = pending.filter(o => o.id !== orderId);

    localStorage.setItem(
        "chill_pending_orders",
        JSON.stringify(pending)
    );

    alert("✅ Thanh toán thành công!");
    renderPendingOrders();
}

function acceptOrder(orderId) {
    firebase.database().ref("orders/" + orderId).once("value", snap => {
        const order = snap.val();
        if (!order) return;

        const pending =
            JSON.parse(localStorage.getItem("chill_pending_orders")) || [];

        pending.push({
            id: orderId,
            ...order
        });

        localStorage.setItem(
            "chill_pending_orders",
            JSON.stringify(pending)
        );

        firebase.database().ref("orders/" + orderId).remove();
        alert("✅ Đã nhận đơn, chuyển sang hóa đơn chờ");
    });
}
/* ===== AUTO SYNC ĐƠN KHÁCH → HÓA ĐƠN CHỜ ===== */
firebase.database().ref("orders").on("child_added", snapshot => {
    const order = snapshot.val();
    const orderId = snapshot.key;

    if (!order) return;

    // Lấy danh sách hóa đơn chờ hiện tại
    const pending =
        JSON.parse(localStorage.getItem("chill_pending_orders")) || [];

    // ❌ Tránh đẩy trùng
    if (pending.some(p => p.id === orderId)) return;

    pending.push({
        id: orderId,
        table: order.table,
        items: order.items,
        total: order.total,
        time: order.time
    });

    localStorage.setItem(
        "chill_pending_orders",
        JSON.stringify(pending)
    );

    console.log("✅ Đã tự động nhận đơn từ khách:", orderId);
});
