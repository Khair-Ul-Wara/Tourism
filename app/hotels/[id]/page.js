'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function HotelDetailPage() {
  const { id } = useParams()
  const router = useRouter()
  const [hotel, setHotel] = useState(null)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    customer_name: '',
    customer_phone: '',
    customer_email: '',
    check_in: '',
    check_out: '',
    rooms: 1
  })
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    fetchHotel()
  }, [id])

  async function fetchHotel() {
    const { data, error } = await supabase.from('hotels').select('*').eq('id', id).single()
    if (error) console.error(error)
    else setHotel(data)
    setLoading(false)
  }

  async function handleBooking() {
    if (!form.customer_name || !form.customer_phone || !form.check_in || !form.check_out) {
      alert('Please fill all required fields')
      return
    }
    setSubmitting(true)
    const { error } = await supabase.from('bookings').insert([{
      hotel_id: id,
      ...form
    }])
    if (error) {
      console.error(error)
      alert('Something went wrong. Please try again.')
    } else {
      setSubmitted(true)
    }
    setSubmitting(false)
  }

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#888', fontSize: '18px' }}>Loading...</p>
    </div>
  )

  if (!hotel) return (
    <div style={{ minHeight: '100vh', background: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#888', fontSize: '18px' }}>Hotel not found.</p>
    </div>
  )

  return (
    <main style={{ minHeight: '100vh', background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>

      {/* Navbar */}
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/" style={{ color: '#d4af37', fontSize: '24px', fontWeight: 'bold', textDecoration: 'none' }}>
          ✦ LahoreStay
        </Link>
        <Link href="/hotels" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>
          ← Back to Hotels
        </Link>
      </nav>

      {/* Hotel Image Banner */}
      <div style={{
        height: '360px',
        background: 'linear-gradient(135deg, #1a1a2e, #0f3460)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        position: 'relative', overflow: 'hidden'
      }}>
        {hotel.photos && hotel.photos[0] ? (
          <img src={hotel.photos[0]} alt={hotel.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <span style={{ fontSize: '80px' }}>🏨</span>
        )}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0,
          background: 'linear-gradient(transparent, rgba(0,0,0,0.7))',
          padding: '40px 40px 24px'
        }}>
          <p style={{ color: '#d4af37', fontSize: '12px', letterSpacing: '2px', marginBottom: '6px' }}>📍 {hotel.area}</p>
          <h1 style={{ color: 'white', fontSize: '36px', fontWeight: 'bold', margin: 0 }}>{hotel.name}</h1>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '40px 24px', display: 'grid', gridTemplateColumns: '1fr 400px', gap: '40px' }}>

        {/* Left - Hotel Info */}
        <div>
          {/* Price */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <span style={{ color: '#d4af37', fontSize: '32px', fontWeight: 'bold' }}>Rs. {hotel.price_per_night?.toLocaleString()}</span>
                <span style={{ color: '#aaa', fontSize: '14px' }}> / night</span>
              </div>
              <div style={{
                background: hotel.available_rooms > 0 ? '#f0fdf4' : '#fef2f2',
                color: hotel.available_rooms > 0 ? '#16a34a' : '#dc2626',
                padding: '8px 16px', borderRadius: '20px', fontSize: '14px', fontWeight: '500'
              }}>
                {hotel.available_rooms > 0 ? `${hotel.available_rooms} rooms available` : 'Fully Booked'}
              </div>
            </div>
          </div>

          {/* Description */}
          <div style={{ background: 'white', borderRadius: '16px', padding: '24px', marginBottom: '24px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
            <h2 style={{ color: '#1a1a2e', fontSize: '20px', marginBottom: '12px' }}>About this hotel</h2>
            <p style={{ color: '#555', lineHeight: '1.8', fontSize: '15px' }}>{hotel.description}</p>
          </div>

          {/* Amenities */}
          {hotel.amenities && hotel.amenities.length > 0 && (
            <div style={{ background: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
              <h2 style={{ color: '#1a1a2e', fontSize: '20px', marginBottom: '16px' }}>Amenities</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                {hotel.amenities.map((a, i) => (
                  <span key={i} style={{
                    background: '#f0f4ff', color: '#0f3460',
                    padding: '6px 14px', borderRadius: '20px', fontSize: '13px'
                  }}>✓ {a}</span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right - Booking Form */}
        <div>
          <div style={{ background: 'white', borderRadius: '16px', padding: '28px', boxShadow: '0 4px 24px rgba(0,0,0,0.1)', position: 'sticky', top: '20px' }}>

            {submitted ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{ fontSize: '56px', marginBottom: '16px' }}>✅</div>
                <h3 style={{ color: '#1a1a2e', fontSize: '22px', marginBottom: '8px' }}>Booking Requested!</h3>
                <p style={{ color: '#666', fontSize: '14px', lineHeight: '1.6' }}>
                  Thank you! Our team will contact you shortly to confirm your booking.
                </p>
                <Link href="/hotels" style={{
                  display: 'inline-block', marginTop: '20px',
                  background: '#1a1a2e', color: 'white',
                  padding: '12px 24px', borderRadius: '8px',
                  textDecoration: 'none', fontSize: '14px'
                }}>
                  Browse More Hotels
                </Link>
              </div>
            ) : (
              <>
                <h3 style={{ color: '#1a1a2e', fontSize: '20px', marginBottom: '20px', fontWeight: 'bold' }}>Book This Hotel</h3>

                {[
                  { label: 'Full Name *', key: 'customer_name', type: 'text', placeholder: 'Your full name' },
                  { label: 'Phone Number *', key: 'customer_phone', type: 'tel', placeholder: '03xx-xxxxxxx' },
                  { label: 'Email (optional)', key: 'customer_email', type: 'email', placeholder: 'your@email.com' },
                  { label: 'Check-in Date *', key: 'check_in', type: 'date', placeholder: '' },
                  { label: 'Check-out Date *', key: 'check_out', type: 'date', placeholder: '' },
                ].map(field => (
                  <div key={field.key} style={{ marginBottom: '16px' }}>
                    <label style={{ display: 'block', color: '#444', fontSize: '13px', marginBottom: '6px', fontWeight: '600' }}>
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      placeholder={field.placeholder}
                      value={form[field.key]}
                      onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                      style={{
                        width: '100%', padding: '10px 14px',
                        border: '1px solid #e0e0e0', borderRadius: '8px',
                        fontSize: '14px', color: '#333', outline: 'none',
                        boxSizing: 'border-box'
                      }}
                    />
                  </div>
                ))}

                <div style={{ marginBottom: '20px' }}>
                  <label style={{ display: 'block', color: '#444', fontSize: '13px', marginBottom: '6px', fontWeight: '600' }}>
                    Number of Rooms *
                  </label>
                  <input
                    type="number"
                    min="1"
                    max={hotel.available_rooms}
                    value={form.rooms}
                    onChange={e => setForm({ ...form, rooms: parseInt(e.target.value) })}
                    style={{
                      width: '100%', padding: '10px 14px',
                      border: '1px solid #e0e0e0', borderRadius: '8px',
                      fontSize: '14px', color: '#333', outline: 'none',
                      boxSizing: 'border-box'
                    }}
                  />
                </div>

                <button
                  onClick={handleBooking}
                  disabled={submitting}
                  style={{
                    width: '100%', padding: '14px',
                    background: submitting ? '#aaa' : '#1a1a2e',
                    color: 'white', border: 'none',
                    borderRadius: '8px', fontSize: '16px',
                    fontWeight: 'bold', cursor: submitting ? 'not-allowed' : 'pointer'
                  }}
                >
                  {submitting ? 'Submitting...' : 'Request Booking'}
                </button>

                <p style={{ color: '#aaa', fontSize: '12px', textAlign: 'center', marginTop: '12px' }}>
                  Our team will contact you within 24 hours
                </p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: '#1a1a2e', color: '#666', textAlign: 'center', padding: '24px', fontSize: '13px' }}>
        © 2025 LahoreStay — All rights reserved
      </footer>
    </main>
  )
}