// Sample products (replace later with dynamic uploads)
const products = [
    {
        name: "Samsung Galaxy A12",
        category: "Electronics",
        region: "Kampala",
        price: 550000,
        whatsapp: "+256781234567",
        img: "https://via.placeholder.com/220x150"
    },
    {
        name: "Men's T-shirt",
        category: "Fashion",
        region: "Wakiso",
        price: 25000,
        whatsapp: "+256772345678",
        img: "https://via.placeholder.com/220x150"
    },
    {
        name: "Cooking Pan",
        category: "Home & Kitchen",
        region: "Jinja",
        price: 45000,
        whatsapp: "+256701234567",
        img: "https://via.placeholder.com/220x150"
    }
];

// Function to display products
function displayProducts(items) {
    const list = document.getElementById("productList");
    list.innerHTML = "";

    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("product-card");

        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>Category: ${item.category}</p>
            <p>Region: ${item.region}</p>
            <p>UGX ${item.price.toLocaleString()}</p>
            <button onclick="window.open('https://wa.me/${item.whatsapp.replace(/\D/g,'')}','_blank')">Contact Seller</button>
        `;

        list.appendChild(card);
    });
}

// Initial display
displayProducts(products);

// Filter & Search
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const regionFilter = document.getElementById("regionFilter");

function filterProducts() {
    const searchText = searchInput.value.toLowerCase();
    const category = categoryFilter.value;
    const region = regionFilter.value;

    const filtered = products.filter(item => {
        return (item.name.toLowerCase().includes(searchText)) &&
               (category === "" || item.category === category) &&
               (region === "" || item.region === region);
    });

    displayProducts(filtered);
}

searchInput.addEventListener("input", filterProducts);
categoryFilter.addEventListener("change", filterProducts);
regionFilter.addEventListener("change", filterProducts);
