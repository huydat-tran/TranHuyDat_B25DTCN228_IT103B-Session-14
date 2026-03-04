const products = [
  { id: 1, name: "Bánh Chưng", price: 150000, img: "/img/banhchung.webp" },
  { id: 2, name: "Giò Lụa", price: 180000, img: "/img/giolua.jpg" },
  { id: 3, name: "Cành đào", price: 500000, img: "/img/canhdao.webp" },
];

const productsListElement = document.querySelector("#product-list");

const formatCurrency = (price) => {
  return price.toLocaleString("vi-VN", {
    style: "currency",
    currency: "VND",
  });
};

const renderProducts = (products) => {
  if (!Array.isArray(products)) return "";

  return products
    .map((product) => {
      return `
      <div class="product-card">
        <img src="${product.img}" alt="Hình ảnh ${product.name}">
        <h3>${product.name}</h3>
        <p class="price">${formatCurrency(product.price)}</p>
        <button class="btn-add" id="btn-add-${product.id}">
          Thêm vào giỏ
        </button>
      </div>
    `;
    })
    .join("");
};

// Gọi render và gán vào DOM
productsListElement.innerHTML = renderProducts(products);
