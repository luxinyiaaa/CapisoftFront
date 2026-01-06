import { useAuth } from "../Authentication/AuthContext";
export default function Users() {
  const { logout } = useAuth();
  return (
    <div>
      <h1>Welcome to theUsers Page</h1>
      <button onClick={logout}>Logout</button>
    </div>
  );
}
