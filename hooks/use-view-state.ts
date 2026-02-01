import { parseAsBoolean, useQueryState } from "nuqs";

const useViewState = () => {
  const [isChatView, _setIsChatView] = useQueryState("view", parseAsBoolean);

  const setIsChatView = (val: boolean) => _setIsChatView(val);
  const clearChatView = () => _setIsChatView(null);

  return {
    isChatView: isChatView ?? false,
    setIsChatView,
    clearChatView,
  };
};

export default useViewState;
