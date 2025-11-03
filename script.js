// script.js — handles modal, search/filter and mobile-money simulation
(function () {
  const modal = document.getElementById('orderModal');
  const closeModalBtn = document.getElementById('closeModal');
  const bookTitleInput = document.getElementById('bookTitle');
  const priceInput = document.getElementById('price');
  const orderForm = document.getElementById('orderForm');
  const paymentStep = document.getElementById('paymentStep');
  const amountToSend = document.getElementById('amountToSend');
  const iPaidBtn = document.getElementById('iPaidBtn');
  const cancelPayment = document.getElementById('cancelPayment');
  const successMsg = document.getElementById('successMsg');

  // Open modal when buy clicked (event delegation)
  document.body.addEventListener('click', function (e) {
    const btn = e.target.closest('.buy-btn');
    if (!btn) return;
    const title = btn.dataset.title;
    const price = btn.dataset.price;
    openOrderForm(title, price);
  });

  // Close handlers
  closeModalBtn.addEventListener('click', closeOrderForm);
  window.addEventListener('click', function (e) { if (e.target === modal) closeOrderForm(); });
  window.addEventListener('keydown', function (e) { if (e.key === 'Escape' && modal.classList.contains('show')) closeOrderForm(); });

  function openOrderForm(title, price) {
    bookTitleInput.value = title || '';
    priceInput.value = price || '';
    paymentStep.classList.add('hidden');
    successMsg.classList.add('hidden');
    modal.classList.add('show');
  }

  function closeOrderForm() {
    modal.classList.remove('show');
    orderForm.reset();
    paymentStep.classList.add('hidden');
    successMsg.classList.add('hidden');
  }

  orderForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const payment = document.getElementById('payment').value;
    const price = priceInput.value;

    if (!name || !phone || !payment) {
      alert('Please fill in name, phone and select payment method before continuing.');
      return;
    }

    amountToSend.textContent = '₵' + price;
    paymentStep.classList.remove('hidden');
    successMsg.classList.add('hidden');
    document.querySelector('.modal-content').scrollTop = 0;
  });

  iPaidBtn.addEventListener('click', function () {
    iPaidBtn.disabled = true;
    iPaidBtn.textContent = 'Checking payment...';
    setTimeout(() => {
      successMsg.classList.remove('hidden');
      successMsg.textContent = '✅ Payment Successful! Thank you — your order will be prepared and delivered.';
      paymentStep.classList.add('hidden');
      iPaidBtn.disabled = false;
      iPaidBtn.textContent = 'I Paid';
      orderForm.reset();
      setTimeout(closeOrderForm, 2000);
    }, 1400);
  });

  cancelPayment.addEventListener('click', function () {
    paymentStep.classList.add('hidden');
  });

  // Search & filter
  const searchInput = document.getElementById('searchInput');
  const categoryFilter = document.getElementById('categoryFilter');

  function filterPerfumes() {
    const q = searchInput.value.trim().toLowerCase();
    const category = categoryFilter.value;
    const products = document.querySelectorAll('.product');
    products.forEach(product => {
      const title = (product.dataset.title || '').toLowerCase();
      const cat = product.dataset.category;
      const matchesQ = title.includes(q);
      const matchesCat = category === 'all' || cat === category;
      product.style.display = (matchesQ && matchesCat) ? '' : 'none';
    });
  }

  searchInput.addEventListener('input', filterPerfumes);
  categoryFilter.addEventListener('change', filterPerfumes);
  filterPerfumes();

})();
