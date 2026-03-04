const btnElement = document.querySelector("#btn");
const inputElement = document.querySelector("#input");

const handleClick = () => {
  console.log("Clicked");
};

// Lắng nghe sự kiện
btnElement.onclick = () => {
  console.log("clicked");
};

// Lắng nghe sự kiện cách 3
btnElement.addEventListener("click", (event) => {
  console.log("clicked: ", event.target);
});

inputElement.addEventListener("input", (event) => {
  console.log("event: ", event.target.value);
});
