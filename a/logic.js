// ==================== TẠO ẢNH ĐỒ HỌA SVG PHỐI MÀU BẮC HÀ ====================
function getPlumSvgDataUri(primaryColor, bgColor, label, iconType = 'plum') {
    const icons = {
        plum: `<circle cx="185" cy="135" r="46" fill="${primaryColor}"/>
               <circle cx="225" cy="148" r="40" fill="#9E2A47"/>
               <circle cx="172" cy="120" r="10" fill="rgba(255,255,255,0.28)"/>
               <path d="M195 92 Q215 62 245 75 Q225 98 195 92 Z" fill="#2D5A3C"/>`,
        dried: `<rect x="145" y="100" width="110" height="85" rx="18" fill="${primaryColor}"/>
                <circle cx="185" cy="142" r="22" fill="#D98A2B"/>
                <circle cx="218" cy="145" r="20" fill="#B86B14"/>`,
        drink: `<rect x="175" y="82" width="50" height="105" rx="12" fill="${primaryColor}"/>
                <rect x="188" y="64" width="24" height="20" rx="4" fill="#D98A2B"/>
                <circle cx="200" cy="135" r="16" fill="rgba(255,255,255,0.25)"/>`,
        combo: `<rect x="145" y="95" width="110" height="85" rx="12" fill="${primaryColor}"/>
                <rect x="192" y="95" width="16" height="85" fill="#D98A2B"/>
                <rect x="145" y="130" width="110" height="16" fill="#D98A2B"/>`
    };
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="260" viewBox="0 0 400 260">
        <defs>
            <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="${bgColor}"/>
                <stop offset="100%" stop-color="#F2E6E9"/>
            </linearGradient>
        </defs>
        <rect width="400" height="260" fill="url(#g)"/>
        <circle cx="200" cy="130" r="78" fill="rgba(122,28,50,0.06)"/>
        ${icons[iconType] || icons.plum}
        <text x="200" y="226" font-family="sans-serif" font-size="15" font-weight="700" fill="#2B1E22" text-anchor="middle">${label}</text>
    </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);
}

// ==================== DỮ LIỆU 12 SẢN PHẨM MẬN BẮC HÀ (TƯƠI -> CHẾ BIẾN) ====================
const PRODUCTS = [
    {
        id: 1,
        name: "Mận Tam Hoa Bắc Hà Tuyển Chọn (Size VIP)",
        category: "fresh",
        categoryLabel: "Mận Tươi",
        price: 65000,
        unit: "1kg (22 - 26 quả)",
        rating: 4.9,
        sold: 420,
        origin: "Xã Na Hối, Bắc Hà, Lào Cai",
        shelfLife: "7 - 10 ngày (bảo quản mát 4°C)",
        image: "photo/sp.jpg",
        fallbackImg: getPlumSvgDataUri("#7A1C32", "#FDF5F7", "Mận Tam Hoa VIP Bắc Hà", "plum"),
        description: "Mận Tam Hoa chính gốc trồng trên độ cao 1.100m tại Bắc Hà. Quả to tròn đều, vỏ đỏ thẫm phủ lớp phấn trắng tự nhiên, cắn giòn tan, vị ngọt đậm xen lẫn chua thanh."
    },
    {
        id: 2,
        name: "Mận Tả Van Lào Cai Ruột Đỏ Mật",
        category: "fresh",
        categoryLabel: "Mận Tươi",
        price: 75000,
        unit: "1kg",
        rating: 4.8,
        sold: 285,
        origin: "Thôn Tả Van Chư, Bắc Hà, Lào Cai",
        shelfLife: "7 - 9 ngày (ngăn mát tủ lạnh)",
        image: getPlumSvgDataUri("#8E243D", "#F9ECEF", "Mận Tả Van Ruột Đỏ", "plum"),
        fallbackImg: getPlumSvgDataUri("#8E243D", "#F9ECEF", "Mận Tả Van Ruột Đỏ", "plum"),
        description: "Giống mận quý hiếm của vùng cao Bắc Hà với phần thịt quả đỏ au như mật, hạt nhỏ róc thịt, hương thơm dịu nhẹ đặc trưng."
    },
    {
        id: 3,
        name: "Mận Hậu Bắc Hà Giòn Ngọt Đầu Mùa",
        category: "fresh",
        categoryLabel: "Mận Tươi",
        price: 55000,
        unit: "1kg",
        rating: 4.7,
        sold: 360,
        origin: "Xã Bản Phố, Bắc Hà, Lào Cai",
        shelfLife: "7 - 10 ngày",
        image: getPlumSvgDataUri("#2D5A3C", "#EEF6F1", "Mận Hậu Giòn Bắc Hà", "plum"),
        fallbackImg: getPlumSvgDataUri("#2D5A3C", "#EEF6F1", "Mận Hậu Giòn Bắc Hà", "plum"),
        description: "Mận hậu vỏ xanh ửng đỏ, độ giòn cao, rất hợp chấm cùng muối tôm Tây Ninh hoặc chẩm chéo Tây Bắc."
    },
    {
        id: 4,
        name: "Mận Cơm Xanh Bắc Hà Chấm Chẩm Chéo",
        category: "fresh",
        categoryLabel: "Mận Tươi",
        price: 45000,
        unit: "1kg + Gói chẩm chéo",
        rating: 4.8,
        sold: 510,
        origin: "Cao nguyên Bắc Hà, Lào Cai",
        shelfLife: "8 - 12 ngày",
        image: getPlumSvgDataUri("#3E7A50", "#EAF5ED", "Mận Cơm Kèm Chẩm Chéo", "plum"),
        fallbackImg: getPlumSvgDataUri("#3E7A50", "#EAF5ED", "Mận Cơm Kèm Chẩm Chéo", "plum"),
        description: "Những trái mận cơm giòn sần sật kèm sẵn gói gia vị chẩm chéo mắc khén hạt dổi chuẩn vị vùng cao Lào Cai."
    },
    {
        id: 5,
        name: "Mận Bắc Hà Sấy Dẻo Nguyên Quả Tách Hạt",
        category: "dried",
        categoryLabel: "Mận Sấy & Ô Mai",
        price: 95000,
        unit: "Hộp 300g",
        rating: 4.9,
        sold: 615,
        origin: "Cơ sở chế biến nông sản Bắc Hà",
        shelfLife: "6 tháng nơi khô ráo",
        image: getPlumSvgDataUri("#7A1C32", "#FFF6EB", "Mận Sấy Dẻo Tách Hạt", "dried"),
        fallbackImg: getPlumSvgDataUri("#7A1C32", "#FFF6EB", "Mận Sấy Dẻo Tách Hạt", "dried"),
        description: "Chế biến từ 100% mận Tam Hoa chín cây, sấy lạnh giữ trọn màu đỏ tự nhiên, dẻo mềm, không đường hóa học, thưởng thức quanh năm."
    },
    {
        id: 6,
        name: "Ô Mai Mận Xào Gừng Mật Ong Rừng",
        category: "dried",
        categoryLabel: "Mận Sấy & Ô Mai",
        price: 85000,
        unit: "Hũ 350g",
        rating: 4.8,
        sold: 470,
        origin: "Bắc Hà, Lào Cai",
        shelfLife: "8 tháng",
        image: getPlumSvgDataUri("#B86B14", "#FFF8EC", "Ô Mai Mận Xào Gừng", "dried"),
        fallbackImg: getPlumSvgDataUri("#B86B14", "#FFF8EC", "Ô Mai Mận Xào Gừng", "dried"),
        description: "Vị chua ngọt của mận hòa quyện cùng gừng gió vùng cao và mật ong rừng, giúp ấm họng và kích thích tiêu hóa."
    },
    {
        id: 7,
        name: "Mận Sấy Muối Ớt Cay Nhẹ Tây Bắc",
        category: "dried",
        categoryLabel: "Mận Sấy & Ô Mai",
        price: 79000,
        unit: "Túi zip 250g",
        rating: 4.7,
        sold: 390,
        origin: "Lào Cai",
        shelfLife: "6 tháng",
        image: getPlumSvgDataUri("#A62639", "#FDF0EE", "Mận Sấy Muối Ớt", "dried"),
        fallbackImg: getPlumSvgDataUri("#A62639", "#FDF0EE", "Mận Sấy Muối Ớt", "dried"),
        description: "Món ăn vặt hấp dẫn với vị chua dẻo của mận sấy quyện cùng muối ớt rang thơm lừng."
    },
    {
        id: 8,
        name: "Siro Mận Bắc Hà Cô Đặc Nguyên Chất",
        category: "drink",
        categoryLabel: "Siro & Rượu Mận",
        price: 115000,
        unit: "Chai thủy tinh 500ml",
        rating: 4.9,
        sold: 530,
        origin: "HTX Nông Sản Bắc Hà",
        shelfLife: "12 tháng",
        image: getPlumSvgDataUri("#7A1C32", "#FBEFF2", "Siro Mận Cô Đặc 500ml", "drink"),
        fallbackImg: getPlumSvgDataUri("#7A1C32", "#FBEFF2", "Siro Mận Cô Đặc 500ml", "drink"),
        description: "Chiết xuất từ nước cốt mận Tam Hoa tươi ủ đường phèn, pha cùng đá lạnh hoặc soda tạo thức uống giải nhiệt màu đỏ ruby bắt mắt."
    },
    {
        id: 9,
        name: "Rượu Mận Bắc Hà Ủ Men Lá Truyền Thống",
        category: "drink",
        categoryLabel: "Siro & Rượu Mận",
        price: 165000,
        unit: "Chai sứ 750ml (19% Vol)",
        rating: 4.9,
        sold: 310,
        origin: "Bản Phố, Bắc Hà, Lào Cai",
        shelfLife: "24 tháng",
        image: getPlumSvgDataUri("#541020", "#F6ECEE", "Rượu Mận Ủ Men Lá", "drink"),
        fallbackImg: getPlumSvgDataUri("#541020", "#F6ECEE", "Rượu Mận Ủ Men Lá", "drink"),
        description: "Mận chín ngâm ủ cùng rượu ngô men lá Bản Phố trong chum sành hạ thổ trên 12 tháng, hương thơm nồng nàn, êm dịu."
    },
    {
        id: 10,
        name: "Nước Ép Mận Lên Men Tự Nhiên (Có Gas Nhẹ)",
        category: "drink",
        categoryLabel: "Siro & Rượu Mận",
        price: 120000,
        unit: "Lốc 6 lon x 330ml",
        rating: 4.6,
        sold: 245,
        origin: "Lào Cai",
        shelfLife: "12 tháng",
        image: getPlumSvgDataUri("#9E2A47", "#FDF2F5", "Nước Ép Mận Lên Men", "drink"),
        fallbackImg: getPlumSvgDataUri("#9E2A47", "#FDF2F5", "Nước Ép Mận Lên Men", "drink"),
        description: "Đồ uống hiện đại giữ trọn hương vị mận tươi Bắc Hà, nồng độ cồn rất nhẹ dưới 1%, phù hợp cho mọi bữa tiệc gia đình."
    },
    {
        id: 11,
        name: "Mứt Mận Bắc Hà Thủ Công Phết Bánh Mì",
        category: "combo",
        categoryLabel: "Mứt & Combo Quà",
        price: 89000,
        unit: "Lọ thủy tinh 320g",
        rating: 4.8,
        sold: 295,
        origin: "Bắc Hà, Lào Cai",
        shelfLife: "9 tháng",
        image: getPlumSvgDataUri("#8A223B", "#FFF5F7", "Mứt Mận Thủ Công 320g", "combo"),
        fallbackImg: getPlumSvgDataUri("#8A223B", "#FFF5F7", "Mứt Mận Thủ Công 320g", "combo"),
        description: "Mứt mận sánh mịn còn nguyên miếng thịt quả, không chất bảo quản, hoàn hảo cho bữa sáng cùng bánh mì nướng hoặc sữa chua."
    },
    {
        id: 12,
        name: "Set Quà Biếu Tinh Hoa Cao Nguyên Trắng",
        category: "combo",
        categoryLabel: "Mứt & Combo Quà",
        price: 340000,
        unit: "Hộp quà thổ cẩm 4 món",
        rating: 5.0,
        sold: 190,
        origin: "Đặc sản Lào Cai",
        shelfLife: "6 - 12 tháng",
        image: getPlumSvgDataUri("#6B4226", "#FDF6EE", "Set Quà Cao Nguyên Trắng", "combo"),
        fallbackImg: getPlumSvgDataUri("#6B4226", "#FDF6EE", "Set Quà Cao Nguyên Trắng", "combo"),
        description: "Hộp quà sang trọng gồm: 1 Mận sấy dẻo, 1 Siro mận 500ml, 1 Ô mai mận gừng và 1 Mứt mận kèm thiệp giới thiệu văn hóa Bắc Hà."
    }
];

// ==================== TRẠNG THÁI ỨNG DỤNG ====================
let cart = JSON.parse(localStorage.getItem('mbh_cart')) || [];
let orders = JSON.parse(localStorage.getItem('mbh_orders')) || [];
let currentCategory = 'all';
let selectedProductId = 1;
let discountRate = 0;
let appliedPromoCode = '';

// ==================== KHỞI TẠO KHI TẢI TRANG ====================
document.addEventListener('DOMContentLoaded', () => {
    updateCartBadge();
    renderFeaturedProducts();
    renderShopProducts();
    renderProductDetail(selectedProductId);
    renderCartPage();
    renderCheckoutSummary();
    renderOrderHistory();
});

// ==================== ĐIỀU HƯỚNG 7 TRANG ====================
function navigateTo(pageId) {
    document.querySelectorAll('.page-section').forEach(sec => sec.classList.remove('active'));
    const target = document.getElementById(`page-${pageId}`);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.toggle('active', link.dataset.page === pageId);
    });

    document.getElementById('mainNav').classList.remove('open');
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (pageId === 'cart') renderCartPage();
    if (pageId === 'checkout') {
        renderCheckoutSummary();
        goToCheckoutStep(1);
    }
    if (pageId === 'tracking') renderOrderHistory();
}

function toggleMobileMenu() {
    document.getElementById('mainNav').classList.toggle('open');
}

function formatVND(amount) {
    return amount.toLocaleString('vi-VN') + 'đ';
}

function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// ==================== RENDER THẺ SẢN PHẨM ====================
function createProductCardHTML(product) {
    const badgeClass = `badge-${product.category}`;
    return `
        <div class="product-card">
            <div class="product-img-wrap" onclick="openProductDetail(${product.id})">
                <img src="${product.image}" alt="${product.name}" onerror="this.src='${product.fallbackImg}'">
                <span class="product-type-badge ${badgeClass}">${product.categoryLabel}</span>
            </div>
            <div class="product-body">
                <h3 class="product-title" onclick="openProductDetail(${product.id})">${product.name}</h3>
                <div class="product-meta">⭐ ${product.rating} • Đã bán ${product.sold} • ${product.unit}</div>
                <div class="product-price-row">
                    <span class="product-price">${formatVND(product.price)}</span>
                </div>
                <div class="product-actions">
                    <button class="btn btn-outline btn-sm" onclick="openProductDetail(${product.id})">Chi tiết</button>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id}, 1)">+ Thêm giỏ</button>
                </div>
            </div>
        </div>
    `;
}

function renderFeaturedProducts() {
    const featured = [PRODUCTS[0], PRODUCTS[4], PRODUCTS[7], PRODUCTS[11]];
    document.getElementById('featuredProductsGrid').innerHTML = featured.map(createProductCardHTML).join('');
}

// ==================== TRANG 2: CỬA HÀNG & BỘ LỌC ====================
function filterAndGoShop(category) {
    setShopCategory(category);
    navigateTo('shop');
}

function setShopCategory(category) {
    currentCategory = category;
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.cat === category);
    });
    renderShopProducts();
}

function renderShopProducts() {
    const keyword = (document.getElementById('shopSearchInput')?.value || '').toLowerCase().trim();
    const sortType = document.getElementById('shopSortSelect')?.value || 'default';

    let list = PRODUCTS.filter(p => {
        const matchCat = currentCategory === 'all' || p.category === currentCategory;
        const matchKey = p.name.toLowerCase().includes(keyword) || p.description.toLowerCase().includes(keyword);
        return matchCat && matchKey;
    });

    if (sortType === 'price-asc') list.sort((a, b) => a.price - b.price);
    if (sortType === 'price-desc') list.sort((a, b) => b.price - a.price);
    if (sortType === 'rating') list.sort((a, b) => b.rating - a.rating);

    const grid = document.getElementById('shopProductsGrid');
    if (list.length === 0) {
        grid.innerHTML = `<p style="grid-column: 1/-1; text-align:center; padding: 30px;">Không tìm thấy sản phẩm phù hợp với từ khóa "${keyword}".</p>`;
        return;
    }
    grid.innerHTML = list.map(createProductCardHTML).join('');
}

// ==================== TRANG 3: CHI TIẾT SẢN PHẨM ====================
function openProductDetail(productId) {
    selectedProductId = productId;
    renderProductDetail(productId);
    navigateTo('detail');
}

function renderProductDetail(productId) {
    const p = PRODUCTS.find(item => item.id === productId) || PRODUCTS[0];
    document.getElementById('detailBreadcrumbName').textContent = p.name;

    const container = document.getElementById('productDetailContainer');
    container.innerHTML = `
        <div class="detail-card">
            <div class="detail-img-box">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='${p.fallbackImg}'">
            </div>
            <div class="detail-info">
                <span class="product-type-badge badge-${p.category}" style="position:static;">${p.categoryLabel}</span>
                <h1>${p.name}</h1>
                <div class="product-meta">⭐ ${p.rating}/5.0 • Đã bán ${p.sold} sản phẩm • Xuất xứ: ${p.origin}</div>
                <div class="detail-price">${formatVND(p.price)} <span class="product-unit">/ ${p.unit}</span></div>
                <p>${p.description}</p>
                <div class="detail-specs">
                    <div><strong>Quy cách:</strong> ${p.unit}</div>
                    <div><strong>Vùng trồng:</strong> ${p.origin}</div>
                    <div><strong>Bảo quản:</strong> ${p.shelfLife}</div>
                    <div><strong>Tiêu chuẩn:</strong> VietGAP / ATVSTP</div>
                </div>
                <div style="display:flex; align-items:center; flex-wrap:wrap; gap:12px; margin-top:20px;">
                    <div class="qty-selector">
                        <button onclick="changeDetailQty(-1)">-</button>
                        <input type="number" id="detailQtyInput" value="1" min="1" max="50">
                        <button onclick="changeDetailQty(1)">+</button>
                    </div>
                    <button class="btn btn-primary" onclick="addDetailProductToCart(${p.id})">🛒 Thêm vào giỏ hàng</button>
                    <button class="btn btn-secondary" onclick="buyNow(${p.id})">Mua ngay</button>
                </div>
            </div>
        </div>
    `;

    const related = PRODUCTS.filter(item => item.id !== p.id && item.category === p.category).slice(0, 3);
    const fallbackRelated = related.length ? related : PRODUCTS.filter(item => item.id !== p.id).slice(0, 3);
    document.getElementById('relatedProductsGrid').innerHTML = fallbackRelated.map(createProductCardHTML).join('');
}

function changeDetailQty(delta) {
    const input = document.getElementById('detailQtyInput');
    let val = parseInt(input.value || 1) + delta;
    if (val < 1) val = 1;
    input.value = val;
}

function addDetailProductToCart(productId) {
    const qty = parseInt(document.getElementById('detailQtyInput').value || 1);
    addToCart(productId, qty);
}

function buyNow(productId) {
    const qty = parseInt(document.getElementById('detailQtyInput')?.value || 1);
    addToCart(productId, qty);
    navigateTo('checkout');
}

// ==================== LOGIC GIỎ HÀNG (TRANG 4) ====================
function saveCart() {
    localStorage.setItem('mbh_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    document.getElementById('headerCartCount').textContent = totalQty;
}

function addToCart(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.id === productId);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.push({ id: product.id, qty: qty });
    }
    saveCart();
    showToast(`✓ Đã thêm "${product.name}" (x${qty}) vào giỏ hàng!`);
}

function updateCartItemQty(productId, delta) {
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) {
        cart = cart.filter(i => i.id !== productId);
    }
    saveCart();
    renderCartPage();
    renderCheckoutSummary();
}

function removeCartItem(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveCart();
    renderCartPage();
    renderCheckoutSummary();
    showToast('Đã xóa sản phẩm khỏi giỏ hàng.');
}

function renderCartPage() {
    const container = document.getElementById('cartPageContent');
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-table-card" style="grid-column: 1/-1; text-align:center; padding: 48px;">
                <h3>Giỏ hàng của bạn đang trống</h3>
                <p style="margin: 10px 0 20px; color: var(--text-muted);">Hãy khám phá các đặc sản Mận Bắc Hà tươi ngon và đồ chế biến hấp dẫn nhé!</p>
                <button class="btn btn-primary" onclick="navigateTo('shop')">Đi tới Cửa hàng sản phẩm</button>
            </div>
        `;
        return;
    }

    let subtotal = 0;
    const rowsHTML = cart.map(item => {
        const p = PRODUCTS.find(prod => prod.id === item.id);
        if (!p) return '';
        const lineTotal = p.price * item.qty;
        subtotal += lineTotal;
        return `
            <div class="cart-item-row">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='${p.fallbackImg}'">
                <div>
                    <strong>${p.name}</strong>
                    <div style="font-size:0.84rem; color:var(--text-muted);">${formatVND(p.price)} / ${p.unit}</div>
                </div>
                <div class="qty-selector" style="margin:0;">
                    <button onclick="updateCartItemQty(${p.id}, -1)">-</button>
                    <input type="text" value="${item.qty}" readonly>
                    <button onclick="updateCartItemQty(${p.id}, 1)">+</button>
                </div>
                <strong style="color:var(--plum-primary);">${formatVND(lineTotal)}</strong>
                <button class="remove-btn" onclick="removeCartItem(${p.id})" title="Xóa">✕</button>
            </div>
        `;
    }).join('');

    container.innerHTML = `
        <div class="cart-table-card">
            <h3 style="margin-bottom:12px;">Danh sách sản phẩm (${cart.length} mặt hàng)</h3>
            ${rowsHTML}
            <div style="margin-top:20px;">
                <button class="btn btn-outline btn-sm" onclick="navigateTo('shop')">← Tiếp tục chọn thêm sản phẩm</button>
            </div>
        </div>
        <div class="cart-summary-card">
            <h3 style="margin-bottom:14px;">Tổng Kết Giỏ Hàng</h3>
            <div class="summary-lines">
                <div class="sum-row"><span>Tạm tính:</span><strong>${formatVND(subtotal)}</strong></div>
                <div class="sum-row"><span>Phí vận chuyển:</span><span>Tính ở bước đặt hàng</span></div>
                <div class="sum-row total"><span>Tạm cộng:</span><strong>${formatVND(subtotal)}</strong></div>
            </div>
            <button class="btn btn-primary" style="width:100%; margin-top:18px;" onclick="navigateTo('checkout')">Tiến hành đặt hàng (4 bước) →</button>
        </div>
    `;
}

// ==================== LOGIC ĐẶT HÀNG 4 BƯỚC (TRANG 5) ====================
function getShippingFee() {
    const selected = document.querySelector('input[name="shippingMethod"]:checked')?.value || 'standard';
    if (selected === 'cold') return 55000;
    if (selected === 'pickup') return 0;
    return 30000;
}

function getCartSubtotal() {
    return cart.reduce((sum, item) => {
        const p = PRODUCTS.find(prod => prod.id === item.id);
        return sum + (p ? p.price * item.qty : 0);
    }, 0);
}

function applyPromoCode() {
    const code = (document.getElementById('checkoutPromoInput').value || '').trim().toUpperCase();
    const msgEl = document.getElementById('promoMessage');
    if (code === 'BACHA10' || code === 'LAOCAI') {
        discountRate = 0.10;
        appliedPromoCode = code;
        msgEl.textContent = `✓ Đã áp dụng mã ${code}: Giảm 10% giá trị đơn hàng!`;
    } else {
        discountRate = 0;
        appliedPromoCode = '';
        msgEl.textContent = 'Mã không hợp lệ. Thử nhập: BACHA10';
    }
    renderCheckoutSummary();
}

function renderCheckoutSummary() {
    const listEl = document.getElementById('checkoutItemsList');
    if (!listEl) return;

    if (cart.length === 0) {
        listEl.innerHTML = `<p style="color:var(--text-muted); font-size:0.9rem;">Chưa có sản phẩm nào trong giỏ.</p>`;
    } else {
        listEl.innerHTML = cart.map(item => {
            const p = PRODUCTS.find(prod => prod.id === item.id);
            return `<div class="mini-item"><span>${p.name} <strong>x${item.qty}</strong></span><span>${formatVND(p.price * item.qty)}</span></div>`;
        }).join('');
    }

    const subtotal = getCartSubtotal();
    const shipping = subtotal > 0 ? getShippingFee() : 0;
    const discount = Math.round(subtotal * discountRate);
    const total = Math.max(0, subtotal + shipping - discount);

    document.getElementById('sumSubtotal').textContent = formatVND(subtotal);
    document.getElementById('sumShipping').textContent = formatVND(shipping);
    document.getElementById('sumDiscount').textContent = '-' + formatVND(discount);
    document.getElementById('sumTotal').textContent = formatVND(total);
}

function updateCheckoutSummary() {
    renderCheckoutSummary();
}

function toggleBankInfo() {
    const payVal = document.querySelector('input[name="paymentMethod"]:checked')?.value;
    document.getElementById('bankQrBox').style.display = (payVal === 'BANK') ? 'block' : 'none';
}

function goToCheckoutStep(stepNumber) {
    if (cart.length === 0 && stepNumber > 1) {
        showToast('Giỏ hàng đang trống, vui lòng thêm sản phẩm trước!');
        navigateTo('shop');
        return;
    }

    if (stepNumber === 2) {
        const name = document.getElementById('custName').value.trim();
        const phone = document.getElementById('custPhone').value.trim();
        const address = document.getElementById('custAddress').value.trim();
        if (!name || !phone || !address) {
            showToast('⚠️ Vui lòng điền đầy đủ Họ tên, Số điện thoại và Địa chỉ nhận hàng!');
            return;
        }
    }

    if (stepNumber === 4) {
        populateOrderReview();
    }

    document.querySelectorAll('.checkout-step-panel').forEach(p => p.classList.remove('active'));
    document.getElementById(`checkout-step-${stepNumber}`).classList.add('active');

    for (let i = 1; i <= 4; i++) {
        const ind = document.getElementById(`step-ind-${i}`);
        ind.classList.remove('active', 'done');
        if (i < stepNumber) ind.classList.add('done');
        if (i === stepNumber) ind.classList.add('active');
    }
}

function populateOrderReview() {
    const name = document.getElementById('custName').value;
    const phone = document.getElementById('custPhone').value;
    const city = document.getElementById('custCity').value;
    const district = document.getElementById('custDistrict').value;
    const address = document.getElementById('custAddress').value;
    const shipVal = document.querySelector('input[name="shippingMethod"]:checked').value;
    const payVal = document.querySelector('input[name="paymentMethod"]:checked').value;

    const shipNames = {
        standard: 'Giao hàng Tiêu chuẩn (2 - 4 ngày)',
        cold: 'Giao Nhanh Bảo Quản Lạnh (24h - 36h)',
        pickup: 'Nhận trực tiếp tại Lào Cai'
    };

    document.getElementById('checkoutReviewBox').innerHTML = `
        <p><strong>Người nhận:</strong> ${name} - ${phone}</p>
        <p><strong>Địa chỉ:</strong> ${address}, ${district}, ${city}</p>
        <p><strong>Vận chuyển:</strong> ${shipNames[shipVal]}</p>
        <p><strong>Thanh toán:</strong> ${payVal}</p>
        <p><strong>Tổng thanh toán:</strong> <span style="color:var(--plum-primary); font-weight:700;">${document.getElementById('sumTotal').textContent}</span></p>
    `;
}

function submitOrder() {
    if (cart.length === 0) return;

    const subtotal = getCartSubtotal();
    const shipping = getShippingFee();
    const discount = Math.round(subtotal * discountRate);
    const total = subtotal + shipping - discount;

    const newOrder = {
        orderCode: 'MBH-' + Math.floor(100000 + Math.random() * 900000),
        createdAt: new Date().toLocaleString('vi-VN'),
        customerName: document.getElementById('custName').value.trim(),
        customerPhone: document.getElementById('custPhone').value.trim(),
        fullAddress: `${document.getElementById('custAddress').value}, ${document.getElementById('custDistrict').value}, ${document.getElementById('custCity').value}`,
        paymentMethod: document.querySelector('input[name="paymentMethod"]:checked').value,
        status: 'Đã tiếp nhận đơn (Mô phỏng học tập)',
        items: cart.map(item => {
            const p = PRODUCTS.find(prod => prod.id === item.id);
            return { name: p.name, qty: item.qty, price: p.price };
        }),
        total: total
    };

    orders.unshift(newOrder);
    localStorage.setItem('mbh_orders', JSON.stringify(orders));

    cart = [];
    discountRate = 0;
    saveCart();

    showToast(`🎉 Đặt hàng thành công! Mã đơn: ${newOrder.orderCode}`);
    navigateTo('tracking');
}

// ==================== TRANG 6: TRA CỨU ĐƠN HÀNG ====================
function searchOrders() {
    const query = (document.getElementById('trackOrderInput').value || '').trim().toLowerCase();
    renderOrderHistory(query);
}

function renderOrderHistory(filterQuery = '') {
    const container = document.getElementById('orderHistoryList');
    let list = orders;

    if (filterQuery) {
        list = orders.filter(o =>
            o.orderCode.toLowerCase().includes(filterQuery) ||
            o.customerPhone.toLowerCase().includes(filterQuery)
        );
    }

    if (list.length === 0) {
        container.innerHTML = `
            <div class="order-card" style="text-align:center; padding: 36px;">
                <p style="color:var(--text-muted); margin-bottom:14px;">Chưa tìm thấy đơn hàng nào khớp yêu cầu.</p>
                <button class="btn btn-primary" onclick="navigateTo('shop')">Đặt đơn hàng trải nghiệm ngay</button>
            </div>
        `;
        return;
    }

    container.innerHTML = list.map(o => `
        <div class="order-card">
            <div class="order-card-header">
                <div>
                    <strong>Mã đơn: ${o.orderCode}</strong>
                    <span style="font-size:0.84rem; color:var(--text-muted); margin-left:10px;">🕒 ${o.createdAt}</span>
                </div>
                <span class="status-pill">${o.status}</span>
            </div>
            <p><strong>Khách hàng:</strong> ${o.customerName} (${o.customerPhone})</p>
            <p><strong>Địa chỉ giao:</strong> ${o.fullAddress}</p>
            <p><strong>Thanh toán:</strong> ${o.paymentMethod}</p>
            <div style="background:var(--cream-bg); padding:12px; border-radius:8px; margin:12px 0;">
                ${o.items.map(i => `<div class="mini-item"><span>• ${i.name} x${i.qty}</span><span>${formatVND(i.price * i.qty)}</span></div>`).join('')}
            </div>
            <div style="text-align:right; font-size:1.1rem;">
                Tổng cộng: <strong style="color:var(--plum-primary);">${formatVND(o.total)}</strong>
            </div>
        </div>
    `).join('');
}