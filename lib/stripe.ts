import Stripe from "stripe";

const stripeSecretKey = String(process.env.STRIPE_SECRET_KEY);

export const stripeClient = new Stripe(stripeSecretKey, {
  apiVersion: "2025-08-27.basil", // Latest API version as of Stripe SDK v22.0.0
});
