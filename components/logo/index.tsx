import Image from "next/image";
import Link from "next/link";

type Props = {
  url?: string;
};

export const Logo = ({ url = "/" }: Readonly<Props>) => {
  return (
    <Link href={url} className="w-fit flex items-center gap-2">
      <div className="flex aspect-square size-8 items-center justify-center rounded-md overflow-hidden bg-primary text-primary-foreground">
        <Image src="/logo.png" alt="wave-ai" width={36} height={36} />
      </div>

      <div className="flex-1 text-left text-base leading-tight">
        <span className="font-medium">Wave AI</span>
      </div>
    </Link>
  );
};
