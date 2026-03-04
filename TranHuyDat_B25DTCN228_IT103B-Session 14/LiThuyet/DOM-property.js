// Lấy ra nội dung của 1 thẻ (2 bước)
// Bước 1: Lấy ra phần tử đó

const headingElement = document.querySelector("#heading-1");
const listElement = document.querySelector("#list");
const heading2Element = document.querySelector("#heading-2");
const contentElement = document.querySelector("#content");
const bodyElement = document.body;

// Bước 2: THông qua phần tử sẽ truy câp vào nội dung
console.log("textContent: ", headingElement.textContent);
console.log("Innertext: ", headingElement.innerText);
console.log("innerHTML: ", headingElement.innerHTML);

// Thay đổi nội dung của thẻ
headingElement.textContent = "Nội dung đã được thay dổi";

listElement.innerHTML = "<li>Sự bố đời của người ớt</li>";

// Thay đổi style của 1 phần tử HTML bằng JS
// contentElement.computedStyleMap.color = "red";
// contentElement.computedStyleMap.fontWeight = "700";

// Thêm class
contentElement.classList.add("content");

// Xóa class
contentElement.classList.remove("text");

contentElement.classList.add("dark");

// Tạo 1 thẻ HTML bằng js
const divElement = document.createElement("div");
divElement.textContent = "Sự nổi giận của người ớt";
divElement.setAttribute("class", "content");
divElement.setAttribute("id", "content");

// Gắn thẻ vừa tạo vào 1 vị trí cụ thể
bodyElement.append(divElement);
