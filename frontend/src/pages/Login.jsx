function Login() {
  return (
    <div style={{ maxWidth: 400, margin: "100px auto" }}>
      <h2>Login</h2>

      <input
        type="email"
        placeholder="Email"
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <input
        type="password"
        placeholder="Password"
        style={{ width: "100%", padding: 10, marginBottom: 10 }}
      />

      <button style={{ width: "100%", padding: 10 }}>
        Log in
      </button>
    </div>
  )
}

export default Login
