'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

export default function AdminHotels() {
  const router = useRouter()
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
    fetchHotels()
  }, [])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push('/admin')
  }

  async function fetchHotels() {
    const { data } = await supabase.from('hotels').select('*').order('created_at', { ascending: false })
    setHotels(data || [])
    setLoading(false)
  }

  async function deleteHotel(id) {
    if (!confirm('Are you sure you want to delete this hotel?')) return
    await supabase.from('hotels').delete().eq('id', id)
    fetchHotels()
  }

  return (
    <main style={{ minHeight: '100vh', background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/admin/dashboard" style={{ color: '#d4af37', fontSize: '22px', fontWeight: 'bold', textDecoration: 'none' }}>✦ LahoreStay Admin</Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/admin/hotels" style={{ color: '#d4af37', textDecoration: 'none', fontSize: '14px' }}>Hotels</Link>
          <Link href="/admin/bookings" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>Bookings</Link>
        </div>
      </nav>

      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
          <h2 style={{ color: '#1a1a2e', fontSize: '28px', margin: 0 }}>Manage Hotels</h2>
          <Link href="/admin/hotels/add" style={{ background: '#1a1a2e', color: 'white', padding: '12px 24px', borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: 'bold' }}>
            + Add New Hotel
          </Link>
        </div>

        {loading ? (
          <p style={{ color: '#888' }}>Loading...</p>
        ) : hotels.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px', background: 'white', borderRadius: '16px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🏨</div>
            <p style={{ color: '#888' }}>No hotels yet. Add your first hotel!</p>
          </div>
        ) : (
          <div style={{ background: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '14px' }}>
              <thead>
                <tr style={{ background: '#f8f7f4' }}>
                  {['Hotel Name', 'Area', 'Price/Night', 'Rooms Available', 'Actions'].map(h => (
                    <th key={h} style={{ textAlign: 'left', padding: '16px', color: '#888', fontWeight: '600', borderBottom: '1px solid #f0f0f0' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {hotels.map(hotel => (
                  <tr key={hotel.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <td style={{ padding: '16px', color: '#1a1a2e', fontWeight: '600' }}>{hotel.name}</td>
                    <td style={{ padding: '16px', color: '#666' }}>📍 {hotel.area}</td>
                    <td style={{ padding: '16px', color: '#d4af37', fontWeight: 'bold' }}>Rs. {hotel.price_per_night?.toLocaleString()}</td>
                    <td style={{ padding: '16px' }}>
                      <span style={{
                        background: hotel.available_rooms > 0 ? '#f0fdf4' : '#fef2f2',
                        color: hotel.available_rooms > 0 ? '#16a34a' : '#dc2626',
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px'
                      }}>
                        {hotel.available_rooms} rooms
                      </span>
                    </td>
                    <td style={{ padding: '16px', display: 'flex', gap: '8px' }}>
                      <Link href={`/admin/hotels/edit/${hotel.id}`} style={{ background: '#f0f4ff', color: '#0f3460', padding: '6px 14px', borderRadius: '6px', textDecoration: 'none', fontSize: '13px' }}>
                        Edit
                      </Link>
                      <button onClick={() => deleteHotel(hotel.id)} style={{ background: '#fef2f2', color: '#dc2626', border: 'none', padding: '6px 14px', borderRadius: '6px', cursor: 'pointer', fontSize: '13px' }}>
                        Delete
                      </button>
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