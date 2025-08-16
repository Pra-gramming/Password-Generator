import { useState, useCallback, useEffect, useRef } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { use } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [length, setLength] = useState(8);
  const [numberAllowed, setNumberAllowed] = useState(true);
  const [charAllowed, setCharAllowed] = useState(true);
  const [password, setPassword] = useState("");

  //useRef hook
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*()_+";

    for (let index = 0; index < length; index++) {
      pass += str.charAt(Math.floor(Math.random() * str.length));
      //Loops through the string and picks a random character and appends it to the password
    }

    setPassword(pass);
  }, [length, numberAllowed, charAllowed, setPassword]);

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select(); // Select the input field
    passwordRef.current?.setSelectionRacnge(0, 99999); // Set the selection range to ensure the text is selected

    window.navigator.clipboard.writeText(password);
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <>
      <div className="w-full h-50 bg-gray-700 rounded-2xl shadow-lg  p-7 my-10">
        <div className="w-full h-17 bg-blue-100 rounded-2xl shadow-lg flex items-center justify-start">
          <input
            type="text"
            placeholder="Password"
            value={password}
            readOnly
            ref={passwordRef}
            className="h-full w-210 bg-white rounded-l-2xl px-10 text-4xl text-shadow-indigo-900 shadow-lg py-2"
          />
          <button
            onClick={copyPasswordToClipboard}
            className="h-full w-80 bg-gray-500 rounded-r-2xl cursor-pointer text-center text-3xl text-white shadow-lg"
          >
            Copy
          </button>
        </div>
        <div className="flex items-center content-center gap-x-20 my-10 mx-2 text-white text-2xl">
          <div className="flex gap-x-2">
            <input
              type="Range"
              min={6}
              max={50}
              value={length}
              className="cursor-pointer"
              onChange={(e) => {
                setLength(e.target.value);
                /* e.target.value is value of the slider */
              }}
            />
            <label>Length: {length}</label>
          </div>

          <div className="flex gap-x-2">
            <input
              type="checkbox"
              checked={numberAllowed}
              onChange={() => {
                console.log(numberAllowed);

                setNumberAllowed((prev) => {
                  return !prev;
                });
                console.log(numberAllowed);
              }}
            />
            <label>Numbers</label>
          </div>

          <div className="flex gap-x-2">
            <input
              type="checkbox"
              checked={charAllowed}
              onChange={() => {
                console.log(charAllowed);

                setCharAllowed((prev) => {
                  return !prev;
                });
                console.log(charAllowed);
              }}
            />
            <label>Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
