import type { LocalizedString } from './types'

export const siteMeta = {
  email: 'csteinpark@gmail.com',
  linkedIn: 'https://www.linkedin.com/in/hyung-seok-park-58436761/',
  portraitSrc: '/stein-park-portrait.jpg',
  portraitAlt: 'Stein Park',
}

export const ui = {
  emailCta: { en: 'Email me', ko: '이메일 보내기' } satisfies LocalizedString,
  languageLabel: { en: 'Language', ko: '언어' } satisfies LocalizedString,
  storageRootsToggle: {
    en: 'Storage roots — FTL & NAND legacy',
    ko: 'Storage roots — FTL & NAND legacy',
  } satisfies LocalizedString,
  expand: { en: 'Expand', ko: 'Expand' } satisfies LocalizedString,
  collapse: { en: 'Collapse', ko: 'Collapse' } satisfies LocalizedString,
}

export const hero = {
  brand: { en: 'Stein Park', ko: 'Stein Park' } satisfies LocalizedString,
  position: {
    en: 'Silicon-validated systems thinker',
    ko: '실리콘 검증 기반 시스템 사고자',
  } satisfies LocalizedString,
  subposition: {
    en: 'Tier-1 AP · modem V&V',
    ko: 'Tier-1 AP · 모뎀 검증·확인',
  } satisfies LocalizedString,
  support: {
    en: 'Let me help you innovate the right moves for your interests.',
    ko: '관심 영역에 맞는 혁신의 다음 수를 함께 찾겠습니다.',
  } satisfies LocalizedString,
}

export const snapshot = {
  label: 'Profile',
  title: 'Twenty-six years in silicon-adjacent software',
  body: 'Senior engineer at Samsung System LSI with a career spanning flash storage firmware, Cupertino-resident Apple AP support, Galaxy mobile AP validation, Meta XR, Google Nexus/Pixel power work, Volmue AP collaboration, and current CP / Slim Modem silicon verification & validation. Tier-1 partners include Apple, Meta, Google, and Samsung.',
  signals: [
    '26+ years engineering',
    'System LSI · Samsung',
    'Apple · Meta · Google · Samsung',
    'AP · modem · storage',
  ],
}

export const careerArc = {
  label: 'Career arc',
  title: 'From flash firmware to Tier-1 silicon',
  intro:
    'A through-line of bringing storage and system software to product schedules—on-site with customers, and back home validating the next generation of mobile silicon.',
  nodes: [
    {
      period: '1996–2005',
      title: 'Foundations — drivers to NAND FTL',
      body: 'Started in printer and scanner device drivers (Fuji Xerox, EPSON), then Samsung Handset Platform and deep NAND/FTL work for SmartMedia, MMC, and mass-storage solutions—bad-block schemes, mapping, wear leveling, and power recovery.',
    },
    {
      period: '2006–2011',
      title: 'Apple resident — Cupertino & San Jose',
      body: 'Long-term dispatcher and SSI senior manager for Apple mobile projects: FPGA and silicon V&V, storage IP, on-site issue resolution, and team management supporting iPod, iPhone, and related AP programs. Recognized with an Appreciation Award for continuous business growth over $4B sales.',
    },
    {
      period: '2011–',
      title: 'Galaxy / MX — System LSI return',
      body: 'Returned to System LSI for next-generation application processor software: eMMC, UFS, SSD stacks and FTL consulting, with extensive Galaxy mobile AP verification & validation at MX (Suwon).',
    },
    {
      period: 'Recent',
      title: 'Meta XR → Google Nexus → Volmue → CP',
      body: 'Applied Tier-1 AP experience to XR (Meta), then Nexus (Google) including DVFS and power optimization for Pixel chipset series; collaborated on Volmue AP development with an overseas research institute (2023); currently responding to CP / Slim Modem silicon verification & validation.',
    },
  ],
}

export const selectedWork = {
  label: 'Selected work',
  title: 'Engagements that shaped the craft',
  items: [
    {
      partner: 'Apple',
      title: 'Mobile AP verification & validation',
      period: '2006–2012',
      body: 'Led and supported AP work for Apple iPOP and iPhone programs during Americas residency; FPGA & silicon V&V, PPN characterization, ASB/yield support, storage solution porting (Whimory FTL, TFS4, MOREX-II), and on-site engineering coordination from Samsung SSI in San Jose.',
    },
    {
      partner: 'Samsung MX',
      title: 'Galaxy mobile AP V&V',
      period: '2012–',
      body: 'Verification and validation for Galaxy series application processors—eMMC interface and protocol, boot sequence review, UFS specification review, and silicon validation across Flash Storage, mobile, automotive, and related System LSI programs.',
    },
    {
      partner: 'Meta',
      title: 'XR program',
      period: 'Recent',
      body: 'Applied mobile AP and Tier-1 customer experience to XR silicon and system validation work for Meta programs, bridging consumer AP rigor with emerging spatial computing constraints.',
    },
    {
      partner: 'Google',
      title: 'Nexus / Pixel chipset power',
      period: 'Recent',
      body: 'Owned Nexus-related AP work including DVFS table creation and power optimization for Pixel chipset series—practical silicon bring-up where performance and thermal budgets meet product schedules.',
    },
    {
      partner: 'Volmue',
      title: 'AP development collaboration',
      period: '2023',
      body: 'Collaborated on AP development for Volmue with an overseas research institute, extending System LSI practices into partner co-development.',
    },
    {
      partner: 'Samsung',
      title: 'CP / Slim Modem silicon V&V',
      period: 'Current',
      body: 'Currently corresponding on CP programs with Slim Modem silicon verification and validation—continuing the thread of making complex silicon behave under real product constraints.',
    },
  ],
}

export const storageRoots = {
  label: 'Storage roots',
  summary:
    'Earlier career depth in Flash Translation Layer design, analysis, and firmware for SmartMedia, MMC, SD, SecureMMC, and related NAND controllers—mapping algorithms, wear leveling, ECC, and sudden power-off recovery.',
  projects: [
    {
      title: 'SSFDC / SmartMedia FTL',
      body: 'Block-mapping FTL and filesystem work for SmartMedia cards; ECC and real-time bad-block handling.',
    },
    {
      title: 'Whimory & SecureMMC firmware',
      body: 'NAND FTL with interleaving and enhanced BBM; Kremlin SecureMMC / OMADRM integration.',
    },
    {
      title: 'cFTL, DBSR, Multicube analyses',
      body: 'Sector mapper / data-flow designs, descriptor-based remapping, and multi-channel MLC FTL studies for cards and MP3 platforms.',
    },
    {
      title: 'FTL publications & patents',
      body: 'Contributed to FTL algorithm publications (including STAFF lineage) and nonvolatile memory mapping control patents.',
    },
  ],
}

export const currentFocus = {
  label: { en: 'Current focus', ko: '현재 관심' } satisfies LocalizedString,
  title: {
    en: 'What I am exploring now',
    ko: '지금 파고 있는 축',
  } satisfies LocalizedString,
  intro: {
    en: 'Present interests that sit alongside silicon work—not a distant roadmap, but the questions occupying attention today.',
    ko: '실리콘 업무와 나란히 두고 있는 현재의 관심—먼 로드맵이 아니라, 지금 주의를 기울이는 질문들입니다.',
  } satisfies LocalizedString,
  axes: [
    {
      title: { en: 'Agentic AI', ko: 'Agentic AI' } satisfies LocalizedString,
      body: {
        en: 'Autonomous artificial intelligence for the goal.',
        ko: '목표를 향해 움직이는 자율형 인공지능.',
      } satisfies LocalizedString,
    },
    {
      title: {
        en: 'New frontier computing',
        ko: '새로운 컴퓨팅 프론티어',
      } satisfies LocalizedString,
      body: {
        en: 'A quantum and neuromorphic next-generation computing paradigm.',
        ko: '양자·뉴로모픽 등 차세대 컴퓨팅 패러다임.',
      } satisfies LocalizedString,
    },
    {
      title: {
        en: 'Human–machine synergy',
        ko: '인간–기계 시너지',
      } satisfies LocalizedString,
      body: {
        en: 'Technology to collaborate and expand their capabilities.',
        ko: '사람과 기계가 협력하며 능력을 확장하는 기술.',
      } satisfies LocalizedString,
    },
  ],
}

export const credentials = {
  label: 'Credentials',
  title: 'Evidence on the shelf',
  awards: [
    {
      title: 'Appreciation Award — continuous growth of business over $4B sales',
      issuer: 'Samsung SSI · Mr. Shin, VP',
      year: '2011',
    },
    {
      title: 'SecureMMC Best Award Project — Embedded Software',
      issuer: 'Samsung',
      year: '2005',
    },
    {
      title: 'Excellent Award Project — High Quality SW Development',
      issuer: 'Samsung',
      year: '2003',
    },
    {
      title: 'Mocha Best Award Project — Samsung Handset Platform',
      issuer: 'Samsung · Mr. Yoon, CEO',
      year: '2003',
    },
  ],
  patents: [
    {
      title: 'Nonvolatile memory, mapping control apparatus and method of the same',
      id: 'US 2006/0200617 A1',
    },
    {
      title: 'Flash memory and mapping control apparatus and method for flash memory',
      id: 'US 2005/0132127 A1',
    },
    {
      title: '비휘발성 메모리, 이를 위한 사상 제어 장치 및 방법',
      id: 'KR 20050002960A',
    },
  ],
  publications: [
    {
      title: 'A flash driver algorithm minimizing block erasure (STAFF Revision)',
      detail: 'with Tae-Sun Chung · 2007',
    },
    {
      title: 'LSTAFF — FTL System Software for Large Block Flash Memory',
      detail: 'Reviewer · 2004',
    },
    {
      title: 'STAFF (State Transition Applied Fast Flash)',
      detail: 'with Tae-Sun Chung, Myung-Jin Jung, Bumsoo Kim · 2004',
    },
  ],
  skills: [
    'Silicon verification & validation',
    'Application processor bring-up',
    'Slim modem / CP support',
    'FTL / NAND flash firmware',
    'UFS · eMMC · SSD storage stacks',
    'FPGA & silicon validation',
    'Tier-1 customer on-site engineering',
    'Embedded software leadership',
  ],
}

export const contact = {
  label: 'Contact',
  title: "Let's work together",
  body: 'Email me and let’s talk about silicon, systems, and the problems worth solving next.',
}
