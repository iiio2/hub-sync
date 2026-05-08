import './App.css'

function App() {
  return (
    <div className="page">
      {/* Ambient glow */}
      <div className="glow glow-1" aria-hidden="true" />
      <div className="glow glow-2" aria-hidden="true" />

      {/* Left rail */}
      <aside className="rail">
        <a className="brand" href="#">
          <div className="brand-mark">
            <span className="brand-text">HubSync</span>
            <svg viewBox="0 0 32 16" className="brand-icon" aria-hidden="true">
              <path d="M2 8 Q8 2 16 8 T30 8" stroke="#6c5cff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <path d="M2 12 Q8 6 16 12 T30 12" stroke="#6c5cff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6"/>
            </svg>
          </div>
        </a>

        <div className="rail-divider" />

        <a className="rail-email" href="mailto:hubsyncservice@gmail.com">
          <span className="rail-dot" />
          hubsyncservice@gmail.com
        </a>

        <div className="rail-spacer" />

        <ul className="socials">
          <li><a href="#" aria-label="Facebook"><FacebookIcon /></a></li>
          <li><a href="#" aria-label="Instagram"><InstagramIcon /></a></li>
          <li><a href="#" aria-label="X"><XIcon /></a></li>
          <li><a href="#" aria-label="Pinterest"><PinterestIcon /></a></li>
          <li><a href="#" aria-label="YouTube"><YouTubeIcon /></a></li>
        </ul>
      </aside>

      {/* Top nav */}
      <header className="nav">
        <nav className="nav-links">
          <a href="#" className="active">Home</a>
          <a href="#" className="has-caret">
            Solutions
            <svg width="10" height="6" viewBox="0 0 10 6" aria-hidden="true">
              <path d="M1 1l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <a href="#">Case study</a>
          <a href="#">Careers</a>
          <a href="#">Team</a>
          <a href="#">News</a>
          <a href="#">Learn</a>
        </nav>

        <div className="nav-actions">
          <button className="search">
            <SearchIcon />
            <span>Search</span>
          </button>
          <button className="star" aria-label="Featured">
            <StarIcon />
          </button>
        </div>
      </header>

      {/* Hero */}
      <main className="hero">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="eyebrow-line" />
            Hi, WE ARE HUBSYNC TECHNOLOGY COMPANY
            <SparkleIcon className="eyebrow-spark" />
          </div>

          <h1 className="title">
            <span className="title-bold">CREATE</span>
            <span className="title-light">CONNECT &amp;</span>
            <span className="title-bold">TRANSFORM</span>
          </h1>

          <div className="hero-bottom">
            <div className="arrow-mark" aria-hidden="true">
              <svg viewBox="0 0 80 80">
                <path d="M10 70 L70 10 M30 10 L70 10 L70 50" stroke="#9b95ad" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <p className="lead">
              Digital interactions reimagined—building<br />
              intuitive experiences that resonate and<br />
              drive results.
            </p>
          </div>
        </div>

        {/* 3D shape */}
        <div className="hero-art" aria-hidden="true">
          <div className="rings">
            <span /><span /><span /><span />
          </div>
          <ZigzagShape />
          <SparkleIcon className="art-spark spark-1" />
          <SparkleIcon className="art-spark spark-2" />
        </div>
      </main>

      {/* Logo strip */}
      <section className="logos">
        <div className="logos-track">
          <span className="logo-item">▶ Keiter</span>
          <span className="logo-item logo-pill">&amp; Many More...</span>
          <span className="logo-item">Frazier &amp;Deeter</span>
          <span className="logo-item">GRASSI</span>
          <span className="logo-item logo-big">withum+</span>
          <span className="logo-item">rlb · Chartered Professional Accountants</span>
          <span className="logo-item">ksm · CPAs &amp; Advisors</span>
        </div>
      </section>

      {/* About section */}
      <section className="about">
        <div className="about-inner">
          <div className="about-media">
            <div className="about-photo">
              <img
                src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=900&q=80"
                alt="HubSync team collaborating"
              />
            </div>
            <div className="about-badge" aria-hidden="true">
              <svg viewBox="0 0 200 200" className="about-badge-svg">
                <defs>
                  <path id="badgeArc" d="M100,100 m-80,0 a80,80 0 1,1 160,0 a80,80 0 1,1 -160,0" />
                </defs>
                <text fontSize="14" fontWeight="700" letterSpacing="3" fill="#0a0612">
                  <textPath href="#badgeArc" startOffset="0">
                    HUBSYNC AGENCY · TECHONOLOGY · TECHONOLOGY · AGENCY ·
                  </textPath>
                </text>
              </svg>
              <div className="about-badge-mark">
                <svg viewBox="0 0 32 32" width="34" height="34">
                  <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
                </svg>
              </div>
            </div>
          </div>

          <div className="about-copy">
            <div className="about-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
              </svg>
              <span>About</span>
            </div>

            <h2 className="about-title">
              <strong>We're a digital-first agency</strong>
              <span> focused on crafting seamless, human-centered web interactions.</span>
            </h2>

            <div className="about-grid">
              <div className="about-cta">
                <p><strong>Explore</strong> portfolio<br/>to learn more</p>
              </div>
              <p className="about-desc">
                HubSync's mission is to revolutionize the accounting
                industry by delivering intelligent, integrated solutions
                that automate manual processes, enhance client
                collaboration, and empower firms to operate more
                efficiently and profitably.
              </p>
            </div>
          </div>
        </div>

        <div className="about-divider" />

        <div className="about-bottom">
          <ul className="services-list">
            <li><a href="#">Automation &amp; Workflow Optimization</a></li>
            <li><a href="#">Client Experience Solutions</a></li>
            <li><a href="#">Smart Data &amp; Analytics</a></li>
          </ul>

          <div className="mission-block">
            <h3>Our Mission</h3>
            <p>
              To craft human-centered, innovative
              digital experiences that connect brands
              with their audiences through purposeful
              design, intuitive technology, and
              seamless interaction.
            </p>
          </div>

          <div className="mission-block">
            <h3>Our Objective</h3>
            <p>
              To become a leading force in shaping the
              future of digital interaction—empowering
              businesses and inspiring the next
              generation of creatives through
              meaningful, user-first design.
            </p>
          </div>
        </div>
      </section>

      {/* Services section */}
      <section className="services">
        <div className="services-header">
          <div className="services-head-left">
            <div className="services-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
              </svg>
              <span>OUR SERVICE</span>
            </div>
            <h2 className="services-title">
              <strong>Offering versatile</strong>
              <span>digital services</span>
            </h2>
          </div>
          <p className="services-blurb">
            HubSync helps accounting firms work faster and
            smarter with easy-to-use tools that automate
            tasks and improve client service.
          </p>
          <div className="services-arrows" aria-hidden="true">
            <button className="circle-btn" aria-label="Previous">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M15 6l-6 6 6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="circle-btn" aria-label="Next">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div className="service-grid">
          <ServiceCard
            title="Tax Workflow Automation"
            body="HubSync helps accounting firms work faster and smarter with easy-to-use tools that automate tasks and improve client service."
          />
          <ServiceCard
            title="Client Collaboration Hub"
            body="A centralized, secure portal for document sharing, e-signatures, communication, and task tracking—designed to enhance transparency and client experience."
          />
          <ServiceCard
            title="Analytics & Performance"
            body="Get powerful insights into project status, team performance, and client behavior with customizable dashboards and automated reporting."
          />
          <ServiceCard
            title="Digital Engagement Letters"
            body="Generate, send, and track engagement letters with just a few clicks—boosting efficiency and ensuring compliance across all client engagements."
          />
          <ServiceCard
            dark
            title="Seamless Integrations"
            body="Connect HubSync effortlessly with your existing tools, including Outlook, document management systems, and other tax software."
          />
          <ServiceCard
            title="AI-Powered Tax Organizers"
            body="Leverage intelligent tax organizers that adapt to each client, helping firms gather and process information faster and more accurately than ever before."
          />
        </div>

        <div className="services-marquee" aria-hidden="true">
          <div className="marquee-track">
            <span>SOLUTION</span>
            <span className="dot">·</span>
            <span>MARKETING</span>
            <span className="dot">·</span>
            <span className="outline">TECHNOLOGY</span>
            <span className="dot">·</span>
            <span>SOLUTION</span>
            <span className="dot">·</span>
            <span>MARKETING</span>
            <span className="dot">·</span>
            <span className="outline">TECHNOLOGY</span>
          </div>
          <div className="marquee-rings" aria-hidden="true">
            <span /><span /><span /><span /><span />
          </div>
        </div>
      </section>

      {/* Work Process section */}
      <section className="process">
        <div className="process-top">
          <div className="process-photo">
            <img
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=900&q=80"
              alt="HubSync team meeting"
            />
          </div>

          <div className="process-copy">
            <div className="process-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
              </svg>
              <span>Work Process</span>
            </div>
            <h2 className="process-title">
              <strong>Proven Process for a</strong>
              <span>Growing Your Business</span>
            </h2>
            <p className="process-blurb">
              HubSync's mission is to revolutionize the accounting industry by delivering
              intelligent, integrated solutions that automate manual processes, enhance
              client collaboration, and empower firms to operate more efficiently
            </p>

            <ol className="process-steps">
              <ProcessStep n="1" title="Discussion" />
              <ProcessStep n="2" title="Ideas & Concepts" />
              <ProcessStep n="3" title="Testing & Trying" />
            </ol>
          </div>
        </div>

        <div className="stats">
          <Stat value="25" label="Years of Experience" />
          <Stat value="1M" label="Projects Completed" />
          <Stat value="150" label="Expert Employees" />
          <Stat value="20" label="Prestigious Award" />
        </div>
      </section>

      {/* Projects section */}
      <section className="projects">
        <div className="projects-header">
          <div>
            <div className="projects-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
              </svg>
              <span>OUR SERVICE</span>
            </div>
            <h2 className="projects-title">
              Checkout our<br/>
              <strong>exclusive projects</strong>
            </h2>
          </div>

          <nav className="projects-tabs">
            <a href="#" className="active">All Works</a>
            <a href="#">Branding</a>
            <a href="#">Design</a>
            <a href="#">Development</a>
          </nav>
        </div>

        <div className="projects-grid">
          <div className="proj-col proj-col--down">
            <ProjectCard src="https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=700&q=80" alt="Designer at workstation" />
            <ProjectCard src="https://images.unsplash.com/photo-1573164574572-cb89e39749b4?auto=format&fit=crop&w=700&q=80" alt="Creative team in studio" />
          </div>
          <div className="proj-col proj-col--up">
            <ProjectCard src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=700&q=80" alt="Team reviewing code" />
            <ProjectCard src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=700&q=80" alt="Person at office desk" />
          </div>
          <div className="proj-col proj-col--down">
            <ProjectCard src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=700&q=80" alt="Two professionals working" />
            <ProjectCard src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=700&q=80" alt="Hands typing on laptop" />
          </div>
        </div>

        <div className="projects-progress" aria-hidden="true">
          <span className="progress-line" />
          <span className="progress-knob" />
        </div>
      </section>

      {/* Testimonial section */}
      <section className="testimonial">
        <figure className="testimonial-card">
          <div className="quote-mark" aria-hidden="true">"</div>

          <div className="testimonial-eyebrow">
            <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
              <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
            </svg>
            <span>CLIENT TESTIMONIAL</span>
          </div>

          <blockquote className="testimonial-quote">
            "HubSync has completely transformed the way we manage our tax workflows.
            What used to take weeks is now handled in days—with fewer errors and much
            better client communication. It's an essential tool for any modern accounting firm."
          </blockquote>

          <figcaption className="testimonial-author">
            — Sarah Mitchell, Managing Partner, Mitchell &amp; Co. CPAs
          </figcaption>

          <button className="testimonial-arrow testimonial-arrow--prev" aria-label="Previous">
            <svg viewBox="0 0 24 24" width="14" height="14"><path d="M15 6l-6 6 6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
          <button className="testimonial-arrow testimonial-arrow--next" aria-label="Next">
            <svg viewBox="0 0 24 24" width="14" height="14"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </button>
        </figure>
      </section>

      {/* Team section */}
      <section className="team">
        <div className="team-header">
          <div>
            <div className="team-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#fff"/>
              </svg>
              <span>OUR TEAM</span>
            </div>
            <h2 className="team-title">
              <strong>An incredible Team</strong>
              <span>of great minds</span>
            </h2>
          </div>

          <p className="team-blurb">
            HubSync's mission is to revolutionize the accounting
            industry by delivering intelligent, integrated solutions
            that automate manual processes, enhance client
          </p>

          <div className="team-arrows" aria-hidden="true">
            <button className="circle-btn light" aria-label="Previous">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M15 6l-6 6 6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="circle-btn light" aria-label="Next">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div className="team-grid">
          <TeamMember
            name="John McGowan"
            role="CEO"
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80"
          />
          <TeamMember
            name="Paul Madarasz"
            role="COO"
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80"
          />
          <TeamMember
            name="Don Terry"
            role="CRO"
            src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80"
          />
          <TeamMember
            name="Betsy Weissman"
            role="CMO-Chief Marketing Officer"
            src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=600&q=80"
          />
        </div>
      </section>

      {/* Awards section */}
      <section className="awards">
        <div className="awards-top">
          <div>
            <div className="awards-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
              </svg>
              <span>AWARDS</span>
            </div>
            <h2 className="awards-title">
              <strong>Award-Winning Innovation:</strong>
              <span>Recognized by Deloitte.</span>
            </h2>
          </div>

          <div className="awards-stat">
            <div className="map-bg" aria-hidden="true" />
            <div className="awards-stat-content">
              <span className="big-num">500</span>
              <span className="stat-caption">
                Technology <em>Fast 500</em> 2024<br/>
                North America
              </span>
            </div>
          </div>
        </div>

        <div className="awards-grid">
          <div className="globee-card">
            <div className="globee-badge" aria-hidden="true">
              <div className="laurel laurel--left">
                <svg viewBox="0 0 60 120">
                  <path d="M55 5 Q20 40 8 110" stroke="#e9c66a" strokeWidth="2" fill="none"/>
                  <path d="M50 25 Q35 30 30 45" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                  <path d="M42 45 Q28 48 22 62" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                  <path d="M34 65 Q22 68 16 82" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                  <path d="M26 88 Q14 90 10 102" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                </svg>
              </div>
              <div className="laurel laurel--right">
                <svg viewBox="0 0 60 120">
                  <path d="M5 5 Q40 40 52 110" stroke="#e9c66a" strokeWidth="2" fill="none"/>
                  <path d="M10 25 Q25 30 30 45" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                  <path d="M18 45 Q32 48 38 62" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                  <path d="M26 65 Q38 68 44 82" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                  <path d="M34 88 Q46 90 50 102" stroke="#e9c66a" strokeWidth="1.5" fill="none"/>
                </svg>
              </div>
              <div className="globee-medal">
                <div className="globee-ring">
                  <svg viewBox="0 0 100 100">
                    <defs>
                      <path id="globeArc" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
                    </defs>
                    <text fontSize="9" fontWeight="700" letterSpacing="1.5" fill="#e9c66a">
                      <textPath href="#globeArc" startOffset="2">
                        ★ GLOBEE® AWARDS ★ GLOBEE® AWARDS ★
                      </textPath>
                    </text>
                  </svg>
                </div>
                <div className="globee-globe">
                  <svg viewBox="0 0 60 60">
                    <circle cx="30" cy="30" r="22" fill="#1a4d8a"/>
                    <circle cx="30" cy="30" r="22" fill="none" stroke="#e9c66a" strokeWidth="1"/>
                    <path d="M8 30 H52 M30 8 V52 M14 16 Q30 22 46 16 M14 44 Q30 38 46 44" stroke="#e9c66a" strokeWidth="0.8" fill="none" opacity="0.7"/>
                    <path d="M22 14 Q18 30 22 46 M38 14 Q42 30 38 46" stroke="#e9c66a" strokeWidth="0.8" fill="none" opacity="0.7"/>
                  </svg>
                </div>
                <span className="globee-year">2023</span>
              </div>
            </div>

            <h3 className="globee-title">Winner Globee Awards<br/>Gold Winner</h3>
            <div className="globee-tags">
              <span className="tag">Nominated</span>
              <span className="tag tag--solid">Winner</span>
            </div>
          </div>

          <div className="trophies">
            <Trophy year="2022" />
            <Trophy year="2023" />
            <Trophy year="2024" current />
          </div>
        </div>
      </section>

      {/* News section */}
      <section className="news">
        <div className="news-header">
          <div>
            <div className="news-eyebrow">
              <svg viewBox="0 0 32 32" width="22" height="22" aria-hidden="true">
                <path d="M10 4 L22 4 L14 14 L22 14 L10 28 L16 18 L8 18 Z" fill="#3b6dff"/>
              </svg>
              <span>LATEST NEWS</span>
            </div>
            <h2 className="news-title">
              <strong>Updates</strong>
              <span>What's New With Us</span>
            </h2>
          </div>

          <nav className="news-tabs">
            <a href="#" className="active">Press</a>
            <a href="#">Blog</a>
            <a href="#">Announcements</a>
          </nav>

          <div className="news-arrows" aria-hidden="true">
            <button className="circle-btn" aria-label="Previous">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M15 6l-6 6 6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
            <button className="circle-btn" aria-label="Next">
              <svg viewBox="0 0 24 24" width="14" height="14"><path d="M9 6l6 6-6 6" stroke="#fff" strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </button>
          </div>
        </div>

        <div className="news-grid">
          <NewsCard />
          <NewsCard />
          <NewsCard />
        </div>

        <div className="news-marquee" aria-hidden="true">
          <div className="news-marquee-track">
            <span>·8728</span>
            <span className="dot">·</span>
            <span>TECHNOLOGY</span>
            <span className="dot">·</span>
            <span>ADVERTISE</span>
            <span className="dot">·</span>
            <span>·8728</span>
            <span className="dot">·</span>
            <span>TECHNOLOGY</span>
            <span className="dot">·</span>
            <span>ADVERTISE</span>
          </div>
        </div>
      </section>

      {/* CTA + Footer */}
      <footer className="footer">
        <div className="footer-cta">
          <div className="footer-cta-copy">
            <h3>Ready to Streamline Your<br/>Workflow?</h3>
            <p>Click below to get in touch with us.</p>
            <a className="cta-btn" href="#">Book a Demo</a>
          </div>

          <div className="footer-col">
            <h4>Hubsync Link</h4>
            <ul>
              <li><a href="#">About</a></li>
              <li><a href="#">Solutions</a></li>
              <li><a href="#">Team</a></li>
              <li><a href="#">Brand</a></li>
              <li><a href="#">News</a></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Our Address</h4>
            <p>213 Marina Street, Los Angeles USA, 665432</p>
            <h4 style={{ marginTop: 22 }}>Send Email</h4>
            <p>office@hubsync.com</p>
          </div>
        </div>

        <div className="footer-bar">
          <div className="footer-brand">
            <svg viewBox="0 0 32 16" aria-hidden="true">
              <path d="M2 8 Q8 2 16 8 T30 8" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
              <path d="M2 12 Q8 6 16 12 T30 12" stroke="#fff" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.6"/>
            </svg>
            <span>HubSync</span>
          </div>
          <div className="footer-meta">
            <span>©Copyright 2025</span>
            <span className="sep">|</span>
            <span>HubSync Co.</span>
            <span className="sep">|</span>
            <span>1-703-940-8728</span>
          </div>
          <div className="footer-legal">
            <a href="#">Privacy Policy</a>
            <span className="sep">|</span>
            <a href="#">Terms of Use</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

function NewsCard() {
  return (
    <article className="news-card">
      <div className="news-thumb">
        <div className="magazine">
          <div className="mag-top">
            <span className="mag-mast">CIO<em>Review</em></span>
          </div>
          <div className="mag-portrait" />
          <div className="mag-bottom">
            <span className="mag-title">HUBSYNC</span>
            <span className="mag-sub">POWERING EFFICIENCY<br/>FOR CPA FIRMS</span>
          </div>
          <span className="mag-barcode" aria-hidden="true">
            <span /><span /><span /><span /><span /><span />
          </span>
        </div>
      </div>
      <h3 className="news-card-title">Powering Efficiency for CPA Firms</h3>
      <p className="news-card-body">
        For most accounting firms, tracking the
        progress of tax returns, audits or other
        engagements is a major challenge.
      </p>
    </article>
  )
}

function Trophy({ year, current = false }: { year: string; current?: boolean }) {
  return (
    <div className={`trophy ${current ? 'trophy--current' : ''}`}>
      <svg viewBox="0 0 200 280" className="trophy-svg" aria-hidden="true">
        <defs>
          <linearGradient id={`tg-${year}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(120, 150, 255, 0.5)"/>
            <stop offset="100%" stopColor="rgba(40, 60, 160, 0.15)"/>
          </linearGradient>
        </defs>
        <path d="M50 20 L150 20 L175 250 L25 250 Z"
              fill={`url(#tg-${year})`}
              stroke="#6c8eff" strokeWidth="1.5"/>
        <path d="M50 20 L150 20 L175 250 L25 250 Z"
              fill="none"
              stroke="rgba(255,255,255,0.15)" strokeWidth="0.5"/>
      </svg>
      <div className="trophy-content">
        <span className="trophy-year">{year}</span>
        <span className="trophy-text">Technology<br/>Innovation<br/>Award</span>
        <span className="trophy-cpa">
          <strong>CPA</strong>
          <em>Practice<br/>Advisor</em>
        </span>
      </div>
    </div>
  )
}

function TeamMember({ name, role, src }: { name: string; role: string; src: string }) {
  return (
    <article className="member">
      <div className="member-photo">
        <img src={src} alt={name} loading="lazy" />
        <div className="member-socials">
          <a href="#" aria-label="Facebook"><FacebookIcon /></a>
          <a href="#" aria-label="Instagram"><InstagramIcon /></a>
          <a href="#" aria-label="X"><XIcon /></a>
          <a href="#" aria-label="YouTube"><YouTubeIcon /></a>
        </div>
      </div>
      <h3 className="member-name">{name}</h3>
      <p className="member-role">{role}</p>
    </article>
  )
}

function ProjectCard({ src, alt }: { src: string; alt: string }) {
  return (
    <a className="proj-card" href="#">
      <img src={src} alt={alt} loading="lazy" />
    </a>
  )
}

function ProcessStep({ n, title }: { n: string; title: string }) {
  return (
    <li className="step">
      <span className="step-num">{n}</span>
      <h4 className="step-title">{title}</h4>
      <p className="step-body">
        We meet customers in set place
        to discuss the details about
        needs and demands before
        proposing plan.
      </p>
    </li>
  )
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="stat">
      <div className="stat-frame" aria-hidden="true">
        <span className="corner tl" /><span className="corner tr" />
        <span className="corner bl" /><span className="corner br" />
      </div>
      <span className="stat-value">{value}</span>
      <span className="stat-label">{label}</span>
    </div>
  )
}

function ServiceCard({ title, body, dark = false }: { title: string; body: string; dark?: boolean }) {
  return (
    <article className={`service-card ${dark ? 'service-card--dark' : ''}`}>
      <div className="service-watermark" aria-hidden="true">
        <svg viewBox="0 0 120 120" width="120" height="120">
          <rect x="14" y="20" width="36" height="46" rx="3" stroke="currentColor" strokeWidth="1.4" fill="none"/>
          <path d="M22 30h22M22 38h22M22 46h14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
          <circle cx="64" cy="40" r="14" stroke="currentColor" strokeWidth="1.4" fill="none"/>
          <path d="M58 40l4 4 8-8" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M70 60c10 0 18 8 18 18s-8 18-18 18-18-8-18-18" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round"/>
          <path d="M84 70l6 6-6 6" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div className="service-icon">
        <svg viewBox="0 0 32 32" width="28" height="28">
          <rect x="5" y="6" width="14" height="18" rx="1.5" stroke="currentColor" strokeWidth="1.6" fill="none"/>
          <path d="M8 10h8M8 13h8M8 16h5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"/>
          <circle cx="22" cy="18" r="5" stroke="currentColor" strokeWidth="1.6" fill="none"/>
          <path d="M22 15v3l2 2" stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinecap="round"/>
        </svg>
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-body">{body}</p>
      <a className="service-link" href="#">
        LEARN MORE
        <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
          <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </a>
    </article>
  )
}

/* ---------- Icons ---------- */

function SearchIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="1.8"/>
      <path d="m20 20-3.5-3.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  )
}

function StarIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2 14.6 8.6 22 9.3l-5.6 4.9L18 22l-6-3.6L6 22l1.6-7.8L2 9.3l7.4-.7L12 2z"/>
    </svg>
  )
}

function SparkleIcon({ className }: { className?: string }) {
  return (
    <svg className={className} width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" fill="#ffffff"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M13 22v-8h2.7l.4-3.1H13V8.9c0-.9.3-1.5 1.6-1.5h1.7V4.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1V11H7v3.1h2.9V22H13z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5"/>
      <circle cx="12" cy="12" r="4"/>
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor"/>
    </svg>
  )
}

function XIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2H21.5l-7.4 8.46L23 22h-6.84l-5.36-7.01L4.7 22H1.44l7.92-9.05L1 2h7.01l4.84 6.39L18.244 2zm-1.2 18h1.84L7.04 4H5.1l11.944 16z"/>
    </svg>
  )
}

function PinterestIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.5 2 2 6.5 2 12c0 4.2 2.6 7.8 6.3 9.2-.1-.8-.2-2 0-2.9.2-.8 1.3-5.1 1.3-5.1s-.3-.7-.3-1.7c0-1.6.9-2.7 2-2.7 1 0 1.4.7 1.4 1.6 0 1-.6 2.4-1 3.7-.3 1.1.6 2.1 1.7 2.1 2.1 0 3.7-2.2 3.7-5.4 0-2.8-2-4.8-4.9-4.8-3.3 0-5.3 2.5-5.3 5.1 0 1 .4 2.1.9 2.7.1.1.1.2.1.3l-.3 1.3c-.1.2-.2.3-.4.2-1.6-.7-2.5-3-2.5-4.8 0-3.9 2.8-7.5 8.2-7.5 4.3 0 7.6 3.1 7.6 7.2 0 4.3-2.7 7.7-6.5 7.7-1.3 0-2.5-.7-2.9-1.4l-.8 3c-.3 1.1-1 2.4-1.5 3.3 1.1.3 2.3.5 3.5.5 5.5 0 10-4.5 10-10S17.5 2 12 2z"/>
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23 7.2s-.2-1.6-.9-2.3c-.9-.9-1.8-.9-2.3-1C16.5 3.6 12 3.6 12 3.6s-4.5 0-7.8.3c-.5.1-1.4.1-2.3 1C1.2 5.6 1 7.2 1 7.2S.8 9 .8 10.9v1.7c0 1.9.2 3.7.2 3.7s.2 1.6.9 2.3c.9.9 2.1.9 2.6 1 1.9.2 8 .3 8 .3s4.5 0 7.8-.3c.5-.1 1.4-.1 2.3-1 .7-.7.9-2.3.9-2.3s.2-1.9.2-3.7v-1.7c0-1.9-.2-3.7-.2-3.7zM9.8 14.6V8.4l5.8 3.1-5.8 3.1z"/>
    </svg>
  )
}

function ZigzagShape() {
  return (
    <svg className="zigzag" viewBox="0 0 420 520" aria-hidden="true">
      <defs>
        <linearGradient id="capsuleA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#dad6ff"/>
          <stop offset="35%" stopColor="#7a6dff"/>
          <stop offset="70%" stopColor="#1a0e4a"/>
          <stop offset="100%" stopColor="#000"/>
        </linearGradient>
        <linearGradient id="capsuleB" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e9e6ff"/>
          <stop offset="40%" stopColor="#8b7dff"/>
          <stop offset="100%" stopColor="#0c0626"/>
        </linearGradient>
        <linearGradient id="capsuleC" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#0c0626"/>
          <stop offset="50%" stopColor="#7a6dff"/>
          <stop offset="100%" stopColor="#f4f2ff"/>
        </linearGradient>
        <radialGradient id="cap-end" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0%" stopColor="#1a0e4a"/>
          <stop offset="100%" stopColor="#000"/>
        </radialGradient>
        <filter id="soft-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" result="b"/>
          <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Top capsule (tilted) */}
      <g transform="translate(210 130) rotate(-45)" filter="url(#soft-glow)">
        <rect x="-150" y="-38" width="300" height="76" rx="38" fill="url(#capsuleA)"/>
        <rect x="-150" y="-38" width="300" height="76" rx="38" fill="none" stroke="rgba(255,255,255,0.15)"/>
        <ellipse cx="-130" cy="0" rx="14" ry="28" fill="url(#cap-end)"/>
        <path d="M -140 -22 Q -100 -34 -10 -30" stroke="rgba(255,255,255,0.55)" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M 20 -28 Q 80 -28 130 -22" stroke="rgba(255,255,255,0.35)" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </g>

      {/* Middle capsule */}
      <g transform="translate(210 260) rotate(45)" filter="url(#soft-glow)">
        <rect x="-150" y="-38" width="300" height="76" rx="38" fill="url(#capsuleB)"/>
        <rect x="-150" y="-38" width="300" height="76" rx="38" fill="none" stroke="rgba(255,255,255,0.15)"/>
        <ellipse cx="130" cy="0" rx="14" ry="28" fill="url(#cap-end)"/>
        <path d="M -130 -22 Q -60 -34 60 -30" stroke="rgba(255,255,255,0.55)" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M 80 -26 Q 110 -22 130 -16" stroke="rgba(255,255,255,0.35)" strokeWidth="3" fill="none" strokeLinecap="round"/>
      </g>

      {/* Bottom capsule */}
      <g transform="translate(210 390) rotate(-45)" filter="url(#soft-glow)">
        <rect x="-150" y="-38" width="300" height="76" rx="38" fill="url(#capsuleC)"/>
        <rect x="-150" y="-38" width="300" height="76" rx="38" fill="none" stroke="rgba(255,255,255,0.15)"/>
        <ellipse cx="130" cy="0" rx="14" ry="28" fill="url(#cap-end)"/>
        <path d="M -130 -22 Q -40 -36 80 -30" stroke="rgba(255,255,255,0.55)" strokeWidth="4" fill="none" strokeLinecap="round"/>
      </g>
    </svg>
  )
}

export default App
