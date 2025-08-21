const biji = new URLSearchParams(window.location.search);
 const produkId = biji.get("id");
 let produkDetail = null;

 async function detail() {
  try {
    const response = await fetch(`https://fakestoreapi.com/products/${produkId}`);
    const produk = await response.json();
    produkDetail = produk;
    const detailCount = document.getElementById("product-detail");
    detailCount.className = "";
    detailCount.innerHTML = `
      <div>
        <img src="${produk.image}" alt="${produk.title}" style="width:150px;">
        <h2>${produk.title}</h2>
        <p>${produk.description}</p>
        <p>Harga: $${produk.price}</p>
      </div>
    `;
  } catch (err) {
    console.error(err);
  }
}

document.addEventListener("DOMContentLoaded", () => { // perbaiki penulisan event
  detail(); // panggil fungsi detail di sini

  const keranjang = document.getElementById("xavier");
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
    cart.forEach((item, index) => { // perbaiki foreach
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
    cekot.className = "mt-4 px-4 py-2 bg-cyan-300 text-white rounded hover:bg-blue-700 m-10";
    cartlist.appendChild(cekot);

    cekot.addEventListener("click", function(){
      if (cart.length === 0){ // perbaiki length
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
