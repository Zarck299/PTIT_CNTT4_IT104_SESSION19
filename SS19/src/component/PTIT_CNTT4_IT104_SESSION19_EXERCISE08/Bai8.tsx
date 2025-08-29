import React, { useReducer } from 'react'
type State = {
    loading: boolean,
    success: boolean,
    error: string | null
}
type Action =
  | { type: "LOGIN_START" }
  | { type: "LOGIN_SUCCESS" }
  | { type: "LOGIN_ERROR"; payload: string };
const initialState = {
    loading: false,
    success: false,
    error: null
}
function reducer(state: State, action: Action ) {
    switch (action.type) {
        case "LOGIN_START":
            return { loading: true, success: false, error: null };
        case "LOGIN_SUCCESS":
            return { loading: false, success: true, error: null };
        case "LOGIN_ERROR":
            return { loading: false, success: false, error: action.payload };
        default:
            return state;
    }
}
export default function LoginForm() {
    const [state, dispatch] = useReducer(reducer, initialState);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch({ type: "LOGIN_START" });

    setTimeout(() => {
      const username = (e.target as HTMLFormElement).username.value;
      const password = (e.target as HTMLFormElement).password.value;

      if (username === "Vu Hong Anh" && password === "11092006") {
        dispatch({ type: "LOGIN_SUCCESS" });
      } else {
        dispatch({ type: "LOGIN_ERROR", payload: "Sai tài khoản hoặc mật khẩu" });
      }
    }, 1500);
}
return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Đăng nhập</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ margin: "10px" }}>
          <input type="text" name="username" placeholder="Username" required />
        </div>
        <div style={{ margin: "10px" }}>
          <input type="password" name="password" placeholder="Password" required />
        </div>
        <button type="submit" disabled={state.loading}>
          {state.loading ? "Đang đăng nhập..." : "Đăng nhập"}
        </button>
      </form>

      {state.success && <p style={{ color: "green" }}>Đăng nhập thành công!</p>}
      {state.error && <p style={{ color: "red" }}>{state.error}</p>}
    </div>
  )
}
