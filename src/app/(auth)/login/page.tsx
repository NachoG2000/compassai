import LoginForm from './components/LoginForm'

export default function LoginPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <div className="flex flex-col items-center w-full px-8 max-w-md">
        <h1 className="text-3xl font-bold mb-6">Sign in to your account</h1>
        <LoginForm />
      </div>
    </div>
  )
}
