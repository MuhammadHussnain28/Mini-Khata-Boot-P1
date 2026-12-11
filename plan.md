# plan.md: HOW we will build it

## Files
- `logic.js`: Pure business rules only (`createKhata`). Does not touch the DOM or `localStorage`.
- `ui.js`: Handles form/button events, displays customer balances and error/success messages, and loads/saves data with `localStorage`.
- `index.html`: Simple HTML page with CSS, 3 forms (Add Customer, Add Udhaar, Add Payment), a message area, and a customer list. Loads `logic.js` and `ui.js` using normal `<script>` tags.
- `tests.html` and `tests.js`: Runs automated tests T1 to T8 against `logic.js`.

## Data
- Saved in `localStorage` under one key (`"mini-khata-data"`) as JSON from `getData()`.
- Structure:
  - `customers`: an object keyed by `phone`, where each customer has `{ name, phone, limit, udhaar: [{ amount, date }], payments: [{ amount, date }] }`.

## Functions
- `createKhata(savedData)` (R7): Loads `savedData` if valid (or starts empty) and returns the khata API object.
- `addCustomer({ name, phone, limit })` (R1, R6): Validates name, unique phone, and whole-rupee `limit > 0`, then stores the customer.
- `addUdhaar(phone, amount, date)` (R2, R3, R4, R6): Checks customer exists, `amount` is a whole number `> 0`, date is present, and `balance + amount <= limit`, then records udhaar.
- `addPayment(phone, amount, date)` (R2, R3, R5, R6): Checks customer exists, `amount` is a whole number `> 0`, date is present, and `amount <= balance`, then records payment.
- `getBalance(phone)` (R3): Returns `sum(udhaar) - sum(payments)` for the given customer (or `0` if not found).
- `getData()` (R7): Returns a plain copy of the state ready to save in `localStorage`.

## How we will test
- Open `tests.html` in a browser and confirm all 8 tests (T1 to T8) are green (PASS).
- Test `index.html` by hand: add customers, add udhaar (including exact limit and over-limit refusal), add payment (including over-balance refusal), and refresh the page to confirm data persists (R7).
