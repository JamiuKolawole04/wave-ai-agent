/* eslint-disable @typescript-eslint/no-explicit-any */
import { ToolUIPart } from "ai";
import { getToolStatus } from "./tool-status";
import { ToolTypeEnum } from "@/lib/ai/tools/constant";

const formatToolName = (type: string) => type.replace("tool-", "");

const toolRenders: Record<
  ToolUIPart["type"],
  (output: any, input: any) => React.ReactNode
> = {
  [ToolTypeEnum.CreateNote]: (output) => (
    <div className="mb-1.5 mt-1">
      <NoteCardPreview
        noteId={output?.noteId}
        title={output?.title}
        content={output?.content}
      />
    </div>
  ),
  [ToolTypeEnum.SearchNote]: (output, input) => {
    const notes = output ? output?.notes : [];
    return (
      <div className="w-full border border-border/40 rounded-lg py-3 px-1.5">
        <p className="text-sm pl-2">Searched for {`"${input?.query}"`}</p>
        <ul className="w-full list-none !pl-0 pb-4 pt-2 space-y-1 max-h-48 overflow-y-auto">
          {Array.isArray(notes) &&
            notes?.map((note: any) => (
              <li key={note.id}>
                <NoteItemPreview noteId={note.id} title={note.title} />
              </li>
            ))}
        </ul>
      </div>
    );
  },
  [ToolTypeEnum.WebSearch]: (output, input) => {
    return (
      <SearchExtractPreview type="webSearch" input={input} output={output} />
    );
  },
  [ToolTypeEnum.ExtractWebUrl]: (output, input) => {
    return (
      <SearchExtractPreview
        type="extractWebUrl"
        input={input}
        output={output}
      />
    );
  },
};

interface ToolCallProps {
  toolCallId: string;
  type: ToolUIPart["type"];
  state: ToolUIPart["state"];
  output?: any;
  input?: any;
  errorText?: string;
  isLoading: boolean;
}

export const ToolCall = ({
  isLoading,
  type,
  output,
  state,
  input,
  errorText,
}: Readonly<ToolCallProps>) => {
  const toolName = formatToolName(type);

  const { text, icon } = getToolStatus(toolName, state, output);

  const renderOutput = () => {
    if (state === "output-available") {
      const renderer = toolRenders[type];
      return renderer ? (
        renderer(output, input)
      ) : (
        <div className="mt-2">{JSON.stringify(output)}</div>
      );
    }

    if (state === "output-error") {
      return <div className="text-destructive">{errorText}</div>;
    }

    return null;
  };

  if (
    isLoading &&
    (state === "input-streaming" || state === "input-available")
  ) {
    return <ToolLoadingIndicator loadingText={text} />;
  }

  if (type === ToolTypeEnum.CreateNote) {
    return (
      <>
        <ToolHeader text={text} icon={icon} collapsible={false} />
        <div>{renderOutput()}</div>
      </>
    );
  }

  return <div>ToolCall</div>;
};
