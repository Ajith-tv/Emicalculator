import { useState, type FormEvent } from "react"
import { Button, Form, InputGroup, Label, TextField } from "@heroui/react"

const currency = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
})

type Result = {
  emi: number
  interest: number
  total: number
}

export default function App() {
  const [result, setResult] = useState<Result | null>(null)
  const [error, setError] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const data = new FormData(event.currentTarget)
    const amountText = String(data.get("amount") ?? "").trim()
    const rateText = String(data.get("rate") ?? "").trim()
    const tenureText = String(data.get("tenure") ?? "").trim()

    const amount = Number(amountText)
    const annualRate = Number(rateText)
    const months = Number(tenureText)

    if (
      !amountText || !rateText || !tenureText ||
      !Number.isFinite(amount) || amount <= 0 ||
      !Number.isFinite(annualRate) || annualRate < 0 ||
      !Number.isSafeInteger(months) || months < 1
    ) {
      setResult(null)
      setError("Enter a positive loan amount, a rate of 0% or more, and a whole number of months.")
      return
    }

    // Convert the annual percentage to a monthly decimal: 12% → 0.01.
    const monthlyRate = annualRate / 1200
    const emi = monthlyRate === 0
      ? amount / months
      : amount * (monthlyRate / (1 - (1 + monthlyRate) ** -months))

    const total = emi * months
    if (!Number.isFinite(total)) {
      setResult(null)
      setError("These values are too large or too small to calculate. Try different values.")
      return
    }

    setResult({ emi, total, interest: Math.max(0, total - amount) })
    setError("")
  }

  return (
    <main className="min-h-screen w-full bg-white p-6 text-slate-950 lg:p-16">
      <h1 className="text-4xl font-bold tracking-tight lg:text-7xl">
        Loan EMI calculator
      </h1>
      <p className="mt-2 text-lg text-slate-600 lg:text-2xl">
        Estimate your monthly payment and total interest.
      </p>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
        <section className="min-w-0 rounded-3xl border border-slate-200 p-6 lg:p-10">
          <h2 className="text-2xl font-semibold">Loan details</h2>

          <Form className="mt-6 space-y-5" onSubmit={handleSubmit}>
            <TextField name="amount" type="number" fullWidth>
              <Label>Loan amount (₹)</Label>
              <InputGroup className="h-14 w-full">
                <InputGroup.Prefix aria-hidden="true">₹</InputGroup.Prefix>
                <InputGroup.Input step="any" placeholder="100000" className="text-base" />
              </InputGroup>
            </TextField>

            <TextField name="rate" type="number" fullWidth>
              <Label>Annual interest rate (%)</Label>
              <InputGroup className="h-14 w-full">
                <InputGroup.Input step="any" placeholder="12" className="text-base" />
                <InputGroup.Suffix aria-hidden="true">%</InputGroup.Suffix>
              </InputGroup>
            </TextField>

            <TextField name="tenure" type="number" fullWidth>
              <Label>Loan tenure (months)</Label>
              <InputGroup className="h-14 w-full">
                <InputGroup.Input step="any" placeholder="12" className="text-base" />
                <InputGroup.Suffix aria-hidden="true">months</InputGroup.Suffix>
              </InputGroup>
            </TextField>

            {error && <p role="alert" className="text-sm text-red-700">{error}</p>}

            <Button
              type="submit"
              size="lg"
              className="h-[60px] w-full rounded-xl bg-[#BAFF3C] text-lg font-semibold text-slate-950"
            >
              Calculate EMI
            </Button>
          </Form>
        </section>

        <section
          aria-live="polite"
          aria-atomic="true"
          className="min-w-0 rounded-3xl bg-[#F2F3F3] p-6 lg:p-10"
        >
          <h2 className="text-2xl font-semibold">Monthly EMI</h2>
          <p className="mt-4 break-words text-4xl font-bold tracking-tight tabular-nums lg:text-5xl">
            {result ? currency.format(result.emi) : "₹ —"}
          </p>

          <dl className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
            <div className="flex justify-between gap-4 py-4">
              <dt className="text-slate-600">Total interest</dt>
              <dd className="text-right font-semibold tabular-nums">
                {result ? currency.format(result.interest) : "₹ —"}
              </dd>
            </div>
            <div className="flex justify-between gap-4 py-4">
              <dt className="text-slate-600">Total repayment</dt>
              <dd className="text-right font-semibold tabular-nums">
                {result ? currency.format(result.total) : "₹ —"}
              </dd>
            </div>
          </dl>
        </section>
      </div>
    </main>
  )
}