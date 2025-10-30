document.getElementById('sellerForm').addEventListener('submit', function(e){
    e.preventDefault(); // prevent actual form submission

    alert('Seller account created successfully!');
    this.reset(); // reset the form fields
});
