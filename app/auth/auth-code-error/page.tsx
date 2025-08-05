export default function AuthErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-2xl font-bold mb-4">Authentication Error</h1>
      <p className="mb-2">There was a problem authenticating your account.</p>
      <p>Please try signing in again.</p>
    </div>
  )
}
