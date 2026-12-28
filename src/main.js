
import './style.css'

const LINKEDIN = 'https://www.linkedin.com/in/hansel-almeida-b41b8a1b'
const GITHUB = 'https://github.com/HanselAlmeida90'
const EMAIL = 'hanselalmeida90@gmail.com'
const PHONE = '+919370016822'

const projects = [
  {
    number: '01',
    name: 'Nexus CRM',
    category: 'BUSINESS SOFTWARE',
    description: 'A multi-organization CRM platform featuring customer management, lead tracking, sales pipelines, tasks, team permissions and business administration.',
    tech: 'JavaScript · Vite · Supabase',
    status: 'DEVELOPED',
    color: 'lime',
    link: 'https://nexus-crm-ten-nu.vercel.app'
  },
  {
    number: '02',
    name: 'Urban Treks',
    category: 'TRAVEL & ADVENTURE',
    description: 'A trekking and adventure website project focused on presenting travel experiences, outdoor activities and an engaging customer experience.',
    tech: 'Web Development · UI Design',
    status: 'PROJECT',
    color: 'purple',
    link: 'https://urban-treks-website.vercel.app/'
  },
  {
    number: '03',
    name: 'Desi Chai Theka',
    category: 'FOOD & BEVERAGE',
    description: 'A cafe website concept exploring digital menus, brand identity and a modern online experience for a food and beverage business.',
    tech: 'HTML · CSS · JavaScript',
    status: 'CONCEPT',
    color: 'orange',
    link: 'https://desi-chai-theka-website.vercel.app/'
  },
  {
    number: '04',
    name: 'StayCompare',
    category: 'TRAVEL TECHNOLOGY',
    description: 'A hotel comparison prototype exploring destination search, hotel listings and booking experiences. Real booking integrations were not implemented.',
    tech: 'JavaScript · Vite · API Integration',
    status: 'PROTOTYPE',
    color: 'blue',
    link: '#'
  }
]

const skills = [
  {
    category: 'SERVER ADMINISTRATION',
    items: [
      'Windows Server 2016/2019/2022',
      'Linux Server Support',
      'Server Monitoring',
      'Performance Monitoring',
      'Downtime Recovery',
      'VMware',
      'Hyper-V',
      'Backup & Disaster Recovery'
    ]
  },
  {
    category: 'IDENTITY & ACCESS MANAGEMENT',
    items: [
      'Active Directory',
      'Microsoft Entra ID',
      'Group Policy (GPO)',
      'LDAP',
      'User Account Management',
      'MFA',
      'Privileged Access Management',
      'Password & Access Management'
    ]
  },
  {
    category: 'NETWORKING',
    items: [
      'TCP/IP',
      'DNS',
      'DHCP',
      'LAN / WAN',
      'Wi-Fi',
      'GlobalProtect VPN',
      'SSL VPN',
      'VoIP',
      'Network Troubleshooting'
    ]
  },
  {
    category: 'ENDPOINT & IT SUPPORT',
    items: [
      'Windows 10 / 11',
      'Desktop & Laptop Support',
      'Hardware Troubleshooting',
      'BitLocker Recovery',
      'RDP',
      'Software Deployment',
      'Printer Support',
      'L1 / L2 Support'
    ]
  },
  {
    category: 'MONITORING & ITSM',
    items: [
      'Datto RMM',
      'Patch Management',
      'ServiceNow',
      'Autotask PSA',
      'IT Glue',
      'Incident Management',
      'SLA Management',
      'Technical Documentation',
      'PowerShell (Basic)'
    ]
  },
  {
    category: 'CLOUD & DEVELOPMENT',
    items: [
      'AWS Cloud Fundamentals',
      'Microsoft 365',
      'HTML5',
      'CSS3',
      'JavaScript',
      'Vite',
      'Supabase',
      'Git & GitHub'
    ]
  }
]

const experience = [
  {
    number: '01',
    date: 'OCT 2025 — OCT 2026',
    role: 'IT Support Engineer (L2 Analyst)',
    company: 'Kaseya Limited',
    location: 'Bengaluru, India',
    description: [
      'Resolved 25–40+ daily incidents involving desktops, laptops, printers and Windows 10/11 for enterprise customers.',
      'Troubleshot hardware, software, BitLocker, VPN, DNS, DHCP, TCP/IP and Wi-Fi issues.',
      'Monitored endpoints and deployed software and patches using Datto RMM.',
      'Managed Active Directory and Microsoft Entra ID accounts, password resets, account lockouts and MFA issues.',
      'Worked with ServiceNow, Autotask PSA and IT Glue to manage incidents, SLAs and technical documentation.'
    ]
  },
  {
    number: '02',
    date: 'OCT 2024 — SEP 2025',
    role: 'Technical Support Engineer (PAM Engineer)',
    company: 'Sectona · Client: Kotak Securities Ltd.',
    location: 'Mumbai, India',
    description: [
      'Supported a Privileged Access Management platform across Windows and Linux servers in a banking environment.',
      'Investigated server access and login failures in coordination with infrastructure and security teams.',
      'Integrated the PAM platform with Active Directory and LDAP.',
      'Worked with session monitoring, recording, password vaulting and credential rotation.',
      'Supported emergency break-glass access for privileged accounts.'
    ]
  },
  {
    number: '03',
    date: 'JUL 2023 — OCT 2024',
    role: 'Technical Support Engineer (L1 – Infrastructure & Systems)',
    company: 'Nityo InfoTech · Client: ConnectWise',
    location: 'Mumbai, India',
    description: [
      'Maintained SLA compliance above 98% across infrastructure support activities.',
      'Monitored Windows Server CPU, disk, memory and services and handled downtime incidents.',
      'Configured Active Directory objects, Group Policy, DNS and DHCP.',
      'Supported software updates and critical patches in VMware and Hyper-V environments.',
      'Collaborated with teams on a security implementation for a banking client.'
    ]
  }
]

const certifications = [
  'AWS Certified Solutions Architect – Associate',
  'IT Glue Certified Specialist',
  'Autotask PSA & Datto RMM Expert Certification',
  'Previleged Access Management (PAM) Implementation & Administration',
]

const education = [
  {
    qualification: 'Bachelor of Science – Information Systems',
    institution: 'University of Mumbai',
    location: 'Mumbai, India',
    period: '2021 – 2023'
  },
  {
    qualification: 'Diploma – Mechanical Engineering',
    institution: 'Maharashtra State Board of Technical Education',
    location: 'Mumbai, India',
    period: '2016 – 2020'
  }
]

const projectHTML = projects.map(project => `
  <article class="project-card">
    <div class="project-top">
      <span class="project-number">${project.number} / 04</span>
      <span class="project-status">${project.status}</span>
    </div>

    <div class="project-art ${project.color}">
      <span class="art-symbol">${project.number}</span>
      <span class="art-orbit"></span>
      <span class="art-caption">SELECTED WORK</span>
    </div>

    <div class="project-info">
      <span class="eyebrow">${project.category}</span>
      <h3>${project.name}</h3>
      <p>${project.description}</p>
      <div class="project-tech">${project.tech}</div>
      <a href="${project.link}"
        ${project.link !== '#' ? 'target="_blank" rel="noopener noreferrer"' : 'aria-disabled="true"'}
        class="project-link">
        ${project.link !== '#' ? 'EXPLORE PROJECT' : 'PROJECT DETAILS COMING SOON'}
        ${project.link !== '#' ? '<span>↗</span>' : ''}
      </a>
    </div>
  </article>
`).join('')

const skillHTML = skills.map(group => `
  <div class="skill-group">
    <h3>${group.category}</h3>
    <div class="skill-list">
      ${group.items.map(skill => `<span>${skill}</span>`).join('')}
    </div>
  </div>
`).join('')

const experienceHTML = experience.map(item => `
  <div class="timeline-item">
    <span class="timeline-date">${item.date}</span>
    <div class="timeline-content">
      <h3>${item.role}</h3>
      <p>${item.company}</p>
      <span class="experience-location">${item.location}</span>
      <ul class="experience-points">
        ${item.description.map(point => `<li>${point}</li>`).join('')}
      </ul>
    </div>
    <span class="timeline-index">${item.number}</span>
  </div>
`).join('')

const certificationHTML = certifications.map((cert, index) => `
  <div class="certification-item">
    <span class="certification-number">0${index + 1}</span>
    <h3>${cert}</h3>
    <span class="certification-mark">↗</span>
  </div>
`).join('')

const educationHTML = education.map(item => `
  <div class="education-item">
    <span class="education-period">${item.period}</span>
    <div>
      <h3>${item.qualification}</h3>
      <p>${item.institution}</p>
      <span>${item.location}</span>
    </div>
  </div>
`).join('')

document.querySelector('#app').innerHTML = `
  <div class="noise"></div>

  <header class="navbar">
    <a href="#home" class="logo">H<span>A</span></a>

    <nav class="nav-links" id="navLinks">
      <a href="#about">ABOUT</a>
      <a href="#skills">SKILLS</a>
      <a href="#projects">PROJECTS</a>
      <a href="#experience">EXPERIENCE</a>
      <a href="#credentials">CREDENTIALS</a>
      <a href="#contact">CONTACT</a>
    </nav>

    <a href="#contact" class="nav-cta">LET'S CONNECT ↗</a>

    <button class="menu-toggle" id="menuToggle"
      aria-label="Toggle navigation" aria-expanded="false">
      ☰
    </button>
  </header>

  <main>
    <section class="hero section" id="home">
      <div class="hero-left">
        <div class="availability">
          <span class="status-dot"></span>
          OPEN TO OPPORTUNITIES & COLLABORATIONS
        </div>

        <p class="eyebrow hero-intro">HELLO, I'M HANSEL ALMEIDA</p>

        <h1>
          Managing<br>
          <span class="outline-text">technology</span><br>
          solving problems<span class="accent">.</span>
        </h1>

        <p class="hero-description">
          System Administrator. IT Infrastructure Professional.
          Technology Enthusiast. Experienced in server administration,
          identity management, networking and enterprise IT support.
        </p>

<div class="hero-buttons">
  <a href="#experience" class="button-primary">MY EXPERIENCE ↗</a>
  <a href="/public/Hansel_Almeida_SYSADM.pdf"
     class="button-secondary"
     download="public/Hansel_Almeida_SYSADM.pdf">
    DOWNLOAD RESUME ↓
  </a>
</div>

        <div class="hero-socials">
          <a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
          <a href="${GITHUB}" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
          <span>MUMBAI · INDIA</span>
        </div>
      </div>

      <div class="hero-visual">
        <div class="visual-grid"></div>
        <div class="visual-circle circle-one"></div>
        <div class="visual-circle circle-two"></div>

        <div class="visual-core">
          <span>HA</span>
        </div>

        <div class="visual-label label-top">
          <span>IT PROFESSIONAL</span>
          <strong>3+ YEARS EXPERIENCE</strong>
        </div>

        <div class="visual-label label-bottom">
          <span>SUPPORT / ADMINISTRATION / SECURITY</span>
          <strong>SYSTEMS OPERATIONAL_</strong>
        </div>

        <span class="visual-coordinate">MUMBAI / INDIA</span>
      </div>

      <div class="hero-index">01 — INTRODUCTION</div>
    </section>

<div class="ticker">
  <div class="ticker-track">
    <div class="ticker-content">
      <span>WINDOWS SERVER</span> ✳
      <span>ACTIVE DIRECTORY</span> ✳
      <span>NETWORKING</span> ✳
      <span>IT INFRASTRUCTURE</span> ✳
      <span>AWS</span> ✳
      <span>PRIVILEGED ACCESS</span> ✳
    </div>

    <div class="ticker-content" aria-hidden="true">
      <span>WINDOWS SERVER</span> ✳
      <span>ACTIVE DIRECTORY</span> ✳
      <span>NETWORKING</span> ✳
      <span>IT INFRASTRUCTURE</span> ✳
      <span>AWS</span> ✳
      <span>PRIVILEGED ACCESS</span> ✳
    </div>
  </div>
</div>

    <section class="section about-section" id="about">
      <div class="section-heading">
        <span class="eyebrow">01 / ABOUT ME</span>
        <span class="section-number">A LITTLE ABOUT MYSELF</span>
      </div>

      <div class="about-grid">
        <h2>
          Reliable systems.<br>
          <span class="accent">Secure access.</span><br>
          Better technology.
        </h2>

        <div class="about-content">
          <p>
            I'm Hansel Almeida, a System Administrator and IT professional
            with 3+ years of experience supporting enterprise IT environments,
            Windows and Linux servers, endpoints, networks and user access.
          </p>
          <p>
            My experience includes Windows Server administration, Active
            Directory, Group Policy, DNS, DHCP, VMware, Hyper-V, endpoint
            monitoring, patch management and Privileged Access Management.
          </p>
          <p>
            I've supported enterprise and banking clients, maintained SLA
            compliance above 98% in infrastructure support work and handled
            25–40+ incidents per day in an L2 support role.
          </p>
          <p>
"Outside of my regular IT work, I enjoy exploring web development as a hobby and building small digital projects that solve real-world problems. It's something I genuinely enjoy learning and experimenting with in my free time."

          </p>
          <a href="#contact" class="text-link">LET'S CONNECT ↗</a>
        </div>
      </div>

      <div class="stats-grid">
        <div><strong>3+</strong><span>YEARS OF IT EXPERIENCE</span></div>
        <div><strong>98%</strong><span>SLA COMPLIANCE ACHIEVED</span></div>
        <div><strong>40+</strong><span>DAILY INCIDENTS HANDLED</span></div>
      </div>
    </section>

    <section class="section skills-section" id="skills">
      <div class="section-heading">
        <span class="eyebrow">02 / TECHNICAL EXPERTISE</span>
        <span class="section-number">WHAT I WORK WITH</span>
      </div>

      <div class="skills-heading">
        <h2>Tools of my <span class="accent">trade.</span></h2>
        <p>
          Technologies, platforms and practical skills developed through
          enterprise support and hands-on projects.
        </p>
      </div>

      <div class="skills-container">
        ${skillHTML}
      </div>
    </section>

    <section class="section projects-section" id="projects">
      <div class="section-heading">
        <span class="eyebrow">03 / SELECTED WORK</span>
        <span class="section-number">IDEAS MADE DIGITAL</span>
      </div>

      <div class="projects-heading">
        <h2>Things I've <span class="accent">built.</span></h2>
        <p>
          A selection of software projects, web development work
          and product experiments.
        </p>
      </div>

      <div class="projects-grid">
        ${projectHTML}
      </div>
    </section>

    <section class="section experience-section" id="experience">
      <div class="section-heading">
        <span class="eyebrow">04 / PROFESSIONAL JOURNEY</span>
        <span class="section-number">CAREER EXPERIENCE</span>
      </div>

      <h2>Where I've <span class="accent">worked.</span></h2>

      <div class="timeline">
        ${experienceHTML}
      </div>
    </section>

    <section class="section credentials-section" id="credentials">
      <div class="section-heading">
        <span class="eyebrow">05 / CREDENTIALS</span>
        <span class="section-number">LEARNING & DEVELOPMENT</span>
      </div>

      <div class="credentials-grid">
        <div class="certifications-column">
          <h2>Certifications<span class="accent">.</span></h2>
          <div class="certifications-list">
            ${certificationHTML}
          </div>
        </div>

        <div class="education-column">
          <h2>Education<span class="accent">.</span></h2>
          <div class="education-list">
            ${educationHTML}
          </div>
        </div>
      </div>
    </section>

    <section class="section contact-section" id="contact">
      <span class="eyebrow">06 / GET IN TOUCH</span>
      <h2>Let's connect.<br><span class="accent">Let's build.</span></h2>
      <p>
        Interested in IT opportunities, infrastructure projects,
        collaborations or conversations about technology?
        Feel free to reach out.
      </p>

      <a href="mailto:${EMAIL}" class="button-primary">EMAIL ME ↗</a>

      <div class="contact-details">
        <a href="mailto:${EMAIL}">${EMAIL}</a>
        <a href="tel:${PHONE}">+91 93700 16822</a>
      </div>

      <div class="contact-links">
        <a href="${LINKEDIN}" target="_blank" rel="noopener noreferrer">LINKEDIN ↗</a>
        <a href="${GITHUB}" target="_blank" rel="noopener noreferrer">GITHUB ↗</a>
      </div>
    </section>
  </main>

  <footer>
    <a href="#home" class="logo">H<span>.</span></a>
    <p>DESIGNED & BUILT WITH CURIOSITY.</p>
    <span>© 2026 HANSEL ALMEIDA</span>
  </footer>
`

const menuToggle = document.querySelector('#menuToggle')
const navLinks = document.querySelector('#navLinks')

menuToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('active')
  menuToggle.setAttribute('aria-expanded', String(isOpen))
  menuToggle.textContent = isOpen ? '✕' : '☰'
})

navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active')
    menuToggle.setAttribute('aria-expanded', 'false')
    menuToggle.textContent = '☰'
  })
})

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
      observer.unobserve(entry.target)
    }
  })
}, { threshold: 0.12 })

document.querySelectorAll(
  '.section-heading, .about-grid, .stats-grid, .skills-heading, .skill-group, .projects-heading, .project-card, .timeline-item, .contact-section'
).forEach(element => {
  element.classList.add('reveal')
  observer.observe(element)
})
