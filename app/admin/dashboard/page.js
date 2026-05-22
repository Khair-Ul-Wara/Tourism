'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState({ hotels: 0, bookings: 0, pending: 0 })
  const [recentBookings, setRecentBookings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
    fetchStats()
  }, [])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push('/admin')
  }

  async function fetchStats() {
    const [{ count: hotels }, { count: bookings }, { count: pending }, { data: recent }] = await Promise.all([
      supabase.from('hotels').select('*', { count: 'exact', head: true }),
      supabase.from('bookings').select('*', { count: 'exact', head: true }),
      supabase.from('bookings').select('*', { count: 'exact', head: true }).eq('status', 'pending'),
      supabase.from('bookings').select('*, hotels(name)').order('created_at', { ascending: false }).limit(5)
    ])
    setStats({ hotels: hotels || 0, bookings: bookings || 0, pending: pending || 0 })
    setRecentBookings(recent || [])
    setLoading(false)
  }

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/admin')
  }

  const statCards = [
    { label: 'Total Hotels', value: stats.hotels, icon: '🏨', color: '#0f3460' },
    { label: 'Total Bookings', value: stats.bookings, icon: '📋', color: '#16a34a' },
    { label: 'Pending Bookings', value: stats.pending, icon: '⏳', color: '#d97706' },
  ]

  return (
    <main style={{ minHeight: '100vh', background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>

      {/* Navbar */}
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#d4af37', fontSize: '22px', fontWeight: 'bold', margin: 0 }}>✦ LahoreStay Admin</h1>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/admin/hotels" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>Hotels</Link>
          <Link href="/admin/bookings" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>Bookings</Link>
          <button onClick={handleLogout} style={{ background: 'transparent', color: '#d4af37', border: '1px solid #d4af37', padding: '8px 16px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
            Logout
          </button>
        </div>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        <h2 style={{ color: '#1a1a2e', fontSize: '28px', marginBottom: '32px' }}>Dashboard</h2>

        {/* Stat Cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '40px' }}>
          {statCards.map((s, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)', display: 'flex', alignItems: 'center', gap: '20px' }}>
              <div style={{ fontSize: '40px' }}>{s.icon}</div>
              <div>
                <p style={{ color: '#888', fontSize: '13px', margin: '0 0 4px' }}>{s.label}</p>
                <p style={{ color: s.color, fontSize: '36px', fontWeight: 'bold', margin: 0 }}>{s.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
          <Link href="/admin/hotels/add" style={{ background: '#1a1a2e', color: 'white', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
            + Add New Hotel
          </Link>
          <Link href="/admin/bookings" style={{ background: 'white', color: '#1a1a2e', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold', border: '1px solid #e0e0e0' }}>
            View All Bookings
          </Link>
        </div>

        {/* Recent Bookings */}
        <div style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
          <h3 style={{ color: '#1a1a2e', fontSize: '18px', marginBottom: '20px' }}>Recent Bookings</h3>
          {loading ? (
            <p style={{ color: '#888' }}>Loading...</p>
          ) : recentBookings.length === 0 ? (
            <p style={{ color: '#888', textAlign: 'center', padding: '20px' }}>No bookings yet</p>
          ) : (
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f0f0f0' }}>
                  {['Customer', 'Hotel', 'Check-in', 'Check-out', 'Status'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '10px', color: '#888', fontWeight: '600' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recentBookings.map(b => (
                  <tr key={b.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '12px 10px', color: '#333' }}>{b.customer_name}</td>
                    <td style={{ padding: '12px 10px', color: '#333' }}>{b.hotels?.name || '—'}</td>
                    <td style={{ padding: '12px 10px', color: '#666' }}>{b.check_in}</td>
                    <td style={{ padding: '12px 10px', color: '#666' }}>{b.check_out}</td>
                    <td style={{ padding: '12px 10px' }}>
                      <span style={{
                        background: b.status === 'confirmed' ? '#f0fdf4' : b.status === 'cancelled' ? '#fef2f2' : '#fefce8',
                        color: b.status === 'confirmed' ? '#16a34a' : b.status === 'cancelled' ? '#dc2626' : '#d97706',
                        padding: '3px 10px', borderRadius: '20px', fontSize: '12px', fontWeight: '500'
                      }}>
                        {b.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </main>
  )
}