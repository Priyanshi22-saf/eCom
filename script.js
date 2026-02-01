const products = [
    { name: "Laptop", price: 60000, rating: 4.5, category: "Electronics" },
    { name: "Phone", price: 30000, rating: 4.2, category: "Electronics" },
    { name: "Headphones", price: 2000, rating: 4.0, category: "Electronics" },
    { name: "Camera", price: 45000, rating: 4.3, category: "Electronics" },
    { name: "Smartwatch", price: 5000, rating: 4.1, category: "Electronics" },

    { name: "T-Shirt", price: 800, rating: 4.0, category: "Clothing" },
    { name: "Jeans", price: 1500, rating: 4.2, category: "Clothing" },
    { name: "Jacket", price: 3000, rating: 4.4, category: "Clothing" },
    { name: "Shoes", price: 2500, rating: 4.3, category: "Clothing" },
    { name: "Cap", price: 500, rating: 3.9, category: "Clothing" },

    { name: "Novel", price: 400, rating: 4.6, category: "Books" },
    { name: "Comics", price: 300, rating: 4.0, category: "Books" },
    { name: "Textbook", price: 700, rating: 4.1, category: "Books" },
    { name: "Biography", price: 600, rating: 4.5, category: "Books" },
    { name: "Dictionary", price: 500, rating: 4.2, category: "Books" },

    { name: "Chair", price: 2000, rating: 4.1, category: "Home" },
    { name: "Table", price: 5000, rating: 4.3, category: "Home" },
    { name: "Lamp", price: 1200, rating: 4.0, category: "Home" },
    { name: "Sofa", price: 15000, rating: 4.4, category: "Home" },
    { name: "Curtains", price: 1800, rating: 3.8, category: "Home" }
];
const productDiv = document.getElementById("products");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");

function showProducts(list) {
    productDiv.innerHTML = "";
    list.forEach(p => {
        productDiv.innerHTML += `
            <div class="card">
                <h4>${p.name}</h4>
                <p>₹${p.price}</p>
                <p>Rating: ${p.rating}</p>
                <p>${p.category}</p>
            </div>
        `;
    });
}
function updateProducts() {
    let result = [...products];
    if (categorySelect.value !== "all") {
        result = result.filter(p => p.category === categorySelect.value);
    }
    if (sortSelect.value === "price-asc")
        result.sort((a, b) => a.price - b.price);
    else if (sortSelect.value === "price-desc")
        result.sort((a, b) => b.price - a.price);
    else if (sortSelect.value === "name-asc")
        result.sort((a, b) => a.name.localeCompare(b.name));
    else if (sortSelect.value === "name-desc")
        result.sort((a, b) => b.name.localeCompare(a.name));
    else if (sortSelect.value === "rating-asc")
        result.sort((a, b) => a.rating - b.rating);
    else if (sortSelect.value === "rating-desc")
        result.sort((a, b) => b.rating - a.rating);

    showProducts(result);
}

categorySelect.onchange = updateProducts;
sortSelect.onchange = updateProducts;

showProducts(products);
