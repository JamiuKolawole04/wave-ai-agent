import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import * as z from "zod";

import { authClient } from "@/lib/auth-client";

const signupSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters."),
  email: z.email("Invalid email").min(1, "Email is required."),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export const SignUpForm = () => {
  const form = useForm<z.infer<typeof signupSchema>>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: z.infer<typeof signupSchema>) => {
    console.log(data);
    await authClient.signUp.email();
  };

  return <div>SignupForm</div>;
};
