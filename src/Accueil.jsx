import { useState, useEffect } from 'react'

function Accueil() {
  const [blagues, setBlagues] = useState([])
  const [chargement, setChargement] = useState(true)

  useEffect(() => {
    fetch('https://official-joke-api.appspot.com/jokes/ten')
      .then((res) => res.json())
      .then((data) => {
        setBlagues(data)
        setChargement(false)
      })
      .catch(() => setChargement(false))
  }, [])

  if (chargement) return <p className="text-center mt-10">Chargement...</p>

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">Blagues</h1>
      {blagues.map((b) => (
        <div key={b.id} className="bg-white shadow rounded-lg p-4 mb-4">
          <p className="font-semibold text-gray-800">{b.setup}</p>
          <p className="text-gray-500 mt-1">{b.punchline}</p>
        </div>
      ))}
    </div>
  )
}

export default Accueil