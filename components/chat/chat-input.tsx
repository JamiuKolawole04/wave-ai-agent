/* eslint-disable @typescript-eslint/no-explicit-any */
import { Dispatch, JSX, SetStateAction, useCallback, useState } from "react";
import { UseChatHelpers } from "@ai-sdk/react";
import { ChatStatus, UIMessage } from "ai";
import { LucideSettings2 } from "lucide-react";

import {
  PromptInput,
  PromptInputBody,
  PromptInputButton,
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
import { useLocalChat } from "@/hooks/use-localchat";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { AVAILABLE_TOOLS, AvailableToolType } from "@/lib/ai/tools/constant";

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
  const { localModelId, setLocalModelId } = useLocalChat();
  const [toolsOpen, setToolsOpen] = useState<boolean>(false);
  const [selectedTool, setSelectedTool] = useState<AvailableToolType | null>(
    null,
  );

  const selectedModelId = localModelId || initialModelId;

  const handleInput = (e: any) => {
    const newValue = e.target.value;
    setInput(newValue);
  };

  const onSelectTool = (tool: AvailableToolType) => {
    setSelectedTool(tool);
    setToolsOpen(false);
  };

  const handleSelect = (value: string) => {
    setLocalModelId(value);
  };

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

          <Popover open={toolsOpen} onOpenChange={setToolsOpen}>
            <PopoverTrigger asChild>
              <PromptInputButton
                className="text-muted-foreground"
                size="sm"
                variant="outline"
              >
                <LucideSettings2 size={16} />
                Tools
              </PromptInputButton>
            </PopoverTrigger>
            <PopoverContent
              className="w-48 px-1.5 py-2 drop-shadow-sm"
              align="start"
            >
              <ul className="space-y-px">
                {AVAILABLE_TOOLS?.map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <li key={tool.type}>
                      <button
                        className="w-full flex items-center gap-1 p-2 rounded-md hover:bg-accent text-left text-sm transition-colors "
                        onClick={() => onSelectTool(tool)}
                      >
                        <Icon size={14} className="text-muted-foreground" />
                        {tool.name}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </PopoverContent>
          </Popover>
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
