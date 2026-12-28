# QA-17: PayPal as a payment option (via Stripe)

- **Status:** `blocked` (waiting on the Stripe Dashboard eligibility check)
- **Priority:** P2 (client: "not urgent")
- **Depends on:** -
- **Branch:** `feature/qa-17-paypal`

## Client request

> Add PayPal as a way to pay (not urgent)

## Current state

- One payment provider: Stripe (`libs/payments/src/active-provider.ts`), with the Payment Element
  on the web (`libs/ui/src/payments/StripePaymentFields.tsx`).
- Monthly class plans are Stripe subscriptions billed to a saved card.

## Decisions

- **Try Stripe first.** If the studio's Stripe account can enable PayPal as a payment method, turn
  it on and let the Payment Element offer it. One-time payments only, at least initially. Monthly
  subscriptions stay card-only unless Stripe supports PayPal for recurring on this account.
- **Only if Stripe can't**, fall back to a native PayPal provider behind the existing
  `PaymentProvider` contract. That's a much larger, separately estimated scope, so stop and
  re-plan before starting it.

## Implementation steps

- [ ] **Eligibility check (developer/client):** Stripe Dashboard → Settings → Payment methods →
      look for PayPal. Record the result (available? one-time only? recurring?) under
      "Findings".
- [ ] If available: enable it in the Dashboard. Confirm how the PaymentIntent is created in
      `libs/payments/src/providers/stripe/` (automatic payment methods vs. an explicit
      `payment_method_types` list) and allow PayPal for one-time intents.
- [ ] Carts with a monthly plan: restrict to card (pass the method list explicitly for
      subscription setups) and show a short note: "PayPal is available for one-time payments."
- [ ] Handle redirect-based confirmation (PayPal redirects away and back). Make sure the
      `return_url` lands on the order page and `confirmOrderPayment` / the webhook completes the
      order. This is the existing `requires_action` path; verify it.
- [ ] Refund path: confirm Stripe refunds work for PayPal charges, and note it in the QA-16
      runbook.
- [ ] Test in Stripe test mode with PayPal test flows.

## Findings

**2026-11-25, from Stripe's docs (still needs the Dashboard check):**

- Stripe's support article "PayPal payment method availability" lists PayPal only for Stripe
  businesses based in the EU (except Hungary), Liechtenstein, Norway, the UK and Switzerland.
  The **US is not on the list**, so a US-based studio account most likely **can't** turn PayPal on
  through Stripe.
- For eligible accounts, recurring PayPal payments are supported, though some accounts need
  approval first.
- Stripe's other route for accounts outside those countries is a *PayPal custom payment method*.
  Stripe only shows that as a button; the payment itself runs through the studio's own PayPal
  account. That's effectively the native-PayPal fallback in "Decisions", so it needs its own
  estimate.

**Still to do:** open Stripe Dashboard → Settings → Payment methods on the studio's live account
and confirm whether PayPal is offered. If it isn't, this ticket stops here per "Decisions"
(re-plan a native PayPal provider, or close it).

**Code notes for when it goes ahead (checked 2026-11-25):**

- `charge()` in `libs/payments/src/providers/stripe/stripe-payment.provider.ts` passes an explicit
  `payment_method_types: ['card']`, and it must match the Payment Element's `paymentMethodTypes` in
  `libs/ui/src/payments/StripePaymentFields.tsx`. Allowing PayPal for one-time carts means
  changing both together, based on whether the cart has a monthly plan.
- Today nothing sends a `return_url`. Cards finish in the page (3-D Secure via `requires_action`),
  but PayPal redirects away from the site, so the redirect step is new work, not just a check of
  the existing path.

**Note for the client response:** PayPal through Stripe looks to be offered only to businesses in
Europe and the UK, so we're checking the studio's Stripe account to confirm. If it isn't
available, adding PayPal would mean connecting a separate PayPal account. That's a bigger job,
and we'd quote it separately. Card payments, including Apple Pay and Google Pay where enabled,
are unaffected.

## Acceptance criteria

- [ ] PayPal shows as an option at checkout for carts without monthly plans, and a successful
      PayPal payment marks the order paid and creates registrations exactly like a card.
- [ ] Carts with a monthly plan only offer card.
- [ ] Type-check passes for `payments`, `ecommerce`, `apps/web`.
