const products = [
  { id: 1, name: "Bánh Chưng", price: 150000 },
  { id: 2, name: "Giò Lụa", price: 180000 },
  { id: 3, name: "Cành đào", price: 500000 },
];

const listElement = document.querySelector("#product-list");

const htmlArray = products.map((product) => {
  return `
 <li>
 ${product.name} - ${product.price.toLocaleString()} VND
 </li>
    `;
});
listElement.innerHTML = htmlArray.join("");
