import React from 'react'
import { createRoot } from 'react-dom/client'
import {
  BriefcaseBusiness,
  CalendarDays,
  HeartHandshake,
  Home,
  LockKeyhole,
  MessageCircle,
  Shirt,
  ShieldCheck,
  Sofa,
  Sparkles,
  SprayCan,
  Star,
  WandSparkles
} from 'lucide-react'
import './index.css'

const navItems = ['Seu lar', 'Como funciona', 'Nossos cuidados', 'Avaliações', 'Região atendida']

const floatingBenefits = [
  { label: 'Agendamento flexível', icon: CalendarDays },
  { label: 'Atendimento humanizado', icon: HeartHandshake },
  { label: 'Pagamento seguro', icon: LockKeyhole },
  { label: 'Satisfação garantida', icon: Star }
]

const steps = [
  {
    image: '/01.png',
    title: 'Encontre uma equipe próxima',
    description: 'Ativamos sua localização e mostramos as melhores equipes disponíveis perto de você.'
  },
  {
    image: '/02.png',
    title: 'Escolha o dia e horário',
    description: 'Selecione quando a equipe pode ir até o seu lar. Rápido e prático.'
  },
  {
    image: '/03.png',
    title: 'A gente cuida do seu lar',
    description: 'Nossa equipe vai até você e deixa tudo limpinho e organizado.'
  },
  {
    image: '/04.png',
    title: 'Aproveite seu ambiente',
    description: 'Curta seu tempo com quem você ama em um lar mais leve e feliz.'
  }
]

const services = [
  {
    title: 'Limpeza residencial',
    description: 'Do dia a dia à faxina completa.',
    image: '/imagem 1.jpeg',
    icon: Home,
    color: '#2D63FF'
  },
  {
    title: 'Limpeza comercial',
    description: 'Ambientes de trabalho sempre impecáveis.',
    image: '/imagem 2.jpeg',
    icon: BriefcaseBusiness,
    color: '#8FD6C8'
  },
  {
    title: 'Limpeza pós obra',
    description: 'Removemos sujeiras e resíduos da obra.',
    image: '/imagem 3.jpeg',
    icon: Sparkles,
    color: '#FFABB7'
  },
  {
    title: 'Sofás e estofados',
    description: 'Higienização profunda com produtos seguros.',
    image: '/imagem 4.jpeg',
    icon: Sofa,
    color: '#FFE58C'
  },
  {
    title: 'Organização de ambientes',
    description: 'Mais leveza para o seu dia a dia.',
    image: '/imagem 5.jpeg',
    icon: Shirt,
    color: '#CDBBFF'
  }
]

const testimonials = [
  {
    quote: 'Serviço impecável! Minha casa ficou perfeita e o atendimento foi incrível.',
    name: 'Juliana A.',
    location: 'São Paulo - SP',
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=140&q=80'
  },
  {
    quote: 'Equipe pontual, educada e muito caprichosa. Recomendo demais.',
    name: 'Carlos M.',
    location: 'Campinas - SP',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=140&q=80'
  },
  {
    quote: 'Adorei a praticidade do agendamento e a qualidade da limpeza.',
    name: 'Fernanda R.',
    location: 'Curitiba - PR',
    photo: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=140&q=80'
  }
]

function Benefit({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-3">
      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#FFF4BD] ring-4 ring-white/80">
        <Icon className="h-6 w-6 text-ink" strokeWidth={2.1} />
      </span>
      <span className="max-w-[150px] text-[13px] font-extrabold leading-[1.32] text-ink">{children}</span>
    </div>
  )
}

function AvatarStack() {
  const people = [
    'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&q=80',
    'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=96&q=80',
    'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=96&q=80'
  ]

  return (
    <div className="flex items-center gap-5">
      <div className="flex -space-x-3">
        {people.map((src) => (
          <img
            key={src}
            src={src}
            alt=""
            className="h-11 w-11 rounded-full border-[3px] border-white object-cover shadow-sm"
          />
        ))}
      </div>
      <p className="text-[13px] font-extrabold leading-tight text-ink">
        Mais de <strong className="text-electric">2.500</strong>
        <br />
        lares felizes <span className="text-sun">♥</span>
      </p>
    </div>
  )
}

function FloatingBenefits() {
  return (
    <div className="relative z-30 mx-auto -mt-10 w-[calc(100%-2rem)] max-w-[1180px] rounded-[2.15rem] bg-white px-5 py-4 shadow-[0_18px_44px_rgba(13,45,140,0.14)] ring-1 ring-[#0D2D8C]/5 sm:-mt-12 sm:px-7 lg:-mt-14">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
        {floatingBenefits.map(({ label, icon: Icon }, index) => (
          <div
            key={label}
            className={`flex min-h-[72px] items-center gap-4 px-4 py-2 ${
              index > 0 ? 'lg:border-l lg:border-[#0D2D8C]/10' : ''
            } ${index % 2 === 1 ? 'sm:border-l sm:border-[#0D2D8C]/10 lg:border-l' : ''}`}
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center text-electric">
              <Icon className="h-8 w-8" strokeWidth={2.15} />
            </span>
            <span className="text-[13px] font-black leading-tight text-ink sm:max-w-[120px]">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function SectionTitle({ children }) {
  return (
    <div className="section-title mx-auto flex items-center justify-center gap-3 text-center">
      <h2 className="font-groovy text-[clamp(2.15rem,4vw,3.8rem)] font-black uppercase leading-none text-ink">
        {children}
      </h2>
      <WandSparkles className="mt-1 h-9 w-9 text-sun" strokeWidth={2.5} />
    </div>
  )
}

function StepCard({ step, index }) {
  return (
    <article className="relative">
      <div className="relative aspect-square overflow-visible">
        <img src={step.image} alt="" className="h-full w-full object-contain drop-shadow-[0_18px_28px_rgba(13,45,140,0.12)]" />
        {index < steps.length - 1 && (
          <span
            className="step-arrow pointer-events-none absolute right-[-38px] top-12 hidden h-12 w-24 lg:block"
            aria-hidden="true"
          />
        )}
      </div>
      <div className="mt-3 px-2">
        <h3 className="max-w-[230px] text-[1.22rem] font-black leading-[1.1] text-ink">{step.title}</h3>
        <p className="mt-3 max-w-[225px] text-[0.9rem] font-bold leading-relaxed text-ink/72">{step.description}</p>
      </div>
    </article>
  )
}

function ServiceCard({ service }) {
  const Icon = service.icon

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-[1.8rem] bg-white shadow-[0_14px_30px_rgba(13,45,140,0.09)] ring-1 ring-[#0D2D8C]/5 transition duration-300 hover:-translate-y-1">
      <div className="relative">
        <img
          src={service.image}
          alt=""
          className="aspect-[4/5] w-full rounded-t-[1.8rem] object-cover"
        />
        <span
          className="absolute -bottom-7 left-4 grid h-14 w-14 place-items-center rounded-full border-[5px] border-white shadow-[0_10px_20px_rgba(13,45,140,0.16)]"
          style={{ backgroundColor: service.color }}
        >
          <Icon className="h-6 w-6 text-white" strokeWidth={2.3} />
        </span>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-5 pt-10">
        <h3 className="text-[0.95rem] font-black leading-tight text-ink">{service.title}</h3>
        <p className="mt-2 text-[0.78rem] font-bold leading-relaxed text-ink/70">{service.description}</p>
      </div>
    </article>
  )
}

function StatsCard() {
  const stats = [
    ['+2.500', 'lares atendidos'],
    ['98%', 'de satisfação'],
    ['4,9', 'no Google']
  ]

  return (
    <aside className="flex h-full min-h-[360px] flex-col justify-center gap-5 rounded-[2.35rem] bg-[#CFE5FF] p-5 shadow-[inset_0_0_0_1px_rgba(13,45,140,0.04),0_18px_34px_rgba(13,45,140,0.08)]">
      {stats.map(([value, label]) => (
        <div key={value} className="rounded-[1.65rem] bg-white px-5 py-6 text-center shadow-[0_10px_22px_rgba(13,45,140,0.08)]">
          <strong className="block text-[clamp(2rem,3vw,2.85rem)] font-black leading-none text-electric">{value}</strong>
          <span className="mt-1 block text-[0.82rem] font-black text-ink">{label}</span>
          {value === '4,9' && <span className="mt-2 block text-sm leading-none text-sun">★★★★★</span>}
        </div>
      ))}
    </aside>
  )
}

function TestimonialCard({ testimonial, className = '' }) {
  return (
    <article
      className={`flex h-full min-h-0 flex-col bg-transparent p-[clamp(0.65rem,1.25vw,1.05rem)] ${className}`}
    >
      <div className="flex items-center gap-3">
        <img
          src={testimonial.photo}
          alt=""
          className="h-[clamp(2.6rem,4vw,3.35rem)] w-[clamp(2.6rem,4vw,3.35rem)] rounded-full border-[3px] border-[#EAF4FF] object-cover"
        />
        <div>
          <div className="text-[clamp(0.72rem,1.1vw,0.9rem)] leading-none text-sun">★★★★★</div>
          <strong className="mt-1 block text-[clamp(0.78rem,1.1vw,0.92rem)] font-black leading-tight text-ink">
            {testimonial.name}
          </strong>
        </div>
      </div>
      <p className="mt-3 flex-1 text-[clamp(0.74rem,1.05vw,0.94rem)] font-bold leading-snug text-ink/76">"{testimonial.quote}"</p>
      <span className="mt-3 text-[clamp(0.68rem,0.95vw,0.8rem)] font-black leading-tight text-electric">{testimonial.location}</span>
    </article>
  )
}

function TestimonialsSection() {
  return (
    <section className="relative z-0 -mt-1 bg-cream lg:-mt-2">
      <div className="relative w-full overflow-hidden bg-transparent">
        <img src="/quadro.png" alt="" className="mx-auto block h-auto w-full max-w-[1719px]" />

        <div className="pointer-events-none absolute inset-0 hidden lg:block">
          <div className="absolute left-[5.9%] top-[10.5%] w-[21.5%]">
            <h2 className="font-groovy text-[clamp(1.7rem,2vw,2.55rem)] font-black uppercase leading-[0.9] text-ink">
              O que dizem
              <br />
              nossos clientes <span className="client-title-rays" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
            </h2>
          </div>

          <div className="absolute left-[28.45%] top-[7.8%] h-[25.4%] w-[18.9%]">
            <TestimonialCard testimonial={testimonials[0]} />
          </div>
          <div className="absolute left-[50.2%] top-[7.8%] h-[25.4%] w-[18.9%]">
            <TestimonialCard testimonial={testimonials[1]} />
          </div>
          <div className="absolute left-[72.05%] top-[7.8%] h-[25.4%] w-[18.9%]">
            <TestimonialCard testimonial={testimonials[2]} />
          </div>

          <div className="pointer-events-auto absolute left-[6%] top-[51%] w-[42%]">
            <h3 className="whitespace-nowrap font-groovy text-[clamp(1.8rem,2.7vw,3.3rem)] font-black uppercase leading-[0.92] text-ink">
              Pronto para ter um lar
              <br />
              mais leve e aconchegante?
            </h3>
            <p className="mt-4 text-[clamp(0.95rem,1.3vw,1.25rem)] font-extrabold text-ink/80">
              Agende agora e receba uma equipe perto de você.
            </p>
            <a
              href={`https://wa.me/?text=${encodeURIComponent('Olá! Quero agendar uma limpeza para o meu lar.')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-10 inline-flex min-h-[76px] items-center gap-4 rounded-full border-4 border-white bg-[#25D366] px-7 text-[clamp(0.95rem,1.2vw,1.2rem)] font-black text-white shadow-[0_14px_28px_rgba(13,45,140,0.18)] ring-2 ring-ink transition hover:-translate-y-1 hover:bg-[#20bd5a]"
            >
              <span className="grid h-12 w-12 place-items-center rounded-full bg-white text-[#25D366]">
                <MessageCircle className="h-7 w-7 fill-current" strokeWidth={2.2} />
              </span>
              Chamar no WhatsApp
            </a>
          </div>
        </div>

        <div className="block px-5 pb-7 pt-6 sm:px-8 lg:hidden">
          <div className="mb-5 flex justify-center">
            <div>
              <h2 className="font-groovy text-[2.2rem] font-black uppercase leading-[0.92] text-ink">
                O que dizem
                <br />
                nossos clientes <span className="client-title-rays" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              </h2>
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.name} testimonial={testimonial} className="min-h-[168px]" />
            ))}
          </div>
          <div className="mt-8 rounded-[2rem] bg-[#FFF0A9] px-5 py-8">
            <h3 className="font-groovy text-[clamp(1.8rem,7.5vw,2.4rem)] font-black uppercase leading-[0.92] text-ink">
              Pronto para ter um lar
              <br />
              mais leve e aconchegante?
            </h3>
            <p className="mt-3 font-extrabold text-ink/80">Agende agora e receba uma equipe perto de você.</p>
            <a
              href={`https://wa.me/?text=${encodeURIComponent('Olá! Quero agendar uma limpeza para o meu lar.')}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 flex min-h-[68px] items-center justify-center gap-3 rounded-full bg-[#25D366] px-5 font-black text-white shadow-[0_12px_24px_rgba(13,45,140,0.18)]"
            >
              <MessageCircle className="h-7 w-7 fill-current" strokeWidth={2.2} />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function LandingContinuation() {
  return (
    <>
      <div className="relative bg-[#F8FBFF]">
        <FloatingBenefits />

        <section className="relative z-10 -mt-11 overflow-hidden rounded-[48px] bg-[#EAF4FF] px-5 pb-20 pt-28 shadow-[0_18px_44px_rgba(13,45,140,0.08)] sm:px-9 lg:px-12 lg:pb-24">
          <span className="bubble absolute left-[3.8%] top-[9rem] hidden h-8 w-8 rounded-full lg:block" aria-hidden="true" />
          <span className="bubble absolute right-[5.5%] top-[7.5rem] hidden h-16 w-16 rounded-full lg:block" aria-hidden="true" />
          <span className="absolute left-[7%] top-[12rem] hidden text-4xl font-black text-electric/25 lg:block" aria-hidden="true">
            ✧
          </span>
          <span className="absolute right-[7%] top-[20rem] hidden text-5xl font-black text-electric/25 lg:block" aria-hidden="true">
            ♡
          </span>

          <div className="relative mx-auto max-w-[1180px]">
            <SectionTitle>Como funciona</SectionTitle>

            <div className="mt-9 grid gap-x-7 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((step, index) => (
                <StepCard key={step.title} step={step} index={index} />
              ))}
            </div>

            <div className="mt-20 flex items-center gap-6">
              <span className="h-px flex-1 bg-ink/12" />
              <SectionTitle>Nossos cuidados</SectionTitle>
              <span className="h-px flex-1 bg-ink/12" />
            </div>

            <div className="mt-9 grid gap-8 lg:grid-cols-[1fr_220px] xl:grid-cols-[1fr_250px]">
              <div className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
                {services.map((service) => (
                  <ServiceCard key={service.title} service={service} />
                ))}
              </div>
              <StatsCard />
            </div>
          </div>
        </section>
      </div>
      <TestimonialsSection />
    </>
  )
}

function App() {
  const [nearbyEnabled, setNearbyEnabled] = React.useState(true)

  return (
    <main className="min-h-screen overflow-hidden bg-cream text-ink">
      <section className="relative min-h-screen overflow-hidden px-5 pb-8 pt-6 sm:px-9 lg:px-12">
        <img
          src="/banner.png"
          alt=""
          aria-hidden="true"
          className="hero-banner absolute left-0 h-auto w-full max-w-none"
        />
        <div className="pointer-events-none absolute inset-y-0 left-0 w-[58%] bg-gradient-to-r from-white/55 via-white/20 to-transparent lg:hidden" />

        <header className="relative z-20 grid items-center gap-5 lg:grid-cols-[auto_1fr_auto] xl:gap-7">
          <div className="flex shrink-0 items-center gap-4 xl:gap-5">
            <img src="/logo-cropped.png" alt="Mobly" className="h-[64px] w-auto shrink-0 object-contain sm:h-[76px]" />
            <span className="hidden h-12 w-[2px] shrink-0 rounded-full bg-ink/55 sm:block" />
            <p className="hidden max-w-[92px] shrink-0 text-[13px] font-extrabold leading-tight sm:block">
              Cuidamos
              <br />
              do seu lar
            </p>
          </div>

          <nav className="hidden min-w-0 items-center justify-center gap-6 whitespace-nowrap text-[12px] font-black leading-none lg:flex xl:gap-8 xl:text-[13px]">
            {navItems.map((item) => (
              <a key={item} href="#" className="transition hover:text-electric">
                {item}
              </a>
            ))}
          </nav>

          <button
            type="button"
            aria-pressed={nearbyEnabled}
            onClick={() => setNearbyEnabled((active) => !active)}
            className="nearby-toggle hidden shrink-0 items-center gap-3 rounded-full bg-white py-2 pl-2 pr-4 text-left text-[10px] font-black leading-tight text-ink shadow-soft ring-1 ring-ink/5 transition hover:-translate-y-0.5 sm:flex"
          >
            <span className={`nearby-switch ${nearbyEnabled ? 'is-on' : 'is-off'}`} aria-hidden="true">
              <span className={`nearby-switch-knob ${nearbyEnabled ? 'is-on' : ''}`}>
                <span className="sponge-art" />
              </span>
            </span>
            <span>
              Ache uma
              <br />
              equipe próxima
            </span>
          </button>
        </header>

        <div className="relative z-10 flex min-h-[calc(100vh-106px)] items-center pt-8 lg:pt-0">
          <div className="max-w-[560px] lg:pl-5">
            <h1 className="relative font-groovy text-[clamp(3rem,6.45vw,6.45rem)] font-black uppercase leading-[0.86] tracking-normal">
              <span className="title-rays" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="block">SUA CASA</span>
              <span className="block">COM CARA</span>
              <span className="block text-electric">DE NOVA.</span>
            </h1>

            <p className="mt-7 max-w-[550px] text-[clamp(1.02rem,1.45vw,1.55rem)] font-extrabold leading-snug text-ink">
              Mais que limpeza, entregamos <span className="text-electric">cuidado,</span>
              <br className="hidden sm:block" />
              <span className="text-electric">confiança e tranquilidade</span> para o seu dia a dia.
            </p>

            <div className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
              <Benefit icon={ShieldCheck}>
                Equipes verificadas
                <br />e treinadas
              </Benefit>
              <Benefit icon={SprayCan}>
                Produtos profissionais
                <br />e seguros
              </Benefit>
            </div>

            <div id="agenda" className="mt-9 flex flex-wrap items-center gap-5 sm:gap-7">
              <a
                href="#"
                className="flex min-h-[78px] min-w-[270px] items-center justify-center rounded-[2.35rem] bg-ink px-10 text-[21px] font-black text-white shadow-[0_16px_0_rgba(13,45,140,0.08),0_20px_36px_rgba(13,45,140,0.24)] transition hover:bg-[#09246f]"
              >
                Agende agora
              </a>
              <AvatarStack />
            </div>
          </div>
        </div>
      </section>
      <LandingContinuation />
    </main>
  )
}

createRoot(document.getElementById('root')).render(<App />)
