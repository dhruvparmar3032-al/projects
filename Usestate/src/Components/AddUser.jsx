import React, { useState } from 'react'

const AddUser = () => {

    const [Data, setData] = useState([{
        name: "Aarav Patel",
        email: "aaravpatel@gmail.com"
    },
    {
        name: "riya patel",
        email: "riyapatel@gmail.com"
    },
    {
        name: "vivan mehta",
        email: "vivanmehta@gmail.com"
    }
]);
  function Add() {
    let arr = [...Data];
    arr.push({
        name:"Ananaya Gupta",
        email:"ananyagupta@gmail.com"
    });
    // if(Data[3]?.name === "Ananaya Gupta") return
     
    setData(arr);
  }
  function AddTwo() {

    setData([
        ...Data,
        {
            name:"Arjun Singh",
            email:"arjunsingh@gmail.com"
        },
        {
            name:"Diya Shah",
            email:"diyashah@gmail.com"
        }
    ]);
}
 return (
    <>
    <section className='flex justify-center items-center flex-wrap gap-5 my-10'>
        {Data.map((user) => {
            return (
              <div className="bg-[#555] rounded-xl h-auto max-w-sm p-2 text-center text-2xl font-bold gap-4 flex flex-col">
            <h1 className="bg-[#222] px-4 py-2 rounded-xl" >{user.name}</h1>
            <h1 className='bg-[#222] px-4 py-2 rounded-xl' >{user.email}</h1>
        </div>
            )
        })}
    </section>
    <button className="bg-orange-400 py-2 px-3 text-center rounded-lg translate-x-[600px]" onClick={Add}>ADD ONE MORE USER</button>
    <button className='bg-orange-400 py-2 px-10 text-center rounded-lg translate-x-[605px]' onClick={AddTwo}>ADD TWO DATA</button>
    </>
  )
}
  
 

export default AddUser
