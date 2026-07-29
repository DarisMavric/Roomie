"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema,loginInput } from "@/app/config/validation/authValidation"; 


export default function LoginPage() {


  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<loginInput>({
    resolver: zodResolver(loginSchema),
  });



  async function onSubmit(data: loginInput) {

    const response = await fetch("/api/auth/login", {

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



    console.log("Login success:", result.user);

  }



  return (
    <div className="min-h-screen flex bg-black text-white">


      {/* LOGIN LIJEVO */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-10">


        <div className="w-full max-w-md">


          <h1 className="text-4xl font-bold">
            Welcome back 👋
          </h1>


          <p className="text-zinc-400 mt-2">
            Login to your account
          </p>



          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-5"
          >



            <div>

              <label className="text-sm text-zinc-300">
                Email
              </label>


              <input

                {...register("email")}

                type="email"

                placeholder="example@gmail.com"

                className="mt-2 w-full rounded-xl bg-zinc-900 
                border border-zinc-800 px-4 py-3
                focus:outline-none focus:border-white"

              />


              {errors.email && (

                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>

              )}

            </div>





            <div>

              <label className="text-sm text-zinc-300">
                Password
              </label>


              <input

                {...register("password")}

                type="password"

                placeholder="••••••••"

                className="mt-2 w-full rounded-xl bg-zinc-900 
                border border-zinc-800 px-4 py-3
                focus:outline-none focus:border-white"

              />


              {errors.password && (

                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>

              )}

            </div>





            <button

              type="submit"

              className="w-full rounded-xl bg-white text-black 
              py-3 font-semibold hover:bg-zinc-200 transition"

            >
              Login

            </button>



          </form>





          <p className="text-center text-zinc-400 mt-6">

            Don't have an account?

            <Link href="/register">

              <span className="text-white ml-1 cursor-pointer">
                Register
              </span>

            </Link>

          </p>




        </div>


      </div>





      {/* DESNO - dekoracija */}

      <div className="hidden md:flex w-1/2 
        bg-gradient-to-br from-purple-700 
        via-blue-700 to-black 
        items-center justify-center">


        <div className="text-center">

          <h2 className="text-5xl font-bold">
            Your App 🚀
          </h2>


          <p className="mt-4 text-zinc-200">
            Build something amazing
          </p>


        </div>


      </div>


    </div>
  );
}