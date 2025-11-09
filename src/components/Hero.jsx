import React from 'react'
import Button from './Button'

function Hero() {
    return (
        <div className='min-h-screen flex flex-col gap-10 items-center justify-center text-center max-w-[800px] w-full mx-auto p-4'>
            <div className='flex flex-col gap-4'>
                <p>IT'S TIME TO GET</p>
                <h1 className='uppercase font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl'>SWOLE<span className='text-blue-400'>NORMOUS</span></h1>
            </div>
            <p className='text-sm md:text-base font-light'>Welcome to GymApp — where fitness meets motivation. We offer modern equipment, expert trainers, and <span className='text-blue-400 font-medium'>programs for every</span> level to help you build strength, <span className='text-blue-400 font-medium'>improve health</span>, and reach your goals. Join our community today and take the first step toward a stronger, healthier you.</p>
            <Button func={()=>{
                window.location.href='#generate'
            }} text={"Accept & Begin"}></Button>
        </div>
    )
}

export default Hero
