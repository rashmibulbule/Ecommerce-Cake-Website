// order.js
window.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const title = params.get('title') || 'Product';
  const img = params.get('img') || '';
  const desc = params.get('desc') || '';
  const unitPrice = Number(params.get('price')) || 0;

  document.getElementById('detail-title').textContent = title;
  const imgEl = document.getElementById('detail-img');
  imgEl.src = img;
  imgEl.alt = title;
  document.getElementById('detail-desc').textContent = desc;
  document.getElementById('detail-price').textContent = `₹${unitPrice}`;

  document.getElementById('buy-btn').addEventListener('click', () => {
    const qty = parseInt(document.getElementById('detail-qty').value, 10) || 1;
    const params2 = new URLSearchParams({ title, img, desc, price: unitPrice, qty });
    window.location.href = `checkout.html?${params2.toString()}`;
  });
});



