export default function App() {
  const services = [
    "Home Interior Design",
    "Modular Kitchen Solutions",
    "Bedroom & Wardrobe Design",
    "False Ceiling & Lighting",
    "Office & Commercial Interiors",
    "Renovation & Custom Woodwork",
  ]

  const projects = [
    {
      title: "Luxury Living Room Makeover",
      type: "Residential Interior",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Modern Modular Kitchen Setup",
      type: "Kitchen Design",
      image:
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80",
    },
    {
      title: "Space-Smart Bedroom Transformation",
      type: "Bedroom Interior",
      image:
        "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80",
    },
  ]

  const process = ["Consultation", "Site Visit", "Design Planning", "Execution", "Final Handover"]

  const highlights = [
    "Google Rated Local Interior Business",
    "Residential & Commercial Projects",
    "Delhi NCR Service Coverage",
    "End-to-End Interior Execution",
  ]

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-white font-sans">
      <div className="fixed bottom-5 right-5 z-50 hidden md:block">
        <a
          href="https://wa.me/919870543881"
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-[#C8A56A] px-6 py-3 text-sm font-semibold text-black shadow-2xl transition hover:scale-[1.03]"
        >
          WhatsApp Now
        </a>
      </div>

      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0B0B0B]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#C8A56A]">A To Z Interior India</p>
            <p className="text-xs text-white/55">Interior Design & Interior Works • Delhi NCR</p>
          </div>
          <nav className="hidden gap-8 text-sm text-white/75 md:flex">
            <a href="#">Home</a>
            <a href="#services">Services</a>
            <a href="#projects">Projects</a>
            <a href="#process">Process</a>
            <a href="#contact">Contact</a>
          </nav>
          <a
            href="tel:+919870543881"
            className="rounded-full border border-[#C8A56A] px-5 py-2 text-sm font-medium text-[#F5F0E8] transition hover:bg-[#C8A56A] hover:text-black"
          >
            Free Site Consultation
          </a>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-black/45" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1800&q=80')",
          }}
        />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-2 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-center">
            <div className="mb-5 flex flex-wrap gap-3">
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-[#C8A56A]">
                5.0 Google Rated
              </span>
              <span className="rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.25em] text-white/70">
                Serving Delhi NCR
              </span>
            </div>
            <h1 className="max-w-2xl text-4xl font-semibold leading-tight md:text-6xl">
              A To Z Interior India — Smart Interior Design & Interior Works in Delhi NCR
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-white/70 md:text-lg">
              We design elegant, practical, and space-efficient interiors for residential and commercial spaces — from modular kitchens and bedrooms to complete home and office transformations.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
              <a
                href="tel:+919870543881"
                className="rounded-full bg-[#C8A56A] px-7 py-3 text-sm font-semibold text-black transition hover:scale-[1.02] text-center"
              >
                Get Free Consultation
              </a>
              <a
                href="tel:+919870543881"
                className="rounded-full border border-white/20 px-7 py-3 text-sm font-medium text-white transition hover:bg-white/10 text-center"
              >
                Call +91 98705 43881
              </a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 md:grid-cols-4">
              {[
                ["5.0", "Google Rating"],
                ["Delhi NCR", "Coverage"],
                ["Residential", "Projects"],
                ["Commercial", "Projects"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                  <p className="text-lg font-semibold text-[#F5F0E8]">{value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/50">{label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="relative flex items-center justify-center">
            <div className="relative w-full max-w-xl overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-3 shadow-2xl backdrop-blur">
              <img
                src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80"
                alt="Luxury interior showcase"
                className="h-[540px] w-full rounded-[1.5rem] object-cover"
              />
              <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/10 bg-black/70 px-5 py-4 backdrop-blur-md">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-[#C8A56A]">A To Z Interior India</p>
                    <p className="mt-2 text-lg font-medium text-[#F5F0E8]">Elegant design. Practical execution.</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-right">
                    <p className="text-sm font-semibold text-[#F5F0E8]">5.0 ★</p>
                    <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">Google Reviews</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {highlights.map((item) => (
            <div key={item} className="rounded-2xl border border-white/10 bg-[#121212] px-5 py-4 text-sm text-white/70">
              {item}
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-[#C8A56A]">Our Services</p>
            <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Complete interior solutions tailored to your space</h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-white/60 md:text-base">
            From single-room upgrades to complete property transformations, we create functional, premium, and visually balanced interiors that fit your lifestyle and business needs.
          </p>
        </div>
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <div key={service} className="rounded-[1.75rem] border border-white/10 bg-[#151515] p-7 transition hover:-translate-y-1 hover:border-[#C8A56A]/40 hover:bg-[#181818]">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#C8A56A]/10 text-[#C8A56A]">✦</div>
              <h3 className="text-xl font-medium text-[#F5F0E8]">{service}</h3>
              <p className="mt-3 text-sm leading-7 text-white/60">
                Thoughtful planning, efficient layouts, quality finishes, and reliable execution for spaces that feel premium and practical.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="bg-[#111111] px-6 py-20 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#C8A56A]">Featured Work</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">A design style your clients can instantly trust</h2>
            </div>
            <button className="rounded-full border border-white/15 px-5 py-2 text-sm text-white/80 hover:bg-white/5">
              View More Projects
            </button>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <div key={project.title} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-black/20">
                <div className="overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs uppercase tracking-[0.25em] text-[#C8A56A]">{project.type}</p>
                  <h3 className="mt-2 text-xl font-medium text-[#F5F0E8]">{project.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/60">
                    Clean design language, practical space utilization, and finish-focused execution that elevates everyday living.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2 lg:px-10">
        <div className="overflow-hidden rounded-[2rem] border border-white/10">
          <img
            src="https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1400&q=80"
            alt="Interior work showcase"
            className="h-full min-h-[460px] w-full object-cover"
          />
        </div>
        <div className="flex flex-col justify-center">
          <p className="text-sm uppercase tracking-[0.3em] text-[#C8A56A]">Why Clients Choose Us</p>
          <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Design that looks premium. Execution that feels dependable.</h2>
          <p className="mt-6 text-base leading-8 text-white/65">
            A To Z Interior India is positioned as a local interior design and execution partner for clients who want stylish, functional, and detail-driven spaces without unnecessary complexity.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Custom Layout Planning",
              "Space Optimization Focus",
              "Material & Finish Guidance",
              "On-Site Work Supervision",
              "Residential & Office Expertise",
              "End-to-End Project Support",
            ].map((point) => (
              <div key={point} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-sm text-white/80">
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="process" className="bg-[#F5F0E8] px-6 py-20 text-black lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#8A6B3D]">How We Work</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">A clear and professional process from start to finish</h2>
            </div>
            <p className="max-w-xl text-sm leading-7 text-black/60 md:text-base">
              Our process is designed to keep every project smooth, transparent, and focused on quality — from consultation and planning to execution and final handover.
            </p>
          </div>
          <div className="grid gap-5 md:grid-cols-5">
            {process.map((step, index) => (
              <div key={step} className="rounded-[1.5rem] border border-black/10 bg-white p-6 shadow-sm">
                <p className="text-xs uppercase tracking-[0.25em] text-[#8A6B3D]">Step {index + 1}</p>
                <h3 className="mt-3 text-lg font-semibold">{step}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#FCF9F4] px-6 py-20 text-black lg:px-10">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#8A6B3D]">Google Reviews</p>
              <h2 className="mt-3 text-3xl font-semibold md:text-5xl">Real feedback that builds instant trust</h2>
            </div>
            <div className="rounded-2xl border border-black/10 bg-white px-5 py-4 text-sm text-black/70">
              <p className="font-semibold">5.0 ★ Rating</p>
              <p>Trusted local interior service in New Delhi</p>
            </div>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {[
              '“He transformed my small room to a spacious room.”',
              '“Highly professional, work with dedication and perfection.”',
            ].map((review, i) => (
              <div key={i} className="rounded-[1.75rem] border border-black/10 bg-white p-8 shadow-sm">
                <p className="text-lg leading-8 text-black/80">{review}</p>
                <div className="mt-6 flex items-center justify-between">
                  <p className="text-sm font-medium">Verified Google Review</p>
                  <p className="text-sm text-[#8A6B3D]">★★★★★</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-r from-[#171717] to-[#101010] p-8 md:p-12">
          <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-[#C8A56A]">Book a Free Consultation</p>
              <h2 className="mt-4 text-3xl font-semibold md:text-5xl">Ready to upgrade your home or office interior?</h2>
              <p className="mt-5 max-w-xl text-base leading-8 text-white/65">
                Let’s discuss your space, style, budget, and requirements. We’ll help you plan a premium interior solution that fits both function and aesthetics.
              </p>
            </div>
            <div className="grid gap-4">
              <a
                href="tel:+919870543881"
                className="rounded-full bg-[#C8A56A] px-6 py-4 text-sm font-semibold text-black text-center"
              >
                Call Now • +91 98705 43881
              </a>
              <a
                href="https://wa.me/919870543881"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/15 px-6 py-4 text-sm font-medium text-white text-center"
              >
                WhatsApp for Instant Response
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer id="contact" className="border-t border-white/10 bg-[#080808] px-6 py-12 pb-24 lg:px-10 md:pb-12">
        <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#C8A56A]">A To Z Interior India</p>
            <p className="mt-4 text-sm leading-7 text-white/60">
              Premium interior design and interior execution solutions for homes, offices, and commercial spaces across New Delhi and Delhi NCR.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Quick Links</h3>
            <div className="mt-4 space-y-3 text-sm text-white/60">
              <p>Home</p>
              <p>Services</p>
              <p>Projects</p>
              <p>Process</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Contact</h3>
            <div className="mt-4 space-y-3 text-sm text-white/60">
              <p>+91 98705 43881</p>
              <p>H No. 2073, Sangam Vihar, New Delhi</p>
              <p>Near Asthal Mandir Road</p>
              <p>Mon–Sat • 10:00 AM onwards</p>
            </div>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-white/80">Service Areas</h3>
            <div className="mt-4 space-y-3 text-sm text-white/60">
              <p>New Delhi</p>
              <p>South Delhi</p>
              <p>Delhi NCR</p>
              <p>Residential & Commercial Projects</p>
            </div>
          </div>
        </div>
      </footer>

      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-[#0B0B0B]/95 p-3 backdrop-blur md:hidden">
        <div className="grid grid-cols-2 gap-3">
          <a
            href="tel:+919870543881"
            className="rounded-full bg-[#C8A56A] px-4 py-3 text-sm font-semibold text-black text-center"
          >
            Call Now
          </a>
          <a
            href="https://wa.me/919870543881"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/15 px-4 py-3 text-sm font-medium text-white text-center"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}