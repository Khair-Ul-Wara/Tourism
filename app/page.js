import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ minHeight: '100vh', background: '#f8f7f4', fontFamily: 'Georgia, serif' }}>

      {/* Navbar */}
      <nav style={{ background: '#1a1a2e', padding: '18px 40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1 style={{ color: '#d4af37', fontSize: '24px', fontWeight: 'bold', margin: 0, letterSpacing: '1px' }}>✦ LahoreStay</h1>
        <Link href="/hotels" style={{ background: '#d4af37', color: '#1a1a2e', padding: '10px 24px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px' }}>
          Browse Hotels
        </Link>
      </nav>

      {/* Hero */}
      <div style={{ background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)', padding: '100px 40px', textAlign: 'center' }}>
        <p style={{ color: '#d4af37', fontSize: '13px', letterSpacing: '4px', marginBottom: '16px' }}>WELCOME TO LAHORE</p>
        <h2 style={{ color: 'white', fontSize: '52px', fontWeight: 'bold', marginBottom: '16px', lineHeight: '1.2' }}>
          Your Perfect Stay<br />Awaits You
        </h2>
        <p style={{ color: '#aaa', fontSize: '18px', marginBottom: '40px' }}>
          Discover and book the finest hotels in Lahore
        </p>
        <Link href="/hotels" style={{
          background: '#d4af37', color: '#1a1a2e',
          padding: '16px 40px', borderRadius: '6px',
          textDecoration: 'none', fontWeight: 'bold', fontSize: '16px',
          letterSpacing: '1px'
        }}>
          EXPLORE HOTELS
        </Link>
      </div>

      {/* Features */}
      <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '80px 24px' }}>
        <p style={{ color: '#d4af37', fontSize: '12px', letterSpacing: '3px', textAlign: 'center', marginBottom: '12px' }}>WHY CHOOSE US</p>
        <h3 style={{ color: '#1a1a2e', fontSize: '32px', fontWeight: 'bold', textAlign: 'center', marginBottom: '48px' }}>
          The LahoreStay Difference
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px' }}>
          {[
            { icon: '🏨', title: 'Verified Hotels', desc: 'Every hotel is personally vetted and verified by our team for quality and comfort.' },
            { icon: '📞', title: 'Personal Support', desc: 'Our team personally contacts you after every booking to ensure a smooth experience.' },
            { icon: '💰', title: 'Best Rates', desc: 'Get the best prices directly with no hidden fees or surprise charges.' },
          ].map((f, i) => (
            <div key={i} style={{ background: 'white', borderRadius: '16px', padding: '32px', textAlign: 'center', boxShadow: '0 2px 16px rgba(0,0,0,0.06)' }}>
              <div style={{ fontSize: '40px', marginBottom: '16px' }}>{f.icon}</div>
              <h4 style={{ color: '#1a1a2e', fontSize: '18px', fontWeight: 'bold', marginBottom: '10px' }}>{f.title}</h4>
              <p style={{ color: '#777', fontSize: '14px', lineHeight: '1.7' }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ background: '#1a1a2e', padding: '80px 40px', textAlign: 'center' }}>
        <p style={{ color: '#d4af37', fontSize: '12px', letterSpacing: '3px', marginBottom: '12px' }}>READY TO BOOK?</p>
        <h3 style={{ color: 'white', fontSize: '36px', fontWeight: 'bold', marginBottom: '16px' }}>
          Find Your Hotel Today
        </h3>
        <p style={{ color: '#aaa', fontSize: '16px', marginBottom: '32px' }}>
          Browse our curated selection of Lahore's finest hotels
        </p>
        <Link href="/hotels" style={{
          background: '#d4af37', color: '#1a1a2e',
          padding: '14px 36px', borderRadius: '6px',
          textDecoration: 'none', fontWeight: 'bold', fontSize: '15px'
        }}>
          Browse Hotels
        </Link>
      </div>

      {/* Footer */}
      <footer style={{ background: '#111', color: '#555', textAlign: 'center', padding: '24px', fontSize: '13px' }}>
        © 2025 LahoreStay — All rights reserved
      </footer>
    </main>
  )
}