document.getElementById('searchBtn').addEventListener('click', function() {
    const product = document.getElementById('productSearch').value;
    const region = document.getElementById('regionSearch').value;

    alert(`Searching for "${product}" in region "${region}"`);
});
