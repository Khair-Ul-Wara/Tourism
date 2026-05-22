'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminBookings() {
  const router = useRouter()
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('all')

  useEffect(() => {
    checkAuth()
    fetchBookings()
  }, [])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push('/admin')
  }

  async function fetchBookings() {
    const { data } = await supabase
      .from('bookings')
      .select('*, hotels(name)')
      .order('created_at', { ascending: false })
    setBookings(data || [])
    setLoading(false)
  }

  async function updateStatus(id, status) {
    await supabase.from('bookings').update({ status }).eq('id', id)
    fetchBookings()
  }

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter)

  const statusColor = {
    pending: { bg: '#fefce8', color: '#d97706' },
    confirmed: { bg: '#f0fdf4', color: '#16a34a' },
    cancelled: { bg: '#fef2f2', color: '#dc2626' }
  }

  return (
    <main style={{ minHeight: '100vh', background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/admin/dashboard" style={{ color: '#d4af37', fontSize: '22px', fontWeight: 'bold', textDecoration: 'none' }}>✦ LahoreStay Admin</Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/admin/hotels" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>Hotels</Link>
          <Link href="/admin/bookings" style={{ color: '#d4af37', textDecoration: 'none', fontSize: '14px' }}>Bookings</Link>
        </div>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        <h2 style={{ color: '#1a1a2e', fontSize: '28px', marginBottom: '24px' }}>All Bookings</h2>

        {/* Filter tabs */}
        <div style={{ display: 'flex', gap: '8px', marginBottom: '24px' }}>
          {['all', 'pending', 'confirmed', 'cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)} style={{
              padding: '8px 20px', borderRadius: '20px', border: 'none',
              background: filter === s ? '#1a1a2e' : 'white',
              color: filter === s ? 'white' : '#666',
              cursor: 'pointer', fontSize: '13px', fontWeight: '500',
              boxShadow: '0 1px 4px rgba(0,0,0,0.08)'
            }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>

        {loading ? (
          <p style={{ color: '#888' }}>Loading...</p>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', background: 'white', borderRadius: '16px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📋</div>
            <p style={{ color: '#888' }}>No bookings found</p>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8f7f4' }}>
                  {['Customer', 'Phone', 'Hotel', 'Check-in', 'Check-out', 'Rooms', 'Status', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '14px 16px', color: '#888', fontWeight: '600', borderBottom: '1px solid #f0f0f0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {filtered.map(b => (
                  <tr key={b.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '14px 16px', color: '#1a1a2e', fontWeight: '600' }}>{b.customer_name}</td>
                    <td style={{ padding: '14px 16px', color: '#666' }}>{b.customer_phone}</td>
                    <td style={{ padding: '14px 16px', color: '#666' }}>{b.hotels?.name || '—'}</td>
                    <td style={{ padding: '14px 16px', color: '#666' }}>{b.check_in}</td>
                    <td style={{ padding: '14px 16px', color: '#666' }}>{b.check_out}</td>
                    <td style={{ padding: '14px 16px', color: '#666' }}>{b.rooms}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{
                        background: statusColor[b.status]?.bg,
                        color: statusColor[b.status]?.color,
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500'
                      }}>
                        {b.status}
                      </span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {b.status !== 'confirmed' && (
                          <button onClick={() => updateStatus(b.id, 'confirmed')} style={{ background: '#f0fdf4', color: '#16a34a', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
                            Confirm
                          </button>
                        )}
                        {b.status !== 'cancelled' && (
                          <button onClick={() => updateStatus(b.id, 'cancelled')} style={{ background: '#fef2f2', color: '#dc2626', border: 'none', padding: '5px 10px', borderRadius: '6px', cursor: 'pointer', fontSize: '12px' }}>
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}