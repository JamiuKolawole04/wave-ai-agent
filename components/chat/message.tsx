import { UIMessage } from "ai";
import { memo } from "react";
import { Message } from "../ai-elements/message";

interface Props {
  message: UIMessage;
  isLoading: boolean;
}

export const PreviewMessage = memo(({}: Readonly<Props>) => {
  return <Message></Message>;
});

PreviewMessage.displayName = "PreviewMessage";
