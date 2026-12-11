(function () {
  const STORAGE_KEY = "mini-khata-data";

  function loadSavedData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : undefined;
    } catch (e) {
      return undefined;
    }
  }

  const khata = createKhata(loadSavedData());

  const messageEl = document.getElementById("message");
  const addCustomerForm = document.getElementById("add-customer-form");
  const addUdhaarForm = document.getElementById("add-udhaar-form");
  const addPaymentForm = document.getElementById("add-payment-form");

  const udhaarSelect = document.getElementById("udhaar-phone");
  const paymentSelect = document.getElementById("payment-phone");
  const emptyStateEl = document.getElementById("empty-state");
  const customersTable = document.getElementById("customers-table");
  const customersBody = document.getElementById("customers-body");

  const today = new Date().toISOString().slice(0, 10);
  document.getElementById("udhaar-date").value = today;
  document.getElementById("payment-date").value = today;

  function saveData() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(khata.getData()));
    } catch (e) {
      showMessage("Could not save data to localStorage.", true);
    }
  }

  function showMessage(text, isError) {
    messageEl.textContent = text;
    messageEl.className = "message " + (isError ? "error" : "success");
  }

  function populateCustomerSelect(selectEl, customers) {
    const previous = selectEl.value;
    selectEl.innerHTML = "";

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = "-- Select customer --";
    selectEl.appendChild(placeholder);

    customers.forEach(function (c) {
      const option = document.createElement("option");
      option.value = c.phone;
      option.textContent = c.name + " (" + c.phone + ")";
      selectEl.appendChild(option);
    });

    if (customers.some(function (c) { return c.phone === previous; })) {
      selectEl.value = previous;
    }
  }

  function render() {
    const customers = Object.values(khata.getData().customers);

    populateCustomerSelect(udhaarSelect, customers);
    populateCustomerSelect(paymentSelect, customers);

    customersBody.innerHTML = "";

    if (customers.length === 0) {
      emptyStateEl.style.display = "block";
      customersTable.style.display = "none";
      return;
    }

    emptyStateEl.style.display = "none";
    customersTable.style.display = "table";

    customers.forEach(function (c) {
      const row = document.createElement("tr");

      const nameCell = document.createElement("td");
      nameCell.textContent = c.name;

      const phoneCell = document.createElement("td");
      phoneCell.textContent = c.phone;

      const limitCell = document.createElement("td");
      limitCell.className = "num";
      limitCell.textContent = c.limit;

      const balanceCell = document.createElement("td");
      balanceCell.className = "num";
      balanceCell.textContent = khata.getBalance(c.phone);

      row.appendChild(nameCell);
      row.appendChild(phoneCell);
      row.appendChild(limitCell);
      row.appendChild(balanceCell);
      customersBody.appendChild(row);
    });
  }

  addCustomerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("customer-name").value;
    const phone = document.getElementById("customer-phone").value;
    const limit = Number(document.getElementById("customer-limit").value);

    const result = khata.addCustomer({ name: name, phone: phone, limit: limit });
    if (!result.ok) {
      showMessage(result.error, true);
      return;
    }

    saveData();
    render();
    addCustomerForm.reset();
    showMessage("Customer added.", false);
  });

  addUdhaarForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const phone = udhaarSelect.value;
    const amount = Number(document.getElementById("udhaar-amount").value);
    const date = document.getElementById("udhaar-date").value;

    const result = khata.addUdhaar(phone, amount, date);
    if (!result.ok) {
      showMessage(result.error, true);
      return;
    }

    saveData();
    render();
    document.getElementById("udhaar-amount").value = "";
    showMessage("Udhaar added.", false);
  });

  addPaymentForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const phone = paymentSelect.value;
    const amount = Number(document.getElementById("payment-amount").value);
    const date = document.getElementById("payment-date").value;

    const result = khata.addPayment(phone, amount, date);
    if (!result.ok) {
      showMessage(result.error, true);
      return;
    }

    saveData();
    render();
    document.getElementById("payment-amount").value = "";
    showMessage("Payment recorded.", false);
  });

  render();
})();
