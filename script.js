async function ambilData() {
    try {
        const response = await fetch("https://fakestoreapi.com/products");
        const data = await response.json();
        const displayhtml = document.getElementById("data-product");

        data.products.forEach(d => {
            const Element = document.createElement("div");
            Element.classList.add("card");
            Element.innerHTML = `
                <img src="${d.thumbnail}" alt="${d.title}" width="150"/>
                <h1>${d.title}</h1>
                <h2>$${d.price}</h2>
                <h3>${d.description}</h3>
                <button class="add-to-cart" data-id="${d.id}">Add to Cart</button>
            `; 
            displayhtml.appendChild(Element);
        });

        // Tambahkan event listener untuk tombol Add to Cart
        const addToCartButtons = document.querySelectorAll('.add-to-cart');
        addToCartButtons.forEach(button => {
            button.addEventListener('click', addToCart);
        });

    } catch (error) {
        console.log("Terjadi kesalahan saat mengambil data:", error);
    }
}

function addToCart(event) {
    const productId = event.target.getAttribute('data-id');
    const productTitle = event.target.previousElementSibling.previousElementSibling.previousElementSibling.textContent;
    const productPrice = event.target.previousElementSibling.previousElementSibling.textContent;

    const product = {
        id: productId,
        title: productTitle,
        price: productPrice,
        quantity: 1
    };

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingProductIndex = cart.findIndex(item => item.id === productId);
    if (existingProductIndex > -1) {
        cart[existingProductIndex].quantity++;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${productTitle} has been added to the cart.`);
}

// Panggil fungsi
ambilData();

