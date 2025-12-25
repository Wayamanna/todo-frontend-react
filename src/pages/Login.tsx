import { useState } from "react";
import { apiLogin, apiSignup } from "../services/auth";

type Props = {
  onLogin: () => void;
};

const Login = ({ onLogin }: Props) => {
  const [isSignup, setIsSignup] = useState(false);

  // Login fields
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Signup fields
  const [name, setName] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await apiLogin(email, password);
      onLogin();
    } catch {
      alert("خطأ في تسجيل الدخول ❌");
    }
  };

  const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    await apiSignup(name, email, password);
    alert("✔ تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن");
    setIsSignup(false);
    setEmail("");
    setPassword("");
    setName("");
  } 
  catch (error) {
    alert("❌ خطأ في إنشاء الحساب - تأكد من المعلومات");
  }
};


  return (
    <div style={styles.container}>
      <form style={styles.card} onSubmit={isSignup ? handleSignup : handleLogin}>
        <h2 style={styles.title}>{isSignup ? "Create Account" : "Todo Login"}</h2>

        {isSignup && (
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={styles.input}
            required
          />
        )}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={styles.input}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />

        <button type="submit" style={styles.button}>
          {isSignup ? "Sign Up" : "Login"}
        </button>

        <p style={styles.switchText}>
          {isSignup ? "عندك حساب؟" : "لايوجد حساب؟"}{" "}
          <span style={styles.link} onClick={() => setIsSignup(!isSignup)}>
            {isSignup ? "تسجيل الدخول" : "إنشاء حساب"}
          </span>
        </p>
      </form>
    </div>
  );
};

export default Login;

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f5f6fa",
  },
  card: {
    width: "320px",
    padding: "30px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },
  title: {
    textAlign: "center" as const,
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
  button: {
    width: "100%",
    padding: "10px",
    background: "#4f46e5",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  switchText: {
    textAlign: "center" as const,
    marginTop: "10px",
  },
  link: {
    color: "#4f46e5",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
