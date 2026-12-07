import React, { useEffect, useMemo, useState } from 'react'
import Container from '@mui/material/Container'
import Button from '@mui/material/Button'

import AppBarNav from './components/AppBarNav.jsx'
import Hero from './components/Hero.jsx'
import SectionSeparator from "./components/SectionSeparator";

import CeremonyCard from './components/CeremonyCard.jsx'
import ReceptionCard from './components/ReceptionCard.jsx'
import ReligiousCard from './components/ReligiousCard.jsx'
import GalleryShowcasePro from './components/GalleryGrid.jsx'
import AppFooter from './components/AppFooter.jsx'
import ReligiousDetails from './components/ReligiousDetails.jsx';

import Preloader from './components/Preloader.jsx'
import cfg from './config.js'
import './styles.css'

export default function App() {
  const [now, setNow] = useState(new Date())
  const [loading, setLoading] = useState(true)

  const countdown = useMemo(() => {
    const target = new Date('2027-02-06T13:00:00-06:00')
    const diff = Math.max(0, target - now)
    return {
      days: Math.floor(diff / 86400000),
      hours: Math.floor((diff % 86400000) / 3600000),
      minutes: Math.floor((diff % 3600000) / 60000),
    }
  }, [now])

  const religiousCeremony = {
    date: "Sábado 6 de febrero de 2027",
    time: "1:00 PM",
    addressText: "Parroquia de la Virgen de la Soledad, Fundadores 205, Centro, 71980 Puerto Escondido, Oax., México",
    placeUrl: "https://www.google.com/maps/search/?api=1&query=Parroquia%20de%20la%20Virgen%20de%20la%20Soledad%20Fundadores%20205%20Centro%2071980%20Puerto%20Escondido%20Oax.%20M%C3%A9xico",
    icsStart: "20270206T130000",
    icsSummary: "Boda religiosa — Aidali y Jorge",
    icsDescription: "Boda religiosa",
    icsLocation: "Parroquia de la Virgen de la Soledad, Fundadores 205, Centro, 71980 Puerto Escondido, Oax., México",
  };

  const whatsappUrl = useMemo(() => {
    const msg =
      `Hola, quiero confirmar mi asistencia a la ceremonia religiosa.` +
      `\nFecha: ${religiousCeremony.date}` +
      `\nHora: ${religiousCeremony.time}` +
      `\nDirección: ${religiousCeremony.addressText}` +
      `\n\nNombre: ` +
      `\nAcompañantes: `;
    return `https://wa.me/522229995285?text=${encodeURIComponent(msg)}`;
  }, [])

  const shareUrl = useMemo(() => {
    const url = encodeURIComponent(window.location.href)
    const msg = encodeURIComponent('¡Estás invitad@ a nuestra boda religiosa!')
    return `https://wa.me/?text=${msg}%20${url}`
  }, [])

  useEffect(() => {
    // Reveal al hacer scroll
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in') })
    }, { threshold: .15 })
    document.querySelectorAll('.reveal').forEach(el => io.observe(el))
    const t = setInterval(() => setNow(new Date()), 1000 * 30)

    // Pre-carga de imágenes clave; cuando termine, abrimos paneles
    const urls = [cfg.heroImage, ...(cfg.buffetPhotos.slice(0, 2) || [])]
    Promise.all(urls.map(preloadImage)).catch(() => { }).finally(() => {
      // breve pausa para que se vea el efecto de apertura
      setTimeout(() => setLoading(false), 300)
    })
    return () => clearInterval(t)
  }, [])

  const go = (selector) => {
    const el = document.querySelector(selector)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <>
      {/* Loader de paneles (cubre y abre) */}
      <Preloader loading={loading} minShowMs={2000} />

      {/* Contenido completo siempre renderizado */}
      <Hero
        cfg={{
          heroImage: "/foto_1.jpg",
          couple: "A & J",
          date: "Sábado 6 de febrero, 2027",
          time: "01:00 PM",
        }}
        countdown={countdown}
        targetId="ceremonia"
      />
      <Container maxWidth="md" sx={{ pb: 6 }}>
        <CeremonyCard cfg={religiousCeremony} whatsappUrl={whatsappUrl} />
        <section id="convivencia" style={{ margin: 0, padding: "clamp(24px, 5vw, 64px) 16px", background: "linear-gradient(135deg, rgba(28,49,68,.86), rgba(59,85,112,.68)), url(/img/hotel/h1.jpg) center/cover", color: "#fff", width: "100vw", marginInline: "calc(50% - 50vw)", boxSizing: "border-box" }}>
          <div style={{ maxWidth: 1120, margin: "auto", padding: "clamp(20px, 4vw, 48px)", background: "rgba(255,255,255,.14)", border: "1px solid rgba(255,255,255,.35)", borderRadius: 20, backdropFilter: "blur(10px)", boxSizing: "border-box" }}>
            <p style={{ letterSpacing: 2, textTransform: "uppercase" }}>Convivencia previa a la recepción</p>
            <h2 className="serif">Hotel El Mirador · Área de albercas</h2>
            <p><strong>Sábado 6 de febrero de 2027 · 3:30 PM</strong></p>
            <p>Pequeña convivencia en el área de albercas del hotel.</p>
            <p><strong>Dirección:</strong> Carretera Costera del Pacífico 113 Centro, Supermanzana Sector, Hidalgo, 71980 Puerto Escondido, Oax.</p>
            <Button href="https://www.google.com/maps/search/?api=1&query=Hotel%20El%20Mirador%20Carretera%20Costera%20del%20Pac%C3%ADfico%20113%20Puerto%20Escondido" target="_blank" rel="noopener noreferrer" variant="outlined" sx={{ color: "white", borderColor: "white" }}>Abrir en Google Maps</Button>
          </div>
        </section>
        <ReceptionCard
          cfg={{
            venueName: "Restaurante La Terraza Zicatela",
            receptionTime: "5:00 PM",
            addressText: "Av. Del Morro 15, Playa Zicatela, 70934 Puerto Escondido, Oax.",
            placeUrl: "https://www.google.com/maps/search/?api=1&query=Restaurante%20La%20Terraza%20Zicatela%20Av.%20Del%20Morro%2015%20Puerto%20Escondido",
            coverUrl: "/casa_frida.jpg",
          }}
        />
        <ReligiousCard
          ceremony={{
            date: "Sábado 6 de febrero de 2027.",
            church: "Parroquia de la Virgen de la Soledad",
            address: "Fundadores 205, Centro, 71980 Puerto Escondido, Oax.",
            notes: "Boda destino en la costa: ceremonia religiosa a la 1:00 PM, convivencia en el Hotel El Mirador a las 3:30 PM y recepción con ceremonia simbólica a las 5:00 PM.",
          }}
          packages={[
            { name: "Estándar · 1 cama matrimonial", capacity: "Hasta 2 personas", price: 0 }, // ← pon $ aquí
            { name: "Estándar · 2 camas matrimoniales", capacity: "Hasta 4 personas", price: 0 },
            { name: "Superior · 1 cama King Size", capacity: "Hasta 2 personas", price: 0 },
            { name: "Superior · 2 camas matrimoniales", capacity: "Hasta 4 personas", price: 0 },
            { name: "Superior · 3 camas matrimoniales", capacity: "Hasta 6 personas", price: 0 },
          ]}
          transport={{
            from: "Salida grupal desde Puebla",
            note: "Transporte seguro. Cupo limitado.",
            cta: null,
          }}
        />
        <ReligiousDetails
          coverUrl="/img/mapa_zicatela.jpg"
          hotelPhotos={[
            "/img/hotel/h1.jpg",
            "/img/hotel/h2.jpg",
            "/img/hotel/h3.jpg",
          ]}
        />
        <GalleryShowcasePro
          video={{ src: "/img/dali/dali_3.mp4?v=5d5e9cca", poster: "/img/dali/dali_1.jpg", caption: "" }}
          images={[
            { src: "/img/dali/dali_1.jpg", caption: "" },
            { src: "/img/dali/dali_2.jpg", caption: "" },
            { src: "/img/dali/dali_4.jpg", caption: "" },
            { src: "/img/dali/dali_5.jpg", caption: "" },
            { src: "/img/dali/dali_6.jpg", caption: "" },
            { src: "/img/dali/dali_7.jpg", alt: "Manos y anillos de los novios", caption: "" },
            { src: "/img/dali/dali_8.jpg", alt: "Retrato de los novios en su boda civil", caption: "" },
            { src: "/img/dali/dali_9.jpg", alt: "Los novios frente al árbol navideño", caption: "" },
          ]}
          bgImage="/img/dali/dali_2.jpg"   // opcional, si tienes una panorámica
          rounded={16}
          backdrop="petals"
          accent="#CD6F83"
        />

      </Container>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        style={{
          position: 'fixed', right: 18, bottom: 18,
          background: '#25D366', color: '#fff',
          width: 56, height: 56, borderRadius: '50%',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          textDecoration: 'none', fontWeight: 700
        }}
        aria-label="Confirmar por WhatsApp"
      >
        WA
      </a>

      <AppFooter />
    </>
  )
}

/* helpers */
function preloadImage(url) {
  return new Promise((res, rej) => {
    const img = new Image()
    img.onload = res; img.onerror = rej; img.src = url
  })
}

