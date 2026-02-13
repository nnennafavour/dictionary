
// import { useState } from "react";
// import Definition from "./Definition";

// export default function Dictionary() {
//   const [word, setWord] = useState("");
//   const [word2, setWord2] = useState("");

//   return (
//     <div className="max-w-xl mx-auto mt-10 p-4">
//       <h1 className="text-3xl font-bold mb-6 text-center">Dictionary App</h1>

//       {/* First word */}
//       <div className="mb-6">
//         <input
//           type="text"
//           placeholder="Enter first word..."
//           value={word}
//           onChange={(e) => setWord(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
//         />
//         <Definition word={word} />
//       </div>


//       {/* Second word */}
//       <div className="mb-6">
//         <input
//           type="text"
//           placeholder="Enter second word..."
//           value={word2}
//           onChange={(e) => setWord2(e.target.value)}
//           className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
//         />
//         <Definition word={word2} />
//       </div>
//     </div>
//   );
// }




import { useState } from "react";
import Definition from "./Definition";

export default function Dictionary() {
  const [word, setWord] = useState("");
  const [word2, setWord2] = useState("");

  return (
    <div className="min-h-screen bg-yellow-800 p-6 flex flex-col items-center">
      <h1 className="text-4xl font-bold text-gray-300 mb-10">📖 Dictionary App</h1>

      {/* Word 1 Input */}
      <div className="w-full max-w-xl mb-8">
        <input
          type="text"
          placeholder="Enter first word..."
          value={word}
          onChange={(e) => setWord(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-lg shadow-sm 
          focus:outline-none focus:ring-2 focus:ring-blue-400 mb-4 text-white"
        />
        <Definition word={word} />
      </div>

      {/* Word 2 Input */}
      <div className="w-full max-w-xl mb-8">
        <input
          type="text"
          placeholder="Enter second word..."
          value={word2}
          onChange={(e) => setWord2(e.target.value)}
          className="w-full p-4 border border-gray-300 rounded-lg shadow-sm 
          focus:outline-none focus:ring-2 focus:ring-green-400 mb-4 text-white"
        />
        <Definition word={word2} />
      </div>
    </div>
  );
}
