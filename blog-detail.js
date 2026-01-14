// blog-detail.js
document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(location.search);
  const id = params.get('id');
  const blogs = {
    confetti: {
      title: 'Whipped Vanilla Confetti Delight Cupcakes',
      img: 'images/blog-img1.png',
      content: `
        <p>Light, fluffy vanilla cupcakes topped with rich whipped buttercream and colorful confetti sprinkles...</p>
        <p>Crafted with the finest ingredients to bring smiles and delicious memories to any occasion.</p>
      `
    },
    autumn: {
      title: 'Autumn Orchard Caramel Cake',
      img: 'images/blog-img2.png',
      content: `
        <p>Inspired by the warmth of fall—layered vanilla sponge, buttercream, silky caramel glaze...</p>
        <p>Every slice captures the comforting flavors of an autumn harvest.</p>
      `
    },
    espresso: {
      title: 'Espresso Cream Delight',
      img: 'images/blog-img3.png',
      content: `
        <p>Awaken your senses with fluffy vanilla sponge infused with coffee essence and wrapped in luscious espresso buttercream.</p>
        <p>Ideal for coffee lovers and elegant gatherings alike.</p>
      `
    }
  };

  const blog = blogs[id];
  const container = document.getElementById('detailContent');

  if (!blog) {
    container.innerHTML = '<p>Sorry, blog not found.</p>';
    return;
  }

  container.innerHTML = `
    <section class="product-detail">
      <div class="detail-box">
        <img src="${blog.img}" alt="${blog.title}">
        <div class="detail-content">
          <h2>${blog.title}</h2>
          ${blog.content}
        </div>
      </div>
    </section>
  `;
});
