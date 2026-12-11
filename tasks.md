# tasks.md: small steps in order

- [ ] Task 1 (R1, R6, R7): Implement `createKhata(savedData)`, `getData()`, and `addCustomer({ name, phone, limit })` in `logic.js` with full validation. Check: Open `tests.html` and confirm T3 passes.
- [ ] Task 2 (R2, R3, R4, R6): Implement `getBalance(phone)` and `addUdhaar(phone, amount, date)` in `logic.js`. Check: Open `tests.html` and confirm T1, T4, T5, T6, and T8 pass.
- [ ] Task 3 (R2, R3, R5, R6): Implement `addPayment(phone, amount, date)` in `logic.js`. Check: Open `tests.html` and confirm all 8 tests (T1 to T8) pass.
- [ ] Task 4 (R1, R2, R3, R4, R5): Build `index.html` with simple CSS, forms for Add Customer, Add Udhaar, and Add Payment, a message box, and a customer balances table/list. Check: Open `index.html` in the browser and verify all forms and sections appear cleanly.
- [ ] Task 5 (R1, R2, R3, R4, R5, R6): Create `ui.js` to connect the forms to `createKhata`, render customer balances, and show clear error/success messages. Check: Test adding a customer, udhaar, payment, and an invalid action by hand in `index.html`.
- [ ] Task 6 (R7): Add `localStorage` load on page open and save after every accepted action in `ui.js`. Check: Add data in `index.html`, refresh the page, and confirm the customers and balances are still there.
