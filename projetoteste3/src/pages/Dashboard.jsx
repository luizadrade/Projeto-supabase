import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'

export default function Dashboard() {
  const [total, setTotal] = useState(0)

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    const { data } = await supabase
      .from('sales')
      .select('total')

    const sum = data.reduce((acc, s) => acc + s.total, 0)
    setTotal(sum)
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p className="mt-4 text-xl">Total vendido: R$ {total}</p>
    </div>
  )
}