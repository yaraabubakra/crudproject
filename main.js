// مصفوفة فيها كائنات (Array of Objects)
let products = [];

// دالة إضافة منتج (Create)
function addProduct() {
    let title = document.getElementById("title").value.trim();
    let price = document.getElementById("price").value.trim();
    let desc = document.getElementById("desc").value.trim();

    if (title === "" || price === "" || desc === "") {
        alert("يجب تعبئة جميع الحقول");
        return;
    }

    // كائن المنتج (Object)
    let product = {
        id: Date.now(),
        title: title,
        price: Number(price),
        desc: desc
    };

    products.push(product); // إضافة للمصفوفة (Array Method)
    displayProducts();      // عرض المنتجات (Read)

    document.getElementById("title").value = "";
    document.getElementById("price").value = "";
    document.getElementById("desc").value = "";
}

// عرض المنتجات (Read)
function displayProducts() {
    let container = document.getElementById("products");
    container.innerHTML = "";

    // Loop + Display
    products.forEach(item => {
        container.innerHTML += `
            <div class="card">
                <h3>${item.title}</h3>
                <p>السعر: ${item.price} شيكل</p>
                <p>${item.desc}</p>
                <button class="deleteBtn" onclick="deleteProduct(${item.id})">حذف</button>
            </div>
        `;
    });
}

// حذف منتج (Delete)
function deleteProduct(id) {
    products = products.filter(p => p.id !== id); // Array Method (filter)
    displayProducts();
}

