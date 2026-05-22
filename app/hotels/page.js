'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Link from 'next/link'

export default function HotelsPage() {
  const [hotels, setHotels] = useState([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState('')

  useEffect(() => {
    fetchHotels()
  }, [])

  async function fetchHotels() {
    const { data, error } = await supabase.from('hotels').select('*')
    if (error) console.error(error)
    else setHotels(data || [])
    setLoading(false)
  }

  const filtered = hotels.filter(h =>
    h.name.toLowerCase().includes(search.toLowerCase()) ||
    h.area.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="min-h-screen" style={{ background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>

      {/* Navbar */}
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#d4af37', fontSize: '24px', fontWeight: 'bold', textDecoration: 'none', letterSpacing: '1px' }}>
          ✦ LahoreStay
        </Link>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <Link href="/" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>Home</Link>
          <Link href="/hotels" style={{ color: '#d4af37', textDecoration: 'none', fontSize: '14px' }}>Hotels</Link>
        </div>
      </nav>

      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
        padding: '60px 40px',
        textAlign: 'center'
      }}>
        <p style={{ color: '#d4af37', fontSize: '13px', letterSpacing: '3px', marginBottom: '12px' }}>LAHORE, PAKISTAN</p>
        <h1 style={{ color: 'white', fontSize: '42px', fontWeight: 'bold', marginBottom: '12px' }}>
          Find Your Perfect Stay
        </h1>
        <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '32px' }}>
          Handpicked hotels for every traveller
        </p>

        {/* Search */}
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{
            display: 'flex',
            background: 'white',
            borderRadius: '50px',
            overflow: 'hidden',
            width: '100%',
            maxWidth: '520px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.3)'
          }}>
            <span style={{ padding: '14px 18px', fontSize: '18px' }}>🔍</span>
            <input
              type="text"
              placeholder="Search by name or area..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{
                flex: 1,
                border: 'none',
                outline: 'none',
                fontSize: '15px',
                color: '#333',
                background: 'transparent',
                padding: '14px 0'
              }}
            />
          </div>
        </div>
      </div>

      {/* Results count */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '32px 24px 8px' }}>
        {!loading && (
          <p style={{ color: '#888', fontSize: '14px' }}>
            {filtered.length} hotel{filtered.length !== 1 ? 's' : ''} found
          </p>
        )}
      </div>

      {/* Hotels Grid */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '8px 24px 60px' }}>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '40px', marginBottom: '16px' }}>🏨</div>
            <p style={{ color: '#888', fontSize: '16px' }}>Loading hotels...</p>
          </div>
        ) : filtered.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 0' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <p style={{ color: '#555', fontSize: '18px', fontWeight: 'bold' }}>No hotels found</p>
            <p style={{ color: '#999', fontSize: '14px', marginTop: '8px' }}>Try searching a different area</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '28px' }}>
            {filtered.map(hotel => (
              <Link href={`/hotels/${hotel.id}`} key={hotel.id} style={{ textDecoration: 'none' }}>
                <div style={{
                  background: 'white',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 16px rgba(0,0,0,0.08)',
                  transition: 'all 0.3s ease',
                  cursor: 'pointer'
                }}
                  onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-6px)'}
                  onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
                >
                  {/* Image */}
                  <div style={{ height: '200px', background: 'linear-gradient(135deg, #1a1a2e, #0f3460)', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
                    {hotel.photos && hotel.photos[0] ? (
                      <img src={hotel.photos[0]} alt={hotel.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    ) : (
                      <span style={{ fontSize: '56px' }}>🏨</span>
                    )}
                    {/* Area badge */}
                    <div style={{
                      position: 'absolute', bottom: '12px', left: '12px',
                      background: 'rgba(0,0,0,0.6)', color: 'white',
                      padding: '4px 10px', borderRadius: '20px', fontSize: '12px'
                    }}>
                      📍 {hotel.area}
                    </div>
                  </div>

                  {/* Info */}
                  <div style={{ padding: '20px' }}>
                    <h3 style={{ color: '#1a1a2e', fontSize: '18px', fontWeight: 'bold', marginBottom: '8px' }}>
                      {hotel.name}
                    </h3>
                    <p style={{ color: '#777', fontSize: '13px', lineHeight: '1.6', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {hotel.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <span style={{ color: '#d4af37', fontSize: '20px', fontWeight: 'bold' }}>
                          Rs. {hotel.price_per_night?.toLocaleString()}
                        </span>
                        <span style={{ color: '#aaa', fontSize: '12px' }}>/night</span>
                      </div>
                      <div style={{
                        background: hotel.available_rooms > 0 ? '#f0fdf4' : '#fef2f2',
                        color: hotel.available_rooms > 0 ? '#16a34a' : '#dc2626',
                        padding: '4px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '500'
                      }}>
                        {hotel.available_rooms > 0 ? `${hotel.available_rooms} rooms` : 'Full'}
                      </div>
                    </div>

                    <div style={{
                      marginTop: '16px', padding: '10px 0 0',
                      borderTop: '1px solid #f0f0f0',
                      display: 'flex', justifyContent: 'flex-end'
                    }}>
                      <span style={{ color: '#0f3460', fontSize: '13px', fontWeight: '600' }}>
                        View Details →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <footer style={{ background: '#1a1a2e', color: '#666', textAlign: 'center', padding: '24px', fontSize: '13px' }}>
        © 2025 LahoreStay — All rights reserved
      </footer>
    </main>
  )
}