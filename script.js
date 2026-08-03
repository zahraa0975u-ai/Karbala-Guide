const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".card");

if (searchInput) {

searchInput.addEventListener("keyup", function () {

const value = this.value.trim();

cards.forEach(card => {

const text = card.innerText;

if (text.includes(value)) {
card.style.display = "block";
} else {
card.style.display = "none";
}

});

});

}

cards.forEach(card => {

card.addEventListener("click", function () {

const category = this.dataset.category;

window.location.href = "pages/category.html?category=" + category;

});

});