

import { createClient } from "@/lib/supabase/server";
import {
  Wallet,
  Receipt,
  CheckSquare,
  ShoppingCart,
  Users,
  Calendar,
  MessageCircle,
  Bell,
  Settings,
  User,
  Plus,
} from "lucide-react";


const cards = [
  {
    title: "Balance",
    value: "$240",
    description: "You are owed",
    icon: Wallet,
  },
  {
    title: "Upcoming Bills",
    value: "3",
    description: "Due this week",
    icon: Receipt,
  },
  {
    title: "Today's Chores",
    value: "2",
    description: "Pending tasks",
    icon: CheckSquare,
  },
  {
    title: "Shopping",
    value: "8",
    description: "Items left",
    icon: ShoppingCart,
  },
];


const menu = [
  {
    name: "Dashboard",
    icon: Wallet,
  },
  {
    name: "Expenses",
    icon: Receipt,
  },
  {
    name: "Shopping",
    icon: ShoppingCart,
  },
  {
    name: "Chores",
    icon: CheckSquare,
  },
  {
    name: "Calendar",
    icon: Calendar,
  },
  {
    name: "Chat",
    icon: MessageCircle,
  },
  {
    name: "Members",
    icon: Users,
  },
  {
    name: "Notifications",
    icon: Bell,
  },
  {
    name: "Settings",
    icon: Settings,
  },
  {
    name: "Profile",
    icon: User,
  },
];


export default async function Dashboard() {

    const supabase = await createClient();


  const {
    data: {
      user
    }
  } = await supabase.auth.getUser();


  console.log(user);

  return (
    <div className="min-h-screen bg-zinc-950 text-white flex">


      {/* SIDEBAR */}
      <aside className="w-72 border-r border-zinc-800 p-6">

        <h1 className="text-3xl font-bold mb-10">
          Roomie 🏠
        </h1>


        <nav className="space-y-2">

          {
            menu.map((item)=>{

              const Icon = item.icon;

              return (
                <button
                  key={item.name}
                  className="
                  flex items-center gap-3 
                  w-full 
                  px-4 py-3
                  rounded-xl
                  text-zinc-400
                  hover:bg-zinc-900
                  hover:text-white
                  transition
                  "
                >

                  <Icon size={20}/>

                  {item.name}

                </button>
              )

            })
          }

        </nav>

      </aside>



      {/* MAIN */}
      <main className="flex-1 p-10">


        {/* HEADER */}

        <div className="flex justify-between items-center mb-10">

          <div>

            <h2 className="text-4xl font-bold">
              Good morning, Daris 👋
            </h2>

            <p className="text-zinc-400 mt-2">
              Here is what's happening in your apartment today.
            </p>

          </div>


          <button
          className="
          bg-white 
          text-black
          px-5 py-3
          rounded-xl
          flex items-center gap-2
          font-semibold
          "
          >

            <Plus size={20}/>

            Quick Action

          </button>


        </div>



        {/* CARDS */}

        <div className="
        grid 
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4
        gap-6
        ">


        {
          cards.map((card)=>{

            const Icon = card.icon;

            return (

              <div
              key={card.title}
              className="
              bg-zinc-900
              border
              border-zinc-800
              rounded-3xl
              p-6
              "
              >

                <div className="
                flex 
                justify-between
                ">

                  <div>

                    <p className="text-zinc-400">
                      {card.title}
                    </p>

                    <h3 className="text-3xl font-bold mt-3">
                      {card.value}
                    </h3>

                    <span className="text-sm text-zinc-500">
                      {card.description}
                    </span>

                  </div>


                  <div className="
                  bg-zinc-800
                  h-12
                  w-12
                  rounded-xl
                  flex
                  items-center
                  justify-center
                  ">

                    <Icon/>

                  </div>


                </div>

              </div>

            )

          })
        }


        </div>




        {/* LOWER SECTION */}


        <div className="
        grid
        grid-cols-1
        lg:grid-cols-3
        gap-6
        mt-8
        ">


          {/* Recent Expenses */}

          <div className="
          lg:col-span-2
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-6
          ">


            <h3 className="text-xl font-bold mb-6">
              Recent Expenses
            </h3>


            <div className="space-y-4">


              {
                [
                  ["Electricity bill","$45"],
                  ["Groceries","$120"],
                  ["Internet","$30"],
                ].map((expense)=>(
                  <div
                  key={expense[0]}
                  className="
                  flex
                  justify-between
                  border-b
                  border-zinc-800
                  pb-3
                  "
                  >

                    <span>
                      {expense[0]}
                    </span>

                    <span className="font-semibold">
                      {expense[1]}
                    </span>


                  </div>
                ))
              }


            </div>


          </div>





          {/* Members */}

          <div
          className="
          bg-zinc-900
          border
          border-zinc-800
          rounded-3xl
          p-6
          "
          >

            <h3 className="text-xl font-bold mb-6">
              Members
            </h3>


            <div className="space-y-4">


              {
                [
                  "Daris",
                  "Ahmed",
                  "Sara"
                ].map(member=>(

                  <div
                  key={member}
                  className="
                  flex
                  items-center
                  gap-3
                  "
                  >

                    <div className="
                    h-10
                    w-10
                    rounded-full
                    bg-zinc-700
                    flex
                    items-center
                    justify-center
                    "
                    >
                      {member[0]}
                    </div>


                    <span>
                      {member}
                    </span>

                  </div>

                ))
              }


            </div>


          </div>


        </div>





        {/* QUICK ACTIONS */}


        <div className="mt-8">


          <h3 className="text-xl font-bold mb-5">
            Quick Actions
          </h3>


          <div className="
          flex
          gap-4
          flex-wrap
          ">


            {
              [
                "Add Expense",
                "Add Chore",
                "Add Shopping Item"
              ].map(action=>(

                <button
                key={action}
                className="
                px-6
                py-4
                rounded-2xl
                bg-zinc-900
                border
                border-zinc-800
                hover:bg-zinc-800
                transition
                "
                >

                  <Plus 
                  size={18}
                  className="inline mr-2"
                  />

                  {action}

                </button>

              ))
            }


          </div>


        </div>



      </main>


    </div>
  );
}