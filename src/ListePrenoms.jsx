import { useState } from 'react'

function ListePrenoms() {
  const [nom, setNom] = useState("")
  const [liste, setListe] = useState([])

  function ajouterNom() {
    if (nom === "") return
    setListe([...liste, nom])
    setNom("")
  }

  return (
    <div>
      <input
        type="text"
        value={nom}
        onChange={(e) => setNom(e.target.value)}
        placeholder="Écris un prénom"
      />
      <button onClick={ajouterNom}>Ajouter</button>
      <ul>
        {liste.map((prenom) => (
          <li key={prenom}>{prenom}</li>
        ))}
      </ul>
    </div>
  )
}

export default ListePrenoms