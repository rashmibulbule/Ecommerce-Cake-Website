window.addEventListener('DOMContentLoaded', () => {
  const p = new URLSearchParams(location.search);
  const req = ['title', 'price', 'qty'];
  if (!req.every(k => p.has(k))) {
    alert('Missing product details—returning.');
    return window.location.href = 'order.html?' + location.search.slice(1);
  }
  document.getElementById('back-link').href = 'order.html?' + location.search.slice(1);

  document.getElementById('checkoutForm').onsubmit = e => {
    e.preventDefault();
    const name = document.getElementById('cust-name').value.trim();
    const phone = document.getElementById('cust-phone').value.trim();
    const address = document.getElementById('cust-address').value.trim();
    if (!name || !phone || !address) return alert('All fields required');

    p.set('name', name);
    p.set('phone', phone);
    p.set('address', address);
    location.href = 'summary.html?' + p.toString();
  };
});


