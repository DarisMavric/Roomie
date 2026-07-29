import { NextResponse } from "next/server";
import { registerSchema } from "@/app/config/validation/authValidation"; 
import { createClient } from "@/lib/supabase/server";


export async function POST(req: Request) {

  const supabase = await createClient();

  try {

    // 1. Uzmi body
    const body = await req.json();


    // 2. Validacija
    const data = registerSchema.parse(body);


    // 3. Registracija preko Supabase Auth
    const { data: authData, error } =
      await supabase.auth.signUp({
        email: data.email,
        password: data.password,
      });


    if (error) {
      return NextResponse.json(
        {
          error: error.message
        },
        {
          status: 400
        }
      );
    }


    // 4. Dodavanje dodatnih podataka u users tabelu
    if (authData.user) {

      const { error: profileError } =
        await supabase
          .from("users")
          .insert({
            id: authData.user.id,
            name: data.name,
            email: data.email,
          });


      if (profileError) {
        return NextResponse.json(
          {
            error: profileError.message
          },
          {
            status: 400
          }
        );
      }

    }


    // 5. Response
    return NextResponse.json(
      {
        message: "User created successfully",
        user: authData.user
      },
      {
        status: 201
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