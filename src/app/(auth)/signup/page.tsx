import SignUpForm from './components/SignUpForm'

export default function SignUpPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center py-2">
      <div className="flex flex-col items-center w-full px-8 max-w-md">
        <h1 className="text-3xl font-bold mb-6">Create an account</h1>
        <SignUpForm />
      </div>
    </div>
  )
}
