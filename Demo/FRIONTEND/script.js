const API = window.location.host.includes("5000") ? "/api/products" : "http://localhost:5000/api/products";

async function fetchProducts() {
  const res = await fetch(API);
  const data = await res.json();

  const container = document.getElementById("products");
  container.innerHTML = "";

  data.forEach(p => {
    container.innerHTML += `
      <div class="card">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <img src="${p.image}" width="100"/>
      </div>
    `;
  });
}

async function addProduct() {
  const name = document.getElementById("name").value;
  const price = Number(document.getElementById("price").value);
  const image = document.getElementById("image").value;

  if (!name || !price || !image) {
    alert("Please fill in all fields.");
    return;
  }

  await fetch(API, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ name, price, image })
  });

  document.getElementById("name").value = "";
  document.getElementById("price").value = "";
  document.getElementById("image").value = "";

  fetchProducts();
}

fetchProducts();
