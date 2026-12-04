export const siteConfig = {
  name: 'My Personal Hub',
  tagline: 'Ideas, projects, and writing in one creative home.',
  intro:
    'This is my corner of the internet for sharing projects, writing, and things I am exploring.',
  email: 'colinmccu@outlook.com',
  socials: {
    github: 'https://github.com/ColinMcC76',
    linkedin: 'https://www.linkedin.com/in/colin-mcc/',
    discord: 'https://discord.gg/XhaXx5vB3s',
  },
  payments: {
    paypal: 'https://www.paypal.me/colinmcc76',
    venmo: 'https://www.venmo.com/Colin-McCulloch-1',
  },
  githubUsername: 'ColinMcC76',
  ai: {
    hosts: ['ai.mcwhorezone.com'],
    services: [
      {
        id: 'qwen',
        name: 'Qwen',
        description: 'Local Qwen chat. The web UI is on the home network, so it opens from there.',
        url: 'http://192.168.1.48:8080/',
        address: '192.168.1.48:8080',
      },
    ],
  },
  resumePdfUrl: '/resume.pdf',
  minecraftArchiveUrl: 'https://minecraft.example.com',
  services: {
    intro:
      'IT help, hardware and software fixes, and full-stack website work for personal or business needs.',
    offerings: [
      {
        id: 'it-consultation',
        title: 'IT consultation',
        description:
          'Advice on setups, migrations, tooling choices, and practical next steps for home or small business IT.',
      },
      {
        id: 'hardware-repair',
        title: 'PC / hardware repair & upgrades',
        description:
          'Diagnostics and repair for desktops and laptops, docks, displays, and component upgrades.',
      },
      {
        id: 'software-troubleshooting',
        title: 'Software & OS troubleshooting',
        description:
          'Windows and macOS installs, drivers, performance issues, cleanup, and stubborn software problems.',
      },
      {
        id: 'mobile-support',
        title: 'Mobile device support',
        description:
          'Phones and tablets: setup, sync, connectivity, and day-to-day device troubleshooting.',
      },
      {
        id: 'website-development',
        title: 'Website development (front + back)',
        description:
          'Full front-end and back-end builds for personal sites, portfolios, and small business needs.',
      },
      {
        id: 'website-support',
        title: 'Website support & maintenance',
        description:
          'Updates, hosting help, bugfixes, content changes, and ongoing support after launch.',
      },
      {
        id: 'other',
        title: 'Other / general inquiry',
        description:
          'Automation, Discord/bot tooling, project scoping, or anything else technical you need help with.',
      },
    ],
  },
  resume: {
    summary:
      'IT Field Service Technician providing enterprise desktop support and endpoint lifecycle management across clinical and administrative environments in the UK HealthCare system.',
    experience: [
      {
        company: 'UK Healthcare',
        title: 'IT Field Service Technician',
        location: 'Lexington, KY',
        dates: 'December 2023 – Current',
        bullets: [
          {
            text: 'Provide enterprise desktop support and endpoint lifecycle management across multiple clinical and administrative environments within the UK HealthCare system.',
          },
          {
            text: 'Led endpoint deployments for a large-scale Windows 11 enterprise refresh project involving over 4,000 devices, ensuring seamless transition for clinical and administrative staff.',
          },
          {
            text: 'Perform enterprise device imaging and operating system deployment using PXE boot environments, including BIOS configuration, driver management, and automated deployment scripts.',
          },
          {
            text: 'Manage Active Directory device placement and organizational unit assignments to ensure correct Group Policy application and network resource access.',
          },
          {
            text: 'Utilize SCCM and Intune to monitor device connectivity, verify system compliance, and troubleshoot software deployments and update failures.',
          },
          {
            text: 'Administer Mac device management through JAMF, supporting configuration, troubleshooting, and system updates for enterprise macOS environments.',
          },
          {
            text: 'Use Dell Command Update daily to maintain hardware driver and firmware compliance across deployed systems.',
          },
          {
            text: 'Support enterprise infrastructure, including Active Directory, Group Policy, DNS, DHCP, network authentication, and enterprise file shares.',
          },
          {
            text: 'Troubleshot and resolved complex hardware and endpoint issues, including:',
            subItems: [
              'Docking station and multi-monitor display failures',
              'USB-C controller and hardware interface issues',
              'Driver conflicts and OS-level device failures',
              'VPN connectivity problems',
              'User profile corruption',
              'Network authentication and connectivity issues',
            ],
          },
          {
            text: 'Support enterprise clinical systems, including EPIC, Citrix environments, VMware Horizon, and thin client endpoints.',
          },
          {
            text: 'Participated in multi-site IT deployments across the Lexington region, supporting multiple clinics and hospital facilities.',
          },
          {
            text: 'Utilized PowerShell, batch scripting, and CLI tools to automate device configuration tasks, install software packages, and perform system diagnostics.',
          },
          {
            text: 'Assisted with software deployment validation and troubleshooting through System Center tools to ensure successful enterprise patching and application updates.',
          },
          {
            text: 'Collaborated daily with physicians, nurses, clinical administrators, and hospital leadership to resolve technical issues with minimal disruption to patient care.',
          },
        ],
      },
    ],
    education: [
      {
        school: 'University of Kentucky',
        degree: 'Bachelor of Science in Computer Science',
        location: 'Lexington, KY',
        dates: '2014 – 2016',
        note: 'Completed programming, electrical engineering, literature, and mathematics coursework.',
      },
    ],
    certifications: [
      'Google IT Support Professional Certificate (October 2023)',
      'CompTIA A+ Certification (Jan 2026)',
    ],
    skills: [
      'Windows OS',
      'OS X Support',
      'Enterprise Desktop Support',
      'ServiceUKnow',
      'Active Directory',
      'Network & Technical Troubleshooting',
      'Computer Hardware Support',
      'Mobile Device Management',
      'PowerShell',
      'Python',
      'CLI',
      'Customer Service',
      'Problem-Solving',
      'Communication & Collaboration',
      'Critical Thinking',
    ],
  },
};


export type SiteConfig = typeof siteConfig;
