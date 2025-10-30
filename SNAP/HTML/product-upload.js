document.getElementById("productForm").addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("productName").value;
    const price = document.getElementById("productPrice").value;
    const category = document.getElementById("productCategory").value;
    const desc = document.getElementById("productDesc").value;
    const location = document.getElementById("productLocation").value;
    const whatsapp = document.getElementById("whatsapp").value;

    alert(
        `Product Uploaded Successfully!\n\n` +
        `Name: ${name}\nPrice: UGX ${price}\nCategory: ${category}\nLocation: ${location}\nWhatsApp: ${whatsapp}`
    );

    // We will store this in a database later!
    document.getElementById("productForm").reset();
});
