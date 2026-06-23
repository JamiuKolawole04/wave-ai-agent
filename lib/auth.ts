import { betterAuth, type BetterAuthPlugin } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { openAPI, bearer } from "better-auth/plugins";
import { stripe } from "@better-auth/stripe";

import { stripeClient } from "./stripe";

import prisma from "./prisma";
import { PLANS } from "./constants";
import { createDefaultSubscription } from "@/app/actions/action";

export const auth = betterAuth({
  database: prismaAdapter(prisma, {
    provider: "postgresql",
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 4,
  },
  plugins: [
    openAPI(),
    bearer(),
    stripe({
      stripeClient,
      stripeWebhookSecret: process.env.STRIPE_WEBHOOK_SECRET!,
      createCustomerOnSignUp: true,
      onCustomerCreate: async ({ stripeCustomer, user: { id } }) => {
        const userId = id;
        const stripeCustomerId = stripeCustomer.id;
        await createDefaultSubscription(userId, stripeCustomerId);
      },
      subscription: {
        enabled: true,
        plans: PLANS,
      },
    }) as unknown as BetterAuthPlugin,
  ],
});
