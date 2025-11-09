import Hero from "./components/Hero"
import Generator from "./components/Generator"
import Workout from "./components/Workout"
import "./index.css"
import { useState } from "react"
import { GenerateWorkout } from "./utils/functions.js"

function App() {
  const [workout, setWorkout] = useState(null)
  const [poison, setPoison] = useState('individual')
  const [muscles, setMuscles] = useState([])
  const [goal, setGoal] = useState('strength_power')
  function updateWorkout(){
    if(muscles.length<1){
      return
    }
    let newworkout= GenerateWorkout({poison,muscles,goal})
    setWorkout(newworkout)

    window.location.href='#workout'
  }
  return (
    <main className="min-h-screen flex flex-col bg-linear-to-r from-slate-800 to-slate-950 text-white text-sm:text-base">
    <Hero/>
    <Generator
    poison={poison}
    setPoison={setPoison}
    muscles={muscles}
    setMuscles={setMuscles}
    goal={goal}
    setGoal={setGoal}
    updateWorkout={updateWorkout}/>
    {workout &&(<Workout workout={workout}/>)}
    </main>
  )
}

export default App
