import React from 'react'
import HumanLogo from './HumanLogo'
import { SignInButton } from '@clerk/nextjs'
import { Button } from './button'

const SignIn = () => {
  return (
    <SignInButton>
      <Button className='rounded-full border border-black/50 flex items-center transform transition-transform duration-300 hover:scale-150'>
         <HumanLogo className='w-6 h-6'/>
      </Button>
    </SignInButton>
  )
}

export default SignIn