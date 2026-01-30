/* eslint-disable @typescript-eslint/no-explicit-any */
import { ToolUIPart } from "ai";

const formatToolName = (type: string) => type.replace("tool-", "");

interface ToolCallProps {
  toolCallId: string;
  type: ToolUIPart["type"];
  state: ToolUIPart["state"];
  output?: any;
  input?: any;
  errorText?: string;
  isLoading: boolean;
}

export const ToolCall = () => {
  const toolName = formatToolName(type);

  return <div>ToolCall</div>;
};
