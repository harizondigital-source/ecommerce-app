import type { ReactNode } from 'react'
import Navbar from '../components/Navbar'

interface Props {
  children: ReactNode
}

const MainLayout = ({ children }: Props) => {
  return (
    <div>
      <Navbar />
      <main className="p-6">{children}</main>
    </div>
  )
}

export default MainLayout