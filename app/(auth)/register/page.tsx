"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerSchema, registerInput} from "../../config/validation/authValidation";

export default function RegisterPage() {

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<registerInput>({
    resolver: zodResolver(registerSchema),
  });


  async function onSubmit(data: registerInput) {

  const response = await fetch("/api/auth/register", {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(data),
  });


  const result = await response.json();


  if (!response.ok) {
    console.log(result.error);
    return;
  }


  console.log("Registered:", result.user); 
}



  return (
    <div className="min-h-screen flex bg-black text-white">

      <div className="w-full md:w-1/2 flex items-center justify-center p-10">

        <div className="w-full max-w-md">

          <h1 className="text-4xl font-bold">
            Create account 🚀
          </h1>


          <form 
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
          >

            <div>
              <label>Full Name</label>

              <input
                {...register("name")}
                placeholder="Daris Mavric"
                className="mt-2 w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3"
              />

              {errors.name && (
                <p className="text-red-500 text-sm">
                  {errors.name.message}
                </p>
              )}
            </div>



            <div>
              <label>Email</label>

              <input
                {...register("email")}
                type="email"
                placeholder="example@gmail.com"
                className="mt-2 w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3"
              />

              {errors.email && (
                <p className="text-red-500 text-sm">
                  {errors.email.message}
                </p>
              )}
            </div>



            <div>
              <label>Password</label>

              <input
                {...register("password")}
                type="password"
                className="mt-2 w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3"
              />

              {errors.password && (
                <p className="text-red-500 text-sm">
                  {errors.password.message}
                </p>
              )}
            </div>



            <div>
              <label>Confirm Password</label>

              <input
                {...register("confirmPassword")}
                type="password"
                className="mt-2 w-full rounded-xl bg-zinc-900 border border-zinc-800 px-4 py-3"
              />

              {errors.confirmPassword && (
                <p className="text-red-500 text-sm">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>



            <button
              type="submit"
              className="w-full rounded-xl bg-white text-black py-3 font-semibold"
            >
              Create Account
            </button>


          </form>

        </div>

      </div>


      <div className="hidden md:flex w-1/2 bg-gradient-to-br from-indigo-700 via-purple-700 to-black items-center justify-center">

        <div className="text-center">
          <h2 className="text-5xl font-bold">
            Welcome 🚀
          </h2>

          <p className="mt-4 text-zinc-200">
            Create your account and unlock all features.
          </p>
        </div>

      </div>

    </div>
  );
}