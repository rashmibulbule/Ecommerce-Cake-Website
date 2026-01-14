window.addEventListener('DOMContentLoaded', () => {
  const p = new URLSearchParams(location.search);
  const data = {
    name: p.get('name'),
    phone: p.get('phone'),
    address: p.get('address'),
    title: p.get('title'),
    qty: p.get('qty'),
    price: p.get('price'),
  };
  const cont = document.getElementById('summaryContent');
  if (!data.name || !data.title) {
    cont.textContent = 'Oops—missing info. Start again.';
    return;
  }

  const total = (Number(data.price) * Number(data.qty)).toFixed(2);
  cont.innerHTML = `
    <ul>
      <li><strong>Name:</strong> ${data.name}</li>
      <li><strong>Phone:</strong> ${data.phone}</li>
      <li><strong>Address:</strong> ${data.address}</li>
      <li><strong>Product:</strong> ${data.title}</li>
      <li><strong>Quantity:</strong> ${data.qty}</li>
      <li><strong>Total Cost:</strong> ₹${total}</li>
    </ul>`;
});

