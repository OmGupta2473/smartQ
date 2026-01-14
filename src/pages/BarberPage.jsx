import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { supabase } from '../supabase'

export default function BarberPage() {
  const { shopCode } = useParams()

  const [shop, setShop] = useState(null)
  const [barber, setBarber] = useState(null)
  const [queue, setQueue] = useState([])
  const [active, setActive] = useState(null)
  const [loading, setLoading] = useState(true)

  // Load shop, barber, and queue
  useEffect(() => {
    let channel

    async function loadData() {
      setLoading(true)

      // 1. Fetch shop
      const { data: shopData } = await supabase
        .from('shops')
        .select('*')
        .eq('shop_code', shopCode)
        .single()

      if (!shopData) return

      setShop(shopData)

      // 2. Fetch FIRST barber (MVP shortcut)
      const { data: barbers } = await supabase
        .from('barbers')
        .select('*')
        .eq('shop_id', shopData.id)
        .order('created_at')

      const selectedBarber = barbers[0]
      setBarber(selectedBarber)

      await refreshQueue(shopData.id, selectedBarber.id)

      // 3. Realtime subscription
      channel = supabase
        .channel('barber-queue')
        .on(
          'postgres_changes',
          {
            event: '*',
            schema: 'public',
            table: 'queue_entries',
            filter: `shop_id=eq.${shopData.id}`
          },
          () => {
            refreshQueue(shopData.id, selectedBarber.id)
          }
        )
        .subscribe()

      setLoading(false)
    }

    async function refreshQueue(shopId, barberId) {
      // Active customer
      const { data: activeData } = await supabase
        .from('queue_entries')
        .select('*')
        .eq('shop_id', shopId)
        .eq('barber_id', barberId)
        .eq('status', 'in_progress')
        .single()

      setActive(activeData || null)

      // Waiting queue
      const { data: waitingData } = await supabase
        .from('queue_entries')
        .select('*')
        .eq('shop_id', shopId)
        .eq('barber_id', barberId)
        .eq('status', 'waiting')
        .order('joined_at')

      setQueue(waitingData || [])
    }

    loadData()

    return () => {
      if (channel) supabase.removeChannel(channel)
    }
  }, [shopCode])

  async function startNext() {
    if (!queue.length) return

    await supabase
      .from('queue_entries')
      .update({
        status: 'in_progress',
        started_at: new Date().toISOString()
      })
      .eq('id', queue[0].id)
  }

  async function completeActive() {
    if (!active) return

    await supabase
      .from('queue_entries')
      .update({
        status: 'completed',
        completed_at: new Date().toISOString()
      })
      .eq('id', active.id)
  }

  if (loading) return <div style={{ padding: 20 }}>Loading...</div>

  return (
    <div style={{ padding: 20 }}>
      <h1>{shop.name} – Barber Dashboard</h1>
      <h3>Barber: {barber?.name}</h3>

      <hr />

      <h2>Active Customer</h2>
      {active ? (
        <div style={{ marginBottom: 10 }}>
          <strong>In Progress</strong>
          <br />
          Joined at: {new Date(active.joined_at).toLocaleTimeString()}
          <br />
          <button onClick={completeActive} style={{ marginTop: 8 }}>
            Complete
          </button>
        </div>
      ) : (
        <p>No active customer</p>
      )}

      <hr />

      <h2>Waiting Queue ({queue.length})</h2>

      {queue.map((q, index) => (
        <div
          key={q.id}
          style={{
            border: '1px solid #ddd',
            padding: 10,
            marginBottom: 6
          }}
        >
          #{index + 1} – Joined at{' '}
          {new Date(q.joined_at).toLocaleTimeString()}
        </div>
      ))}

      <button
        onClick={startNext}
        disabled={!!active || queue.length === 0}
        style={{ marginTop: 12 }}
      >
        Start Next Customer
      </button>
    </div>
  )
}
