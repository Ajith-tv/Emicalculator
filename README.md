# Loan EMI Calculator

A small React app for estimating a loan’s monthly payment (EMI) and total interest. Built for the Credit Samadhaan frontend assessment with React, TypeScript, Vite, Tailwind CSS, and HeroUI.

## Run locally

Use Node.js 22.12 or later. From the project folder, run:

```bash
npm ci
npm run dev
```

Open the local URL printed in the terminal. To check the production build, run `npm run build`.

## How it works

1. Enter the loan amount in rupees, the annual interest rate in percent, and the tenure in months.
2. Click **Calculate EMI** to see the monthly payment, total interest, and total repayment.

The amount must be greater than zero, the rate can be zero or higher, and the tenure must be a positive whole number. The calculator uses the standard fixed-rate EMI formula. At 0% interest, it divides the loan amount evenly across the months. The estimate does not include fees.

**Example:** ₹1,00,000 at 12% for 12 months gives an estimated monthly EMI of **₹8,884.88** and total interest of **₹6,618.55**.
