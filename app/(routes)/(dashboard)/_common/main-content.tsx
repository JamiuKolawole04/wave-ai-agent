import { Fragment } from "react";

import ChatHistory from "./chat-history";

type Props = {
  children: React.ReactNode;
};

export const MainContent = ({ children }: Readonly<Props>) => {
  return (
    <Fragment>
      <main className="relative w-full h-auto overflow-hidden">{children}</main>

      <ChatHistory />
    </Fragment>
  );
};
