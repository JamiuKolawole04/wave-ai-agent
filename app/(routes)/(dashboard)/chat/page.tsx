import { Fragment } from "react/jsx-runtime";

import { generateUUID } from "@/lib/utils";
import { Header } from "../_common/header";
import { ChatInterface } from "@/components/chat";

const Chat = () => {
  const id = generateUUID();
  return (
    <Fragment>
      <Header showActions />
      <div className="relative w-full">
        <ChatInterface
          key={id}
          chatId={id}
          initialMessages={[]}
          initialLoading={false}
          onlyInput={false}
        />
      </div>
    </Fragment>
  );
};

export default Chat;
