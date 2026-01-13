import { useEffect } from "react";
import { useState } from "react";
import { useNavigate } from "react-router";

export default function Login() {
  const [username, setUserName] = useState("");

//   useEffect(() => {

//   }, [username]);

  const lettersOnlyRegex = /^[a-zA-Z]+$/;
  const isAlphaBetic = (s) => {
    if (s && (s.length > 0)) {
      return lettersOnlyRegex.test(s);
    }
    return false;
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    if (username.length < 2 || !isAlphaBetic(username)) {
      navigate("/home");
    } else {
      navigate("/recipesList", {state: {username}});
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>Log in</h1>

      <div>
     <labal htmlFor={"username"}>user name:</labal>
        <input
          type="text"
          name="username"
          onChange={(ev) => setUserName(ev.target.value)}
        />
      </div>
      <button type="submit">log in</button>
    </form>
  );
}
