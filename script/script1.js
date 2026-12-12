let products = [];
function getproducts(){
    return new Promise((cb, cb2) => {
        let req = new XMLHttpRequest();
        req.open("GET", "https://fakestoreapi.com/products");
        req.send();
        req.addEventListener("loadend", () => {
            if (req.status === 200) {
                products = JSON.parse(req.response);
                cb();
            } else {
                cb2();
            }
});
})
}


 let productSelection = document.querySelector("#products");

function displayProducts(){
    let cards="";
    products.forEach((el) => {
        cards += `
            <div class="col-4">
                <div class="card">
                    <img src="${el.image}" class="card-img-top" alt="${el.title}">
                    <div class="card-body">
                        <h5 class="card-title">${el.title}</h5>
                        <p class="card-text">$${el.price.toFixed(2)}</p>
                    </div>
                </div>
            </div>
        `;
    });
    productSelection.innerHTML = cards;
}

getproducts().then(() => {
    displayProducts();
}).catch(() => {
    productSelection.innerHTML = `<h2>Error loading products</h2>`;
})