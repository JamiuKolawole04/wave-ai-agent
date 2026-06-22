import { generateText, UIMessage } from "ai";

import { myProvider } from "@/lib/ai/providers";
import { PLAN_ENUM } from "@/lib/constants";
import prisma from "@/lib/prisma";

export async function generateTitleForUserMessage({
  message,
}: {
  message: UIMessage;
}) {
  try {
    const { text } = await generateText({
      model: myProvider.languageModel("title-model"),
      system: `\n
    - you will generate a short title based on the first message a user begins a conversation with
    - ensure it is not more than 80 characters long
    - the title should be a summary of the user's message
    - do not use quotes or colons`,
      prompt: JSON.stringify(message),
    });
    return text;
  } catch (error) {
    console.log("Tile ai error", error);
    return "Untitled";
  }
}

export async function createDefaultSubscription(
  userId: string,
  stripeCustomerId: string,
) {
  try {
    const existingSubscription = await prisma.subscription.findFirst({
      where: {
        referenceId: userId,
      },
    });
    if (existingSubscription) {
      return {
        success: true,
        subscription: existingSubscription,
      };
    }

    const subscription = await prisma.subscription.create({
      data: {
        referenceId: userId,
        plan: PLAN_ENUM.FREE,
        stripeCustomerId: stripeCustomerId,
        status: "active",
      },
    });

    return { success: true, subscription };
  } catch (error) {
    console.log(error);
    return {
      success: false,
      error: "Failed to create subscription",
    };
  }
}
