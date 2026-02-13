// import { useState, useEffect } from "react";

// export default function Definition() {
//   const [word, setWord] = useState([]);

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const res = await fetch(
//           "https://api.dictionaryapi.dev/api/v2/entries/en/hello"
//         );
//         const data = await res.json();

//         if (data && data[0]?.meanings) {
//           setWord(data[0].meanings);
//         }
//       } catch (error) {
//         console.error("Error fetching definition:", error);
//       }
//     }

//     fetchData();
//   }, []);

//   return (
//     <>
//       <h1>Here is a definition</h1>

//       {word.length === 0 ? (
//         <p>Loading...</p>
//       ) : (
//         word.map((meaning, index) => (
//           <p key={index}>
//             {meaning.partOfSpeech}: {meaning.definitions[0].definition}
//           </p>
//         ))
//       )}
//     </>
//   );
// }


import { useState, useEffect } from "react";

export default function Definition({ word }) {
  const [meanings, setMeanings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!word) return;

    async function fetchData() {
      setLoading(true);
      setError("");
      try {
        const res = await fetch(
          `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`
        );
        const data = await res.json();

        if (data && data[0]?.meanings) {
          setMeanings(data[0].meanings);
        } else {
          setError("No definition found.");
          setMeanings([]);
        }
      } catch (err) {
        setError("Error fetching definition.");
        console.error(err);
      }
      setLoading(false);
    }

    fetchData();
  }, [word]);

  if (!word) return null;

  return (
    <div className="mt-4 p-4 border rounded-lg bg-white shadow-md">
      <h2 className="text-xl font-bold mb-2">Definitions for "{word}"</h2>

      {loading && <p className="text-gray-500">Loading...</p>}
      {error && <p className="text-red-500">{error}</p>}

      {meanings.map((meaning, idx) => (
        <div key={idx} className="mb-3">
          <p className="font-semibold capitalize">{meaning.partOfSpeech}</p>
          {meaning.definitions.map((def, i) => (
            <p key={i} className="ml-4 text-gray-700">
              {i + 1}. {def.definition}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}
