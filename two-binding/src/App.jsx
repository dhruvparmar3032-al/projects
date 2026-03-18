import { useState } from 'react'

const App = () => {
  const [username, setUsername] = useState("test")
  const [password, setPassword] = useState("password")

  function changeUsername(e) {
    setUsername(e.target.value)
  }
  function changePassword(e) {
    setPassword(e.target.value)
  }
  function handleSubmit(e) {
    e.preventDefault();
    alert(`login succesfully!!`);
    const data = {
      username,
      password
  }
  console.log(data);
  setUsername("");
  setPassword("");
  }

  return (
    <>
      <h1 className="text-center mt-10 font-bold text-5xl">Two Way Binding : login, singUp </h1>
      <section className="flex items-center justify-center mt-10">
        <h1 className="text-5xl font-bold text-center text-shadow-2xs">log in form</h1>
        <form autoComplete='off' onSubmit={handleSubmit}>
          <input className="bg-[#555] text-white outline-none px-4 py-2 block my-2 rounded-xl focus:ring-amber-400" type="text" placeholder='username' value={username} onChange={changeUsername}/>
          <input className="bg-[#555] text-white outline-none px-4 py-2 block my-2 rounded-xl" type="password" placeholder='password' value={password} onChange={changePassword}/>
          <input className="w-full px-4 py-3 bg-amber-400 active:scale-95 active:bg-white rounded-xl" type="submit" value="login" />
        </form>
      </section>
      </>
    )

}

export default App
