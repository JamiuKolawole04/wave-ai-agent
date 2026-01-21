import { Logo } from "@/components/logo";
import { SignInForm } from "../_common/signin-form";

const page = () => {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="relative flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center justify-center">
          <Logo />
        </div>
        <SignInForm />
      </div>
    </div>
  );
};

export default page;
