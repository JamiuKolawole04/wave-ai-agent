type Props = {
  children: React.ReactNode;
};

export const MainContent = ({ children }: Readonly<Props>) => {
  return (
    <main className="relative w-full h-auto overflow-hidden">{children}</main>
  );
};
