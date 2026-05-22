'use client'
import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter, useParams } from 'next/navigation'
import Link from 'next/link'

export default function EditHotel() {
  const router = useRouter()
  const { id } = useParams()
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState({
    name: '', description: '', area: '',
    price_per_night: '', total_rooms: '',
    available_rooms: '', amenities: ''
  })

  useEffect(() => {
    checkAuth()
    fetchHotel()
  }, [id])

  async function checkAuth() {
    const { data: { session } } = await supabase.auth.getSession()
    if (!session) router.push('/admin')
  }

  async function fetchHotel() {
    const { data } = await supabase.from('hotels').select('*').eq('id', id).single()
    if (data) {
      setForm({
        name: data.name || '',
        description: data.description || '',
        area: data.area || '',
        price_per_night: data.price_per_night || '',
        total_rooms: data.total_rooms || '',
        available_rooms: data.available_rooms || '',
        amenities: data.amenities ? data.amenities.join(', ') : ''
      })
    }
    setLoading(false)
  }

  async function handleSave() {
    if (!form.name || !form.area || !form.price_per_night) {
      alert('Please fill name, area and price')
      return
    }
    setSaving(true)
    const { error } = await supabase.from('hotels').update({
      name: form.name,
      description: form.description,
      area: form.area,
      price_per_night: parseFloat(form.price_per_night),
      total_rooms: parseInt(form.total_rooms) || 1,
      available_rooms: parseInt(form.available_rooms) || 1,
      amenities: form.amenities ? form.amenities.split(',').map(a => a.trim()) : []
    }).eq('id', id)

    if (error) {
      alert('Error updating hotel: ' + error.message)
      setSaving(false)
    } else {
      router.push('/admin/hotels')
    }
  }

  const fields = [
    { label: 'Hotel Name *', key: 'name', type: 'text', placeholder: 'e.g. Pearl Continental' },
    { label: 'Area *', key: 'area', type: 'text', placeholder: 'e.g. Gulberg, DHA, The Mall' },
    { label: 'Price Per Night (Rs.) *', key: 'price_per_night', type: 'number', placeholder: 'e.g. 15000' },
    { label: 'Total Rooms', key: 'total_rooms', type: 'number', placeholder: 'e.g. 50' },
    { label: 'Available Rooms', key: 'available_rooms', type: 'number', placeholder: 'e.g. 20' },
    { label: 'Amenities (comma separated)', key: 'amenities', type: 'text', placeholder: 'WiFi, Parking, Pool, Gym' },
  ]

  if (loading) return (
    <div style={{ minHeight: '100vh', background: '#f8f7f4', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <p style={{ color: '#888' }}>Loading hotel...</p>
    </div>
  )

  return (
    <main style={{ minHeight: '100vh', background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link href="/admin/dashboard" style={{ color: '#d4af37', fontSize: '22px', fontWeight: 'bold', textDecoration: 'none' }}>✦ LahoreStay Admin</Link>
        <Link href="/admin/hotels" style={{ color: '#ccc', textDecoration: 'none', fontSize: '14px' }}>← Back to Hotels</Link>
      </nav>

      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '40px 24px' }}>
        <h2 style={{ color: '#1a1a2e', fontSize: '28px', marginBottom: '32px' }}>Edit Hotel</h2>

        <div style={{ background: 'white', borderRadius: '16px', padding: '36px', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
          {fields.map(field => (
            <div key={field.key} style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', color: '#444', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>
                {field.label}
              </label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.key]}
                onChange={e => setForm({ ...form, [field.key]: e.target.value })}
                style={{ width: '100%', padding: '12px 14px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
          ))}

          <div style={{ marginBottom: '28px' }}>
            <label style={{ display: 'block', color: '#444', fontSize: '13px', fontWeight: '600', marginBottom: '8px' }}>
              Description
            </label>
            <textarea
              placeholder="Describe the hotel..."
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              rows={4}
              style={{ width: '100%', padding: '12px 14px', border: '1px solid #e0e0e0', borderRadius: '8px', fontSize: '14px', outline: 'none', boxSizing: 'border-box', resize: 'vertical' }}
            />
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <button
              onClick={handleSave}
              disabled={saving}
              style={{ flex: 1, padding: '14px', background: saving ? '#aaa' : '#1a1a2e', color: 'white', border: 'none', borderRadius: '8px', fontSize: '15px', fontWeight: 'bold', cursor: saving ? 'not-allowed' : 'pointer' }}
            >
              {saving ? 'Saving...' : 'Update Hotel'}
            </button>
            <Link href="/admin/hotels" style={{ padding: '14px 24px', background: '#f0f0f0', color: '#666', borderRadius: '8px', textDecoration: 'none', fontSize: '15px', textAlign: 'center' }}>
              Cancel
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}