import React from "react";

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
  return <div>ToolCall</div>;
};
