'use client';

import {signOut} from 'next-auth/react'

function LogoutButton() {
  return (
    <button
    onClick={() => signOut({callbackUrl: '/login'})}
    className='bg-transparent hover:text-gray-300'
    >
      Logout
    </button>
  )
}

export default LogoutButton
