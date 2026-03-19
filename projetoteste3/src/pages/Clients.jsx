import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Clients() {
  const [clients, setClients] = useState([])
  const [name, setName] = useState('')

  useEffect(() => {
    fetchClients()
  }, [])

  const fetchClients = async () => {
    const { data } = await supabase.from('clients').select('*')
    setClients(data)
  }

  const addClient = async () => {
    await supabase.from('clients').insert([{ name }])
    fetchClients()
  }

  return (
    <div className="p-6">
      <h1 className="font-bold text-xl mb-4">Clientes</h1>

      <input
        onChange={(e) => setName(e.target.value)}
        className="border p-2"
      />

      <button onClick={addClient} className="bg-black text-white p-2 ml-2">
        Adicionar
      </button>

      <ul className="mt-4">
        {clients.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </div>
  )
}