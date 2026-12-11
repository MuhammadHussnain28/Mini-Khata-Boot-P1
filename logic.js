function createKhata(savedData) {
  const state = { customers: {} };

  if (savedData && typeof savedData === "object" && savedData.customers && typeof savedData.customers === "object" && !Array.isArray(savedData.customers)) {
    Object.keys(savedData.customers).forEach(function (phone) {
      const c = savedData.customers[phone];
      if (c && typeof c === "object" && typeof c.name === "string" && typeof c.phone === "string" && Number.isInteger(c.limit) && c.limit > 0) {
        state.customers[c.phone] = {
          name: c.name,
          phone: c.phone,
          limit: c.limit,
          udhaar: Array.isArray(c.udhaar) ? c.udhaar.map(function (item) { return { amount: item.amount, date: item.date }; }) : [],
          payments: Array.isArray(c.payments) ? c.payments.map(function (item) { return { amount: item.amount, date: item.date }; }) : []
        };
      }
    });
  }

  function addCustomer(customer) {
    if (!customer || typeof customer !== "object") {
      return { ok: false, error: "Customer details are required." };
    }

    const name = typeof customer.name === "string" ? customer.name.trim() : "";
    if (!name) {
      return { ok: false, error: "Customer name is required." };
    }

    const phone = typeof customer.phone === "string" ? customer.phone.trim() : "";
    if (!phone) {
      return { ok: false, error: "Phone number is required." };
    }

    if (state.customers[phone]) {
      return { ok: false, error: "A customer with this phone number already exists." };
    }

    if (!Number.isInteger(customer.limit) || customer.limit <= 0) {
      return { ok: false, error: "Udhaar limit must be a whole number above 0." };
    }

    state.customers[phone] = {
      name: name,
      phone: phone,
      limit: customer.limit,
      udhaar: [],
      payments: []
    };

    return { ok: true };
  }

  function getBalance(phone) {
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    const customer = state.customers[cleanPhone];
    if (!customer) {
      return 0;
    }

    const totalUdhaar = customer.udhaar.reduce(function (sum, item) {
      return sum + item.amount;
    }, 0);
    const totalPayments = customer.payments.reduce(function (sum, item) {
      return sum + item.amount;
    }, 0);

    return totalUdhaar - totalPayments;
  }

  function addUdhaar(phone, amount, date) {
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    const customer = state.customers[cleanPhone];
    if (!customer) {
      return { ok: false, error: "Customer not found." };
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Udhaar amount must be a whole number above 0." };
    }

    const cleanDate = typeof date === "string" ? date.trim() : "";
    if (!cleanDate) {
      return { ok: false, error: "Date is required." };
    }

    if (getBalance(cleanPhone) + amount > customer.limit) {
      return { ok: false, error: "Udhaar exceeds the customer's limit." };
    }

    customer.udhaar.push({ amount: amount, date: cleanDate });
    return { ok: true };
  }

  function addPayment(phone, amount, date) {
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";
    const customer = state.customers[cleanPhone];
    if (!customer) {
      return { ok: false, error: "Customer not found." };
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      return { ok: false, error: "Payment amount must be a whole number above 0." };
    }

    const cleanDate = typeof date === "string" ? date.trim() : "";
    if (!cleanDate) {
      return { ok: false, error: "Date is required." };
    }

    if (amount > getBalance(cleanPhone)) {
      return { ok: false, error: "Payment cannot be more than the current balance." };
    }

    customer.payments.push({ amount: amount, date: cleanDate });
    return { ok: true };
  }

  function getData() {
    return JSON.parse(JSON.stringify(state));
  }

  return {
    addCustomer: addCustomer,
    addUdhaar: addUdhaar,
    addPayment: addPayment,
    getBalance: getBalance,
    getData: getData
  };
}
