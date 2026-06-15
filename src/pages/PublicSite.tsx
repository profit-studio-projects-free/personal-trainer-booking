import { useEffect, useRef, useState } from 'react'
import Navbar from '../components/public/Navbar'
import Hero from '../components/public/Hero'
import Services from '../components/public/Services'
import About from '../components/public/About'
import Booking from '../components/public/Booking'
import Footer from '../components/public/Footer'
import { supabase } from '../lib/supabase'
import type {
  BlockedDate,
  BusinessHour,
  Service,
  TrainerSettings,
} from '../types/database'

export default function PublicSite() {
  const [services, setServices] = useState<Service[]>([])
  const [businessHours, setBusinessHours] = useState<BusinessHour[]>([])
  const [blockedDates, setBlockedDates] = useState<BlockedDate[]>([])
  const [settings, setSettings] = useState<TrainerSettings | null>(null)
  const [loadingServices, setLoadingServices] = useState(true)
  const [preselected, setPreselected] = useState<Service | null>(null)
  const bookingRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let mounted = true
    Promise.all([
      supabase.from('services').select('*').eq('is_active', true).order('price', { ascending: true }),
      supabase.from('business_hours').select('*').order('weekday', { ascending: true }),
      supabase.from('blocked_dates').select('*'),
      supabase.from('trainer_settings').select('*').limit(1).maybeSingle(),
    ]).then(([svcRes, hoursRes, blkRes, setRes]) => {
      if (!mounted) return
      if (!svcRes.error) setServices((svcRes.data ?? []) as Service[])
      if (!hoursRes.error) setBusinessHours((hoursRes.data ?? []) as BusinessHour[])
      if (!blkRes.error) setBlockedDates((blkRes.data ?? []) as BlockedDate[])
      if (!setRes.error) setSettings((setRes.data as TrainerSettings) ?? null)
      setLoadingServices(false)
    })
    return () => {
      mounted = false
    }
  }, [])

  const scrollToId = (id: string) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSelectService = (s: Service) => {
    setPreselected(s)
    setTimeout(() => scrollToId('booking'), 100)
  }

  return (
    <div className="min-h-screen bg-ink-950 text-bone-100">
      <Navbar
        onBookClick={() => scrollToId('booking')}
        onNav={scrollToId}
        trainerName={settings?.trainer_name}
      />
      <main>
        <Hero
          onBookClick={() => scrollToId('booking')}
          onLearnMore={() => scrollToId('about')}
          trainerName={settings?.trainer_name}
        />
        <Services services={services} loading={loadingServices} onSelect={handleSelectService} />
        <About trainerName={settings?.trainer_name} onCta={() => scrollToId('booking')} />
        <div ref={bookingRef}>
          <Booking
            services={services}
            businessHours={businessHours}
            blockedDates={blockedDates}
            settings={settings}
            preselectedService={preselected}
            onClearPreselect={() => setPreselected(null)}
          />
        </div>
      </main>
      <Footer settings={settings} onBookClick={() => scrollToId('booking')} />
    </div>
  )
}
