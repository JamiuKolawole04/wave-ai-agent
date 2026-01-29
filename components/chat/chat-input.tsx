/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, JSX, SetStateAction, useCallback } from "react";
import { UseChatHelpers } from "@ai-sdk/react";
import { ChatStatus, UIMessage } from "ai";

import {
  PromptInput,
  PromptInputBody,
  PromptInputFooter,
  PromptInputSelect,
  PromptInputSelectContent,
  PromptInputSelectItem,
  PromptInputSelectTrigger,
  PromptInputSelectValue,
  PromptInputTextarea,
  PromptInputTools,
} from "../ai-elements/prompt-input";
import { cn } from "@/lib/utils";
import { MODEL_OPTIONS } from "@/lib/ai/models";

type Props = {
  chatId: string;
  input: string;
  className?: string;
  hasReachedLimit?: boolean;

  setInput: Dispatch<SetStateAction<string>>;
  status: ChatStatus;
  messages: Array<UIMessage>;
  setMessages?: UseChatHelpers<UIMessage>["setMessage"];
  sendMessage: UseChatHelpers<UIMessage>["sendMessage"];
  initialModelId: string;
  disabled?: boolean;
  stop: () => void;
};

export const ChatInput = ({
  chatId,
  input,
  initialModelId,
  status,
  className,
  setInput,
  setMessages,
  sendMessage,
  disabled,
  hasReachedLimit,
  stop,
}: Readonly<Props>): JSX.Element => {
  const selectedModelId = initialModelId;

  const handleInput = (e: any) => {
    const newValue = e.target.value;
    setInput(newValue);
  };

  const handleSelect = () => {};

  const onSubmit = useCallback(() => {
    console.log("submitted");
  }, []);

  const placeholder = "Ask, search or create note...";

  return (
    <PromptInput
      className={cn(
        `relative bg-white dark:bg-[#242628] ring-border shadow-md dark:shadow-black/5 rounded-3xl! divide-y-0! pb-2`,
        className && className,
      )}
      onSubmit={onSubmit}
    >
      <PromptInputBody>
        <div className="relative">
          <PromptInputTextarea
            placeholder={placeholder}
            rows={2}
            autoFocus
            value={input}
            className="min-h-16 pt-2 overflow-hidden text-sm!"
            onChange={handleInput}
          />
        </div>
      </PromptInputBody>

      <PromptInputFooter>
        <PromptInputTools>
          <ModelSelector
            selectedModelId={selectedModelId}
            onSelect={handleSelect}
          />
        </PromptInputTools>
      </PromptInputFooter>
    </PromptInput>
  );
};

const ModelSelector = ({
  selectedModelId,
  onSelect,
}: {
  selectedModelId: string;
  onSelect: (value: string) => void;
}) => {
  return (
    <PromptInputSelect
      value={selectedModelId}
      onValueChange={(value) => {
        onSelect(value);
      }}
    >
      <PromptInputSelectTrigger className="bg-white dark:bg-inherit border">
        <PromptInputSelectValue />
      </PromptInputSelectTrigger>
      <PromptInputSelectContent>
        {MODEL_OPTIONS.map((model) => (
          <PromptInputSelectItem key={model.value} value={model.value}>
            {model.label}
          </PromptInputSelectItem>
        ))}
      </PromptInputSelectContent>
    </PromptInputSelect>
  );
};
