import { NextResponse } from "next/server";
import { loginSchema } from "@/app/config/validation/authValidation"; 
import { createClient } from "@/lib/supabase/server";


export async function POST(req: Request) {

    const supabase = await createClient();

  try {

    // 1. Uzmi podatke iz request body-a
    const body = await req.json();


    // 2. Validacija preko Zod-a
    const data = loginSchema.parse(body);


    // 3. Login preko Supabase Auth
    const { data: authData, error } =
      await supabase.auth.signInWithPassword({
        email: data.email,
        password: data.password,
      });


    // 4. Ako login nije uspio
    if (error) {

      return NextResponse.json(
        {
          error: error.message
        },
        {
          status: 401
        }
      );

    }


    // 5. Vrati korisnika i session
    return NextResponse.json(
      {
        message: "Login successful",
        user: authData.user,
        session: authData.session
      },
      {
        status: 200
      }
    );


  } catch (error: any) {

    return NextResponse.json(
      {
        error: error.message
      },
      {
        status: 500
      }
    );

  }
}