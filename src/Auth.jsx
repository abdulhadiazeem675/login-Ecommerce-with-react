import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Auth() {
  const navigate = useNavigate();

  const [isSignupMode, setIsSignupMode] = useState(false);

  const [signupData, setSignupData] = useState({
    email: "",
    password: ""
  });

  const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  // Signup
  const handleSignup = () => {
    if (!signupData.email.includes("@") || signupData.password === "") {
      alert("Invalid Signup Data");
      return;
    }

    localStorage.setItem("user", JSON.stringify(signupData));
    alert("Signup Successful!");
    setIsSignupMode(false); // switch to login
  };

  // Login
  const handleLogin = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (
      storedUser &&
      loginData.email === storedUser.email &&
      loginData.password === storedUser.password
    ) {
      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", loginData.email);

      navigate("/home"); // redirect
    } else {
      alert("Invalid Login");
    }
  };

  return (
    <div>
      <h2>{isSignupMode ? "Signup" : "Login"}</h2>

      {isSignupMode ? (
        <>
          <input
            type="text"
            placeholder="Email"
            onChange={(e) =>
              setSignupData({ ...signupData, email: e.target.value })
            }
          /><br /><br />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setSignupData({ ...signupData, password: e.target.value })
            }
          /><br /><br />

          <button onClick={handleSignup}>Signup</button>

          <p>
            Already have account?{" "}
            <span
              onClick={() => setIsSignupMode(false)}
              style={{ color: "blue", cursor: "pointer" }}
            >
              Login
            </span>
          </p>
        </>
      ) : (
        <>
          <input
            type="text"
            placeholder="Email"
            onChange={(e) =>
              setLoginData({ ...loginData, email: e.target.value })
            }
          /><br /><br />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) =>
              setLoginData({ ...loginData, password: e.target.value })
            }
          /><br /><br />

          <button onClick={handleLogin}>Login</button>

          <p>
            Don't have account?{" "}
            <span
              onClick={() => setIsSignupMode(true)}
              style={{ color: "blue", cursor: "pointer" }}
            >
              Signup
            </span>
          </p>
        </>
      )}
    </div>
  );
}

export default Auth;