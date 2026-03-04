// Lấy ra phần tử c ó id là heading-1
// getElementById: Hay sử dụng khi lấy ra 1 phần tử có id duy nhất
console.log(document.getElementById("heading-1"));

// Lấy ra tất cả các thẻ h1
// getElementsByTagNam,e trả về dạng HTML Collection
console.log(document.getElementsByTagName("h1"));

// Lấy ra phần tử có id là heading-2
document.querySelector(document.querySelector("#heading-2"));

// Lấy danh sách tất cả các thẻ p
console.log(document.querySelectorAll(".paragraph"));
