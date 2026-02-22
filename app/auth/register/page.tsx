export default function RegisterPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <h1 className="font-display text-3xl font-bold">Create Account</h1>
      <form className="mt-6 space-y-3 rounded border p-4">
        <input className="w-full rounded border p-2" placeholder="Full name" />
        <input className="w-full rounded border p-2" placeholder="Email" />
        <input className="w-full rounded border p-2" placeholder="Password" type="password" />
        <button className="w-full rounded bg-primary p-2 text-white" type="button">Register</button>
      </form>
    </div>
  );
}
