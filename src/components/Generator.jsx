import React, { useState } from 'react'
import Button from './Button'
import SectionWrapper from './SectionWrapper'
import { SCHEMES, WORKOUTS } from '../utils/swoledier'

function Header(props) {
  const { index, title, description } = props
  return (
    <div className='flex flex-col gap-4'>
      <div className='flex items-center gap-2 justify-center'>
        <p className='text-3xl sm:text-4xl md:text-5xl font-semibold text-slate-400'>{index}</p>
        <h4 className='text-xl sm:text-2xl md:text-3xl'>{title}</h4>
      </div>
      <p className='text-sm sm:text-base mx-auto'>{description}</p>
    </div>
  )
}

function Generator(props) {
  const {poison,setPoison,muscles,setMuscles,goal,setGoal,updateWorkout}=props
  const [showmodal, setShowmodal] = useState(false)


  function updatemuscles(musclegroup) {
    if (muscles.includes(musclegroup)) {
      setMuscles(muscles.filter(val => val !== musclegroup))
      return
    }

    if (muscles.length > 2) {
      return
    }
    if (poison !== 'individual') {
      setMuscles([musclegroup])
      setShowmodal(false)
      return
    }

    setMuscles([...muscles, musclegroup])
    if(muscles.length===2){
      setShowmodal(false)
    }
  }
  function togglemodal() {
    setShowmodal(!showmodal)
  }
  return (
    <SectionWrapper id={'generate'} header={"generate your workout"} title={['It\'s', 'Huge', 'o\'clock']}>
      <Header index={'01'} title={'Pick your poison'} description={'Select the Workout you wish to Endure'} />
      <div className='grid grid-cols-2 sm:grid-cols-4 gap-4'>

        {Object.keys(WORKOUTS).map((type, typeindex) => {
          return (
            <button onClick={() => {
              setMuscles([])
              setPoison(type)
            }} className={'bg-slate-950 border py-3 rounded-lg duration-200 hover:border-blue-600 px-4 ' + (type === poison ? 'border-blue-600' : 'border-blue-400 ')} key={typeindex}>
              <p className='capitalize'>{type.replaceAll('_', ' ')}</p>
            </button>
          )
        })}
      </div>
      <Header index={'02'} title={'Lock on targets'} description={"Select the muscles judged for annihilation."} />
      <div className='bg-slate-950  border border-solid border-blue-400 rounded-lg flex flex-col'>
        <button onClick={togglemodal} className='relative p-3 flex items-center justify-center'>
          <p className='capitalize'>{muscles.length == 0 ? 'Select muscle groups' : muscles.join(' ')}</p>
          <i className="fa-solid absolute right-3 top-1/2 -translate-y-1/2 fa-caret-down"></i>
        </button>
        {showmodal && (
          <div className='flex flex-col px-3 pb-3'>
            {(poison === 'individual' ? WORKOUTS[poison] : Object.keys(WORKOUTS[poison])).map((muscleGroup, muscleGroupIndex) => {
              return (
                <button onClick={() => {
                  updatemuscles(muscleGroup)
                }} key={muscleGroupIndex} className={'hover:text-blue-400 duration-200 ' + (muscles.includes(muscleGroup) ? ' text-blue-400' : ' ')}>
                  <p className='uppercase'>{muscleGroup.replaceAll('_', ' ')}</p>
                </button>
              )
            })}
          </div>
        )}
      </div>
      <Header index={'03'} title={'Become Juggernaut'} description={'Select yout ultimate objective'} />
      <div className='grid grid-cols-1 sm:grid-cols-3 gap-4'>

        {Object.keys(SCHEMES).map((scheme, schemeindex) => {
          return (
            <button onClick={() => {
              setGoal(scheme)
            }} className={'bg-slate-950 border py-3 rounded-lg duration-200 hover:border-blue-600 px-4 ' + (scheme === goal ? 'border-blue-600' : 'border-blue-400 ')} key={schemeindex}>
              <p className='capitalize'>{scheme.replaceAll('_', ' ')}</p>
            </button>
          )
        })}
      </div>
      <Button func={updateWorkout} text={"Formulate"}></Button>
    </SectionWrapper>

  )
}

export default Generator
