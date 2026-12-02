// app/page.tsx
import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import MenuSection from '@/components/MenuSection'
import CartBar from '@/components/CartBar'
import { ONLINE_ORDERING_ENABLED } from '@/lib/config'

export default function Home() {
  return (
    <>
      <Navbar />
      <main style={{ background: '#111', minHeight: '100vh' }}>
        <Hero />
        <MenuSection />
        {/* Om oss */}
        <section id="om-oss" style={{ background: '#151515', padding: '56px 24px', borderTop: '1px solid #222' }}>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            <h2 style={{ color: '#7DC61F', fontWeight: 900, fontSize: '28px', marginBottom: '20px', textAlign: 'center' }}>
              Om Din Kebab og Pizza på Lambertseter
            </h2>
            <p style={{ color: '#ccc', fontSize: '16px', lineHeight: 1.75, marginBottom: '16px' }}>
              Din Kebab og Pizza er nabolagets kebab- og pizzasjappe i Feltspatveien 25 på Lambertseter,
              i bydel Nordstrand i Oslo. Hos oss får du saftig kebab i pitabrød, rull eller på tallerken,
              nystekt pizza med rause fyll – som vår egen Lambertseter Spesial – og burgere med pommes frites.
            </p>
            <p style={{ color: '#ccc', fontSize: '16px', lineHeight: 1.75, marginBottom: '16px' }}>
              Vi lager alt på bestilling, og maten er perfekt som takeaway. Ring inn bestillingen din, så er den
              klar til henting når du kommer. Mange av gjestene våre kommer fra Lambertseter, Nordstrand, Karlsrud,
              Munkelia og Bergkrystallen – enten det er en rask lunsj, middag til hele familien eller sen kveldsmat.
            </p>
            <p style={{ color: '#ccc', fontSize: '16px', lineHeight: 1.75 }}>
              Vi har åpent hver dag til kl. 23:00 og en vurdering på ⭐ 4.8 fra fornøyde gjester.
              Velkommen innom for den beste kebaben og pizzaen på Lambertseter!
            </p>
          </div>
        </section>

        {/* Finn oss */}
        <section id="finn-oss" style={{ background: '#0a0a0a', padding: '40px 24px', textAlign: 'center' }}>
          <h2 style={{ color: '#7DC61F', fontWeight: 900, fontSize: '24px', marginBottom: '16px' }}>
            📍 Finn oss
          </h2>
          <p style={{ color: '#ccc', fontSize: '16px', marginBottom: '8px' }}>📍 Feltspatveien 25, 1155 Oslo</p>
          <p style={{ color: '#ccc', fontSize: '16px', marginBottom: '8px' }}>📞 <a href="tel:+4722284000" style={{ color: '#7DC61F' }}>+47 22 28 40 00</a></p>
          <p style={{ color: '#ccc', fontSize: '16px', marginBottom: '8px' }}>🕐 Man–Fre: 11:00–23:00 · Lør–Søn: 12:00–23:00</p>
          <p style={{ color: '#666', fontSize: '13px', marginTop: '16px' }}>
            {ONLINE_ORDERING_ENABLED ? 'Bestill online og hent i restauranten.' : 'Ring oss for å bestille – nettbestilling er midlertidig stengt.'}
          </p>
        </section>
      </main>
      <CartBar />
    </>
  )
}
