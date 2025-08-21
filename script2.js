 const params = new URLSearchParams(window.location.search);
    const productId = params.get('id');
    

    const productContainer = document.getElementById('product-detail');

      fetch(`https://fakestoreapi.com/products/${productId}`)
      .then(res => res.json())
      .then(product => {
        productContainer.innerHTML = `
          <div class="flex flex-col md:flex-row gap-6">
            <img src="${product.image}" alt="${product.title}" class="w-1/2 h-auto object-contain">
            <div>
              <h2 class="text-3xl font-bold mb-4">${product.title}</h2>
              <p class="text-gray-700 mb-4">${product.description}</p>
              <p class="text-xl text-blue-600 font-semibold mb-2">$${product.price}</p>
              <div class="mb-4 text-yellow-400">
                ${'★'.repeat(Math.round(product.rating.rate))}${'☆'.repeat(5 - Math.round(product.rating.rate))} 
                <span class="text-sm text-gray-500">(${product.rating.count} reviews)</span>
              </div>
              <button id="kontol" class="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
                Add to Cart
              </button>
            </div>
          </div>
        `;
    
      })
      .catch(err => {
        productContainer.innerHTML = `<p class="text-red-500">Error loading product details.</p>`;
        console.error(err);
        

      });

    document.addEventListener("DOMcontentLoaded", () => {
        const keranjang = document.getElementById("kontol");
        const cartlist = document.getElementById("valir");

        if (keranjang) {
            keranjang.addEventListener("click", () => {
                if (produkDetail) {
                    let cart = JSON.parse(localStorage.getItem("cart")) || [];
                    cart.push(produkDetail);
                    localStorage.setItem("cart", JSON.stringify(cart));
                    window.location.href = "keranjang.html"
                }
            });
        }

    if (cartlist) {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];
        let total = 0;
        cart.foreach((item, index) => {
            const li = document.createElement("li");
            li.innerHTML = `
            <div class="space-y-5 p-5 border-b border-3 border-gray-300">
            <img src="${item.image}" class="w-20 h-auto inline">
            ${item.title} - ${item.price}
            <button class="ml-2 px-2 py-1 bg-red-400 text-white rounded delete-btn" data-index="${index}">Delete</button>
            </div>
            `;
            cartlist.appendChild(li);
            total += item.price;
        });

        const cekot = document.createElement("button");
        cekot.textContent = "mantap"
        cekot.className = "mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 m-10";
        cartlist.appendChild(cekot);

        cekot.addEventListener("click", function(){
            if (cart.lenght === 0){
                alert("Keranjang kosong");
                return
            }
            localStorage.removeItem("cart");
            alert("cekot berhasil");
            location.reload();
        });

        cartlist.addEventListener("click", function(e) {
            if (e.target.classList.contains("delete-btn")) {
                const idx = e.target.getAttribute("data-index");
                cart.splice(idx, 1);
                localStorage.setItem("cart", JSON.stringify(cart));
                location.reload();
            }
        })
    }
    });
      