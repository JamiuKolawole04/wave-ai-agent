import { generateUUID } from "@/lib/utils";
import { MainSection } from "./_common/main-section";

const HomePage = () => {
  const id = generateUUID();

  return <MainSection id={id} />;
};

export default HomePage;
