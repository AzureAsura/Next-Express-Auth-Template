import { auth } from '@/auth'
import { dateFormat } from '@/lib/utils'
import { redirect } from 'next/navigation'
import React from 'react'

const page = async() => {

  const session = await auth()

  if (!session) {
    redirect('/login')
  }

  console.log(session)
  return (
    <div>
      <p>{session?.user.id}</p>
      <p>{session?.user.name}</p>
      <p>{session?.user.email}</p>
      <p>{dateFormat(session.user.createdAt.toString())}</p>
    </div>
  )
}

export default page