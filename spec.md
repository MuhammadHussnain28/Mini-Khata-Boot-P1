# spec.md: WHAT we are building

## Goal
A simple web page for a small shopkeeper in Karachi to track customer udhaar (credit) and payments, replacing a paper khata so balances are always accurate.

## Features
- Add a customer (name, phone, udhaar limit)
- Add udhaar for a customer
- Receive a payment from a customer
- Show every customer with their current balance

## Rules
- R1: A customer needs a non-empty name, a non-empty phone number, and an udhaar limit (whole rupees, above 0). Two customers cannot have the same phone number.
- R2: Udhaar and payment amounts are whole rupees, more than 0.
- R3: Balance = all udhaar minus all payments. Each customer has a separate balance.
- R4: New udhaar cannot take the balance above the limit. Exactly at the limit is allowed.
- R5: A payment cannot be more than the balance.
- R6: If something is refused, nothing changes and the page shows a clear error message.
- R7: The data is still there after refreshing the page.

## Edge cases
- Empty or whitespace-only name or phone, or invalid/decimal/non-positive limit: refuse with a clear message and change nothing (R1, R6).
- Duplicate phone number (ignoring extra spaces around it): refuse with a clear message (R1, R6).
- Udhaar or payment amount is 0, negative, decimal, or not a number: refuse with a clear message (R2, R6).
- Udhaar or payment for a phone number that does not exist, or missing date: refuse with a clear message (R6).
- Udhaar that pushes balance above limit, or payment greater than current balance: refuse with a clear message and keep balance unchanged (R4, R5, R6).
- Empty or corrupted `localStorage` data: start cleanly with an empty khata instead of crashing (R7).

## Not included
- Login
- Online payment
- SMS
- Deleting or editing customers
- External libraries or frameworks

## Change log
- Version 1: first version
