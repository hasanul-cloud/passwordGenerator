import { useCallback, useEffect, useState, useRef } from "react";

function PasswordGene() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [number, setNumber] = useState(false);
  const [characters, setCharacters] = useState(false);
  const [isCopied, setIsCopied] = useState(false);
  //useRef

  const passwordRef = useRef(null);

  const copyPassword = useCallback(() => {
    passwordRef.current?.select();
    window.navigator.clipboard.writeText(password);
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  }, [password]);

  const passwordgenerator = useCallback(() => {
    let pass = "";
    let string = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";

    if (number) string += "0123456789";
    if (characters) string += "!@#$%&*?/=+-><";

    for (let i = 1; i <= length; i++) {
      const char = Math.floor(Math.random() * string.length + 1);

      pass += string.charAt(char);
    }
    setPassword(pass);
  }, [length, number, characters]);

  useEffect(() => {
    passwordgenerator();
  }, [length, number, characters, passwordgenerator]);
  return (
    <>
      <div className="text-center pt-20">
        <h1 className="text-4xl font-bold text-center pt-8 text-cyan-300  animate-bounce">
          Password Generator
        </h1>
        <div className="bg-gray-200/15 p-6 rounded-lg shadow-md mt-10 w-96 mx-auto">
          <input
            type="text"
            value={password}
            placeholder="Password"
            readOnly
            ref={passwordRef}
            className=" rounded-l-md py-1.5 px-2 bg-gray-100 outline-none text-orange-500"
          />
          <button
            className={` text-white font-bold py-1.5 px-4 rounded-r-md mt-4 cursor-pointer ${isCopied ? `bg-green-500 hover:bg-green-700` : `bg-blue-500 hover:bg-blue-700`}`}
            onClick={copyPassword}
          >
            {isCopied ? "Copied" : "Copy"}
          </button>

          <div className="mt-4 flex justify-between items-center">
            <div className="">
              <input
                className="cursor-pointer"
                type="range"
                min={8}
                max={30}
                value={length}
                onChange={(e) => setLength(e.target.value)}
              />
              <p className="text-gray-100 font-bold">Length: {length}</p>
            </div>
            <div className="mt-4">
              <input
                type="checkbox"
                className="ml-2"
                defaultChecked={number}
                onChange={() => setNumber((prev) => !prev)}
              />
              <label className="text-gray-100 font-bold"> Number</label>
            </div>
            <div className="mt-4">
              <input
                type="checkbox"
                className="ml-2"
                defaultChecked={characters}
                onChange={() => setCharacters((prev) => !prev)}
              />

              <label className="text-gray-100 font-bold"> Characters</label>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default PasswordGene;
