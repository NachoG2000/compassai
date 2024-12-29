import { Compass } from 'lucide-react'
import Link from 'next/link'
import LoginForm from './components/LoginForm'

export default function LoginPage() {
  return (
    <>
      <header className="border-b bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Compass className="h-6 w-6" />
              <span className="font-bold text-xl">Compass AI</span>
            </Link>
          </div>
        </div>
      </header>
      <div className="container relative min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-1 lg:px-0">
        <div className="mx-auto flex w-full flex-col justify-center space-y-6 sm:w-[350px] mt-24 md:mt-0">
          <LoginForm />
        </div>
      </div>
    </>
  )
}
