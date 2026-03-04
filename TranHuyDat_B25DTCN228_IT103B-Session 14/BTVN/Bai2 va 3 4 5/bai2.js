let products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành đào", price: 500000 },
];

const listElement = document.querySelector("#product-list");
const form = document.querySelector("#product-form");
const nameInput = document.querySelector("#product-name");
const priceInput = document.querySelector("#product-price");
const searchInput = document.querySelector("#search-input");
const sortAscBtn = document.querySelector("#sort-asc");
const sortDesBtn = document.querySelector("#sort-des");

const renderProducts = (products) => {
  return products
    .map((product) => {
      return `
        <li>
          ${product.name} - ${product.price.toLocaleString()} VND
           <button class="edit-price-btn" data-id="${product.id}">
            Sửa giá  </button>
          <button class="delete-btn" data-id="${product.id}">
            Xóa
          </button>
        </li>
      `;
    })
    .join("");
};

const updateUI = () => {
  listElement.innerHTML = renderProducts(products);
};

// Hiển thị lần đầu
updateUI();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const price = +priceInput.value;

  if (!name || price <= 0) {
    alert("Nhập thông tin hợp lệ!");
    return;
  }

  const newProduct = {
    id: products.length ? products[products.length - 1].id + 1 : 1,
    name,
    price,
  };

  products.push(newProduct);
  updateUI();

  nameInput.value = "";
  priceInput.value = "";
});

listElement.addEventListener("click", (e) => {
  if (e.target.classList.contains("delete-btn")) {
    const id = +e.target.dataset.id;

    if (!confirm("Bạn có chắc chắn xóa không?")) return;

    products = products.filter((product) => product.id !== id);
    updateUI();
  }
  if (e.target.classList.contains("edit-price-btn")) {
    const id = +e.target.dataset.id;
    const newPrice = prompt("Nhập giá mới");

    if (!newPrice || +newPrice < 0) return alert("Nhập sai giá ");

    products = products.map((p) =>
      p.id === id ? { ...p, price: +newPrice } : p,
    );
    updateUI();
  }
});

searchInput.addEventListener("input", () => {
  const keyword = searchInput.value.trim().toLowerCase();

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(keyword),
  );
  listElement.innerHTML = renderProducts(filteredProducts);
});

sortAscBtn.addEventListener("click", () => {
  const sortedProducts = [...products].sort((a, b) => a.price - b.price);
  listElement.innerHTML = renderProducts(sortedProducts);
});

sortDesBtn.addEventListener("click", () => {
  const sortedProducts = [...products].sort((a, b) => b.price - a.price);
  listElement.innerHTML = renderProducts(sortedProducts);
});
