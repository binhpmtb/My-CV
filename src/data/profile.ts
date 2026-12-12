export type Locale = 'en' | 'vi';
export type ExperienceCategoryId = 'all' | 'tech' | 'leadership' | 'operations';
export type TimelineCategoryId = 'all' | 'milestones' | 'certifications';
export type CitationStyle = 'IEEE' | 'APA' | 'BibTeX';
export type SectionId = 'about' | 'experience' | 'research' | 'skills' | 'timeline';

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period: string;
  isCurrent: boolean;
  isFeatured?: boolean;
  category: Exclude<ExperienceCategoryId, 'all'>;
  categoryLabel: string;
  highlights: string[];
}

export interface RecognitionItem {
  id: string;
  kicker: string;
  title: string;
  summary: string;
  issuer: string;
  details: string[];
  meta: { label: string; value: string }[];
}

export interface SkillGroup {
  code: string;
  title: string;
  description: string;
  tags: string[];
  isPlaceholder?: boolean;
}

export interface TimelineItem {
  id: string;
  year: string;
  entry: string;
  category: Exclude<TimelineCategoryId, 'all'>;
  categoryLabel: string;
}

export interface ProofHighlight {
  value: string;
  label: string;
  href: string;
}

export interface FlowStage {
  step: string;
  name: string;
  detail: string;
}

export interface ResearchPublication {
  projectTitle: string;
  code: string;
  period: string;
  supervisor: string;
  rating: string;
  paperTitle: string;
  problem: string;
  role: string;
  tools: string;
  toolsIsPlaceholder: boolean;
  result: string;
  objective: string;
  venueSummary: string;
  publisher: string;
  indexing: string;
  meta: { label: string; value: string }[];
  citations: Record<CitationStyle, string>;
}

export interface PortfolioContent {
  nav: { id: SectionId; label: string }[];
  header: {
    cta: string;
    primaryNavLabel: string;
    mobileNavLabel: string;
    openMenuLabel: string;
    closeMenuLabel: string;
  };
  skipToContent: string;
  languageSwitch: {
    ariaLabel: string;
    mobileLabel: string;
  };
  toast: {
    emailCopied: string;
    phoneCopied: string;
    citationCopied: string;
    copyFailed: string;
  };
  hero: {
    discipline: string;
    city: string;
    availability: string;
    roleTrack: string;
    roleTrackNote: string;
    majorPrefix: string;
    majorHighlight: string;
    majorSuffix: string;
    ledeBeforeCamera: string;
    ledeCamera: string;
    ledeAfterCamera: string;
    copyEmail: string;
    emailCopied: string;
    copyFailed: string;
    savePdf: string;
  };
  portrait: {
    alt: string;
    institutionCaption: string;
    dieLabel: string;
    pinOneLabel: string;
  };
  proofHighlights: ProofHighlight[];
  about: {
    heading: string;
    label: string;
    paragraphs: string[];
    facts: { label: string; value: string }[];
    education: {
      institution: string;
      period: string;
      program: string;
      faculty: string;
      courseworkLabel: string;
      coursework: string[];
    };
    flow: {
      kicker: string;
      title: string;
      disclaimer: string;
      stages: FlowStage[];
    };
  };
  experience: {
    heading: string;
    label: string;
    filterAriaLabel: string;
    currentLabel: string;
    featuredLabel: string;
    filters: { id: ExperienceCategoryId; label: string }[];
    items: ExperienceItem[];
  };
  research: {
    heading: string;
    label: string;
    awardsHeading: string;
    problemLabel: string;
    roleLabel: string;
    toolsLabel: string;
    resultLabel: string;
    copyCitation: string;
    citationCopied: string;
    inspectDetails: string;
    publication: ResearchPublication;
    recognitions: RecognitionItem[];
  };
  modal: {
    closeAriaLabel: string;
    citationFormatLabel: string;
    citationFormatsAriaLabel: string;
    copyPrefix: string;
    citationCopied: string;
  };
  skills: {
    heading: string;
    label: string;
    placeholderTag: string;
    items: SkillGroup[];
  };
  timeline: {
    heading: string;
    label: string;
    filterAriaLabel: string;
    filters: { id: TimelineCategoryId; label: string }[];
    items: TimelineItem[];
  };
  contact: {
    heading: string;
    label: string;
    note: string;
    emailLabel: string;
    phoneLabel: string;
    facebookLabel: string;
    locationLabel: string;
    locationValue: string;
    copy: string;
    copied: string;
    send: string;
    call: string;
    open: string;
  };
  footer: {
    updated: string;
    printResume: string;
    backToTop: string;
  };
}

export const SHARED_PROFILE = {
  brand: 'Phan Binh',
  name: 'Phan Mai Thanh Bình',
  initials: 'TB',
  email: 'binhpmtp1234@gmail.com',
  phoneDisplay: '0984 291 548',
  phoneHref: '+84984291548',
  facebookDisplay: 'facebook.com/pmtb15',
  facebookHref: 'https://facebook.com/pmtb15',
} as const;

const SHARED_CITATIONS: Record<CitationStyle, string> = {
  IEEE: 'P. M. T. Bình et al., "Design of FSO-MIMO Wireless Optical Channels to Increase Signal-to-Noise Ratio on River and Swamp Transmission Lines," in Proc. 8th Int. Conf. on Environment and Ocean Engineering (ICEOE 2025), Lecture Notes in Civil Engineering, Springer, 2025.',
  APA: 'Phan, M. T. B., et al. (2025). Design of FSO-MIMO wireless optical channels to increase signal-to-noise ratio on river and swamp transmission lines. In Proceedings of the 8th International Conference on Environment and Ocean Engineering (ICEOE 2025), Lecture Notes in Civil Engineering. Springer.',
  BibTeX: `@inproceedings{phan2025fsomimo,
  author    = {Phan, Mai Thanh Bình and others},
  title     = {Design of FSO-MIMO Wireless Optical Channels to Increase Signal-to-Noise Ratio on River and Swamp Transmission Lines},
  booktitle = {Proceedings of the 8th International Conference on Environment and Ocean Engineering (ICEOE 2025)},
  series    = {Lecture Notes in Civil Engineering},
  publisher = {Springer},
  year      = {2025}
}`,
};

export const CONTENT: Record<Locale, PortfolioContent> = {
  en: {
    nav: [
      { id: 'about', label: 'About' },
      { id: 'experience', label: 'Experience' },
      { id: 'research', label: 'Research' },
      { id: 'skills', label: 'Skills' },
      { id: 'timeline', label: 'Timeline' },
    ],
    header: {
      cta: 'Contact',
      primaryNavLabel: 'Primary navigation',
      mobileNavLabel: 'Mobile navigation',
      openMenuLabel: 'Open navigation menu',
      closeMenuLabel: 'Close navigation menu',
    },
    skipToContent: 'Skip to main content',
    languageSwitch: {
      ariaLabel: 'Switch language to Vietnamese',
      mobileLabel: 'Chuyển sang Tiếng Việt',
    },
    toast: {
      emailCopied: 'Copied email address',
      phoneCopied: 'Copied phone number',
      citationCopied: 'Copied citation to clipboard',
      copyFailed: 'Copy failed — please select and copy manually',
    },
    hero: {
      discipline: 'Electronics & Telecommunications Engineering',
      city: 'Ho Chi Minh City',
      availability: 'Open to opportunities',
      roleTrack: 'Physical Design - VLSI',
      roleTrackNote: 'Target Track',
      majorPrefix: 'Fourth-year ',
      majorHighlight: 'Electronics & Telecommunications Engineering',
      majorSuffix: ' student at Saigon University.',
      ledeBeforeCamera: 'Internship experience supporting the ',
      ledeCamera: 'AI Chip Camera (CDC)',
      ledeAfterCamera: ' project at FPT Telecom.',
      copyEmail: 'Copy Email',
      emailCopied: 'Copied',
      copyFailed: 'Copy failed',
      savePdf: 'Save PDF',
    },
    portrait: {
      alt: 'Portrait of Phan Mai Thanh Bình',
      institutionCaption: 'Saigon University · 2023 – 2028',
      dieLabel: 'VLSI · EET',
      pinOneLabel: 'PIN 1',
    },
    proofHighlights: [
      {
        value: 'FPT Telecom',
        label: 'Project Support Intern · AI Chip Camera (CDC)',
        href: '#experience',
      },
      {
        value: 'ICEOE 2025',
        label: 'Springer-indexed FSO-MIMO paper',
        href: '#research',
      },
      {
        value: '1st Prize',
        label: 'Creation X · Smart Garden IoT',
        href: '#research',
      },
      {
        value: '2023 – 2028',
        label: 'B.Eng. · Saigon University',
        href: '#about',
      },
    ],
    about: {
      heading: 'About',
      label: 'Profile & Focus',
      paragraphs: [
        "I'm a fourth-year student in Electronics and Telecommunications Engineering, currently working as a Project Support Intern on the AI Chip Camera project at FPT Telecom, assisting with project planning.",
        'Student association work taught me how to organize people, run internal communication, and take a program from idea to execution. I learn standardized processes quickly, pay attention to detail, and care about the team doing well—not just my own part.',
        'On the technical side, my favourite ground is where signals meet the real world: optical channels over rivers, VLANs in a lab rack, and sensors in a smart garden.',
      ],
      facts: [
        { label: 'Target track', value: 'Physical Design - VLSI' },
        { label: 'Based in', value: 'Tăng Nhơn Phú, Ho Chi Minh City' },
        { label: 'University', value: 'Saigon University (4th year)' },
        { label: 'Current role', value: 'Project Support Intern, FPT Telecom' },
        { label: 'English goal', value: 'TOEIC 600+ by end of 2026' },
      ],
      education: {
        institution: 'Saigon University',
        period: '2023 – 2028',
        program: 'Electronics & Telecommunications Engineering',
        faculty: 'Faculty of Engineering and Technology',
        courseworkLabel: 'Relevant coursework',
        coursework: [
          'Microcontroller Engineering',
          'Digital Signal Processing',
          'Computer Networks',
          'Data Communication',
          'Optical Communications',
          'Circuit Theory',
          'Information Theory',
          'IoT Programming',
        ],
      },
      flow: {
        kicker: 'Study Direction · Not Prior Work Experience',
        title: 'Physical Design Flow (RTL-to-GDSII)',
        disclaimer:
          'This diagram illustrates the core IC backend sequence I am studying and targeting next. It represents my learning orientation rather than completed production tape-out experience.',
        stages: [
          {
            step: '01',
            name: 'Floorplan',
            detail: 'Die dimensions, macro placement, I/O layout, and power grid planning.',
          },
          {
            step: '02',
            name: 'Placement',
            detail: 'Standard-cell positioning for balanced wirelength and routing congestion.',
          },
          {
            step: '03',
            name: 'CTS',
            detail: 'Clock tree synthesis to manage clock skew and insertion latency.',
          },
          {
            step: '04',
            name: 'Routing',
            detail: 'Global and detailed metal interconnect routing following design rules.',
          },
          {
            step: '05',
            name: 'Signoff',
            detail: 'Final timing, DRC, and LVS verification prior to GDSII delivery.',
          },
        ],
      },
    },
    experience: {
      heading: 'Experience',
      label: 'Work & Activities',
      filterAriaLabel: 'Filter experience by area',
      currentLabel: 'Current',
      featuredLabel: 'Key Project',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'tech', label: 'Tech & Project' },
        { id: 'leadership', label: 'Leadership' },
        { id: 'operations', label: 'Operations' },
      ],
      items: [
        {
          id: 'fpt-telecom',
          role: 'Project Support Intern · AI Chip Camera (CDC) Project Planning',
          organization: 'FPT Telecom',
          period: 'Present',
          isCurrent: true,
          isFeatured: true,
          category: 'tech',
          categoryLabel: 'Tech & Project',
          highlights: [
            'Supported the implementation plan and progress tracking for the AI Chip Camera (CDC) project; compiled information for stakeholder reports.',
            'Coordinated with technical and operations teams to keep documentation and work checklists up to date.',
            'Built time management and problem-solving habits in a professional tech corporate environment.',
          ],
        },
        {
          id: 'head-of-comms',
          role: 'Executive Committee · Head of Communications',
          organization: 'Student Association, Faculty of Engineering and Technology',
          period: '05/2025 – Present',
          isCurrent: true,
          category: 'leadership',
          categoryLabel: 'Leadership',
          highlights: [
            "Coordinated and managed people for the Faculty's activities.",
            "Produced visual content and applied graphic design to strengthen the Faculty's brand identity.",
            'Developed ideas, shot and edited videos, and designed communication materials.',
          ],
        },
        {
          id: 'mycobox-farm',
          role: 'Seasonal Worker',
          organization: 'Mycobox Straw Mushroom Farm',
          period: '07/2026',
          isCurrent: false,
          category: 'operations',
          categoryLabel: 'Operations',
          highlights: [
            "Processed, harvested, and packaged straw mushrooms following the farm's industrial procedures.",
            'Handled physically demanding work under labor safety rules and organized tasks to a short timeframe as a team.',
          ],
        },
        {
          id: 'network-lab',
          role: 'Collaborator · Network Infrastructure Simulation & Lab Deployment',
          organization: 'Academic project',
          period: '03/2026',
          isCurrent: false,
          category: 'tech',
          categoryLabel: 'Tech & Project',
          highlights: [
            'Configured LAN/VLAN networks for simulated enterprise models.',
            'Followed standard technical procedures with systems thinking and attention to detail.',
          ],
        },
      ],
    },
    research: {
      heading: 'Research & Awards',
      label: 'Publication & Honors',
      awardsHeading: 'Competitions & Recognition',
      problemLabel: 'Problem',
      roleLabel: 'Role',
      toolsLabel: 'Tools',
      resultLabel: 'Result',
      copyCitation: 'Copy Citation',
      citationCopied: 'Copied',
      inspectDetails: 'View Full Details',
      publication: {
        projectTitle: 'University-level Scientific Research Project',
        code: 'SV2024-116',
        period: '2024 – 2025',
        supervisor: 'Dr. Hồ Văn Cừu',
        rating: 'Rated Good',
        paperTitle:
          'Design of FSO-MIMO Wireless Optical Channels to Increase Signal-to-Noise Ratio on River and Swamp Transmission Lines',
        problem:
          'Modelling free-space optical (FSO-MIMO) wireless channels to improve signal-to-noise ratio and serve as a backup link for river- and swamp-crossing fiber optic lines.',
        role: 'Co-author on project SV2024-116, supervised by Dr. Hồ Văn Cừu.',
        tools: 'Placeholder — specific simulation software and modelling tools to be added.',
        toolsIsPlaceholder: true,
        result:
          'Rated Good at university review. Accepted and presented at ICEOE 2025; published in Springer Lecture Notes in Civil Engineering (EI Compendex, Scopus, Inspec).',
        objective:
          'Research on free-space optical channel models to establish a backup transmission line for river-crossing fiber optic links.',
        venueSummary:
          'Co-author. Accepted and presented at ICEOE 2025, the 8th International Conference on Environment and Ocean Engineering.',
        publisher: 'Springer · Lecture Notes in Civil Engineering',
        indexing: 'EI Compendex · Scopus · Inspec',
        citations: SHARED_CITATIONS,
        meta: [
          { label: 'Project code', value: 'SV2024-116' },
          { label: 'Duration', value: '2024 – 2025' },
          { label: 'Evaluation', value: 'Rated Good' },
          { label: 'Supervisor', value: 'Dr. Hồ Văn Cừu' },
          { label: 'Conference', value: 'ICEOE 2025 (8th Edition)' },
          { label: 'Publisher', value: 'Springer · Lecture Notes in Civil Engineering' },
          { label: 'Indexing', value: 'EI Compendex, Scopus, Inspec' },
          { label: 'Role', value: 'Co-author' },
        ],
      },
      recognitions: [
        {
          id: 'smart-garden',
          kicker: '1st Prize · Creation X',
          title: 'Smart Garden',
          summary: 'IoT project for automated garden monitoring and care.',
          issuer: 'EET Club, Faculty of Engineering and Technology',
          details: [
            'Awarded 1st Prize at the Creation X academic competition organized by the EET Club at Saigon University.',
            'Combined embedded sensing and automated control concepts to monitor garden conditions and streamline routine plant care.',
          ],
          meta: [
            { label: 'Standing', value: '1st Prize' },
            { label: 'Competition', value: 'Creation X' },
            { label: 'Organizer', value: 'EET Club, Faculty of Engineering & Technology' },
            { label: 'Domain', value: 'IoT & Embedded Systems' },
          ],
        },
        {
          id: 'student-contracker',
          kicker: '3rd Prize · Creation IX',
          title: 'Student Contrack-er',
          summary: 'Website built on Google AI Studio that helps students check contracts.',
          issuer: 'EET Club, Faculty of Engineering and Technology',
          details: [
            'Awarded 3rd Prize at the Creation IX academic competition hosted by the EET Club.',
            'Built on Google AI Studio as a practical web tool helping university students inspect everyday agreements and contracts.',
          ],
          meta: [
            { label: 'Standing', value: '3rd Prize' },
            { label: 'Competition', value: 'Creation IX' },
            { label: 'Organizer', value: 'EET Club, Faculty of Engineering & Technology' },
            { label: 'Domain', value: 'Web Application' },
          ],
        },
        {
          id: 'certificate-of-merit',
          kicker: 'Certificate of Merit · 10/2025',
          title: 'Outstanding Achievement in Student Activities',
          summary:
            'Recognized by the Student Association Executive Committee for academic year 2024 – 2025.',
          issuer: 'Student Association Executive Committee, Saigon University',
          details: [
            'Conferred in October 2025 for sustained contributions to student programs, team coordination, and faculty communications throughout academic year 2024 – 2025.',
          ],
          meta: [
            { label: 'Award date', value: 'October 2025' },
            { label: 'Term', value: 'Academic Year 2024 – 2025' },
            { label: 'Issuer', value: 'Student Association Executive Committee, Saigon University' },
          ],
        },
      ],
    },
    modal: {
      closeAriaLabel: 'Close detail dialog',
      citationFormatLabel: 'Citation format',
      citationFormatsAriaLabel: 'Citation formats',
      copyPrefix: 'Copy',
      citationCopied: 'Copied',
    },
    skills: {
      heading: 'Skills',
      label: 'Capability Groups',
      placeholderTag: 'To be updated',
      items: [
        {
          code: 'HARDWARE / NET',
          title: 'Technical',
          description:
            'LAN/VLAN configuration, IoT programming, microcontrollers, and optical channel modelling.',
          tags: ['LAN/VLAN', 'IoT Programming', 'Microcontrollers', 'Optical Modelling'],
        },
        {
          code: 'VLSI / BACKEND',
          title: 'Physical Design - VLSI',
          description:
            'Placeholder — EDA tools, scripting languages, and RTL-to-GDSII lab coursework will be listed here as completed.',
          tags: ['Study Direction'],
          isPlaceholder: true,
        },
        {
          code: 'TOOLS / MEDIA',
          title: 'Office & Media',
          description:
            'Google Workspace and Microsoft Office (MOS Word, MOS PowerPoint). Graphic design, video shooting, and editing.',
          tags: ['Google Workspace', 'MOS Word', 'MOS PowerPoint', 'Video & Design'],
        },
        {
          code: 'COORDINATION',
          title: 'Teamwork & Leadership',
          description:
            'Leading Youth Union and Student Association teams; running programs from initial idea to execution.',
          tags: ['Team Coordination', 'Program Delivery', 'Internal Comms'],
        },
        {
          code: 'OPERATIONS',
          title: 'Work Ethic',
          description:
            'Learns technical procedures fast, follows labor safety rules, punctual, and accustomed to lab and factory settings.',
          tags: ['Standard Procedures', 'Labor Safety', 'Punctuality'],
        },
        {
          code: 'LANGUAGE',
          title: 'English',
          description:
            'Reads technical documents, equipment configurations, and hardware specs. Working toward TOEIC 600+ by end of 2026.',
          tags: ['Technical Reading', 'Hardware Specs', 'Target TOEIC 600+'],
        },
      ],
    },
    timeline: {
      heading: 'Timeline',
      label: 'Milestones & Certificates',
      filterAriaLabel: 'Filter timeline entries',
      filters: [
        { id: 'all', label: 'All' },
        { id: 'milestones', label: 'Milestones' },
        { id: 'certifications', label: 'Certifications' },
      ],
      items: [
        {
          id: 'tl-fpt',
          year: '2026',
          entry: 'Project Support Intern at FPT Telecom, AI Chip Camera (CDC) project',
          category: 'milestones',
          categoryLabel: 'Milestone',
        },
        {
          id: 'tl-lab-farm',
          year: '2026',
          entry: 'Network infrastructure lab project · seasonal work at Mycobox farm',
          category: 'milestones',
          categoryLabel: 'Milestone',
        },
        {
          id: 'tl-iceoe',
          year: '2025',
          entry:
            'FSO-MIMO paper at ICEOE 2025 (Springer) · Head of Communications · Certificate of Merit',
          category: 'milestones',
          categoryLabel: 'Milestone',
        },
        {
          id: 'tl-research',
          year: '2024',
          entry: 'Started university scientific research project SV2024-116',
          category: 'milestones',
          categoryLabel: 'Milestone',
        },
        {
          id: 'tl-sgu',
          year: '2023',
          entry: 'Entered Saigon University, Electronics & Telecommunications Engineering',
          category: 'milestones',
          categoryLabel: 'Milestone',
        },
        {
          id: 'tl-mos-ppt',
          year: '2022',
          entry: 'MOS PowerPoint Office 2016',
          category: 'certifications',
          categoryLabel: 'Certificate',
        },
        {
          id: 'tl-mos-word',
          year: '2021',
          entry: 'MOS Word Office 2016',
          category: 'certifications',
          categoryLabel: 'Certificate',
        },
      ],
    },
    contact: {
      heading: 'Get in touch',
      label: 'Contact',
      note: 'Looking for internships and roles in telecom, networking, or tech project coordination. The fastest way to reach me is email.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      facebookLabel: 'Facebook',
      locationLabel: 'Based in',
      locationValue: 'Tăng Nhơn Phú, Ho Chi Minh City',
      copy: 'Copy',
      copied: 'Copied',
      send: 'Send',
      call: 'Call',
      open: 'Open',
    },
    footer: {
      updated: 'Updated December 11, 2026',
      printResume: 'Print resume',
      backToTop: 'Back to top',
    },
  },
  vi: {
    nav: [
      { id: 'about', label: 'Giới thiệu' },
      { id: 'experience', label: 'Kinh nghiệm' },
      { id: 'research', label: 'Nghiên cứu' },
      { id: 'skills', label: 'Kỹ năng' },
      { id: 'timeline', label: 'Cột mốc' },
    ],
    header: {
      cta: 'Liên hệ',
      primaryNavLabel: 'Điều hướng chính',
      mobileNavLabel: 'Điều hướng di động',
      openMenuLabel: 'Mở menu điều hướng',
      closeMenuLabel: 'Đóng menu điều hướng',
    },
    skipToContent: 'Chuyển đến nội dung chính',
    languageSwitch: {
      ariaLabel: 'Chuyển ngôn ngữ sang tiếng Anh',
      mobileLabel: 'Switch to English',
    },
    toast: {
      emailCopied: 'Đã sao chép email',
      phoneCopied: 'Đã sao chép số điện thoại',
      citationCopied: 'Đã sao chép trích dẫn',
      copyFailed: 'Không thể sao chép — vui lòng chọn thủ công',
    },
    hero: {
      discipline: 'Kỹ thuật Điện tử - Viễn thông',
      city: 'TP. Hồ Chí Minh',
      availability: 'Sẵn sàng đón nhận cơ hội',
      roleTrack: 'Physical Design - VLSI',
      roleTrackNote: 'Định hướng',
      majorPrefix: 'Sinh viên năm tư ngành ',
      majorHighlight: 'Kỹ thuật Điện tử - Viễn thông',
      majorSuffix: ' tại Trường Đại học Sài Gòn.',
      ledeBeforeCamera: 'Có kinh nghiệm thực tập Hỗ trợ dự án ',
      ledeCamera: 'AI Chip Camera (CDC)',
      ledeAfterCamera: ' tại FPT Telecom.',
      copyEmail: 'Sao chép email',
      emailCopied: 'Đã sao chép',
      copyFailed: 'Lỗi sao chép',
      savePdf: 'Lưu PDF',
    },
    portrait: {
      alt: 'Ảnh chân dung Phan Mai Thanh Bình',
      institutionCaption: 'Đại học Sài Gòn · 2023 – 2028',
      dieLabel: 'VLSI · EET',
      pinOneLabel: 'PIN 1',
    },
    proofHighlights: [
      {
        value: 'FPT Telecom',
        label: 'Thực tập sinh Hỗ trợ dự án · AI Chip Camera (CDC)',
        href: '#experience',
      },
      {
        value: 'ICEOE 2025',
        label: 'Bài báo FSO-MIMO chỉ mục Springer',
        href: '#research',
      },
      {
        value: 'Giải Nhất',
        label: 'Creation X · IoT Smart Garden',
        href: '#research',
      },
      {
        value: '2023 – 2028',
        label: 'Kỹ sư · Đại học Sài Gòn',
        href: '#about',
      },
    ],
    about: {
      heading: 'Giới thiệu',
      label: 'Hồ sơ & Định hướng',
      paragraphs: [
        'Mình là sinh viên năm tư ngành Kỹ thuật Điện tử – Viễn thông, hiện là Thực tập sinh Hỗ trợ dự án tại FPT Telecom, tham gia lập kế hoạch cho dự án AI Chip Camera.',
        'Hoạt động trong Hội Sinh viên giúp mình rèn khả năng điều phối nhân sự, truyền thông nội bộ và triển khai chương trình từ ý tưởng đến khi hoàn thiện. Mình tiếp thu nhanh quy trình chuẩn hóa, chú trọng tiểu tiết và đề cao kết quả chung của cả nhóm.',
        'Về mặt kỹ thuật, mình đặc biệt hứng thú ở nơi tín hiệu gắn với thực tế: kênh truyền quang vượt sông, hệ thống VLAN trong phòng lab và cảm biến trong khu vườn thông minh.',
      ],
      facts: [
        { label: 'Định hướng', value: 'Physical Design - VLSI' },
        { label: 'Khu vực', value: 'Tăng Nhơn Phú, TP. Hồ Chí Minh' },
        { label: 'Trường học', value: 'Đại học Sài Gòn (Năm tư)' },
        { label: 'Vị trí hiện tại', value: 'Thực tập sinh Hỗ trợ dự án, FPT Telecom' },
        { label: 'Mục tiêu tiếng Anh', value: 'TOEIC 600+ vào cuối năm 2026' },
      ],
      education: {
        institution: 'Trường Đại học Sài Gòn',
        period: '2023 – 2028',
        program: 'Kỹ thuật Điện tử – Viễn thông',
        faculty: 'Khoa Kỹ thuật và Công nghệ',
        courseworkLabel: 'Các môn học tiêu biểu',
        coursework: [
          'Kỹ thuật vi điều khiển',
          'Xử lý tín hiệu số',
          'Mạng máy tính',
          'Truyền số liệu',
          'Thông tin quang',
          'Lý thuyết mạch',
          'Lý thuyết thông tin',
          'Lập trình IoT',
        ],
      },
      flow: {
        kicker: 'Định hướng học tập · Chưa phải kinh nghiệm thực tế',
        title: 'Quy trình Physical Design (RTL-to-GDSII)',
        disclaimer:
          'Sơ đồ này thể hiện chuỗi công đoạn thiết kế vật lý vi mạch mà mình đang tìm hiểu và định hướng theo đuổi, không trình bày như kinh nghiệm triển khai dự án thực tế.',
        stages: [
          {
            step: '01',
            name: 'Floorplan',
            detail: 'Hoạch định diện tích die, vị trí macro, chân I/O và mạng lưới nguồn.',
          },
          {
            step: '02',
            name: 'Placement',
            detail: 'Bố trí standard cell cân bằng độ dài dây nối và mật độ tắc nghẽn.',
          },
          {
            step: '03',
            name: 'CTS',
            detail: 'Tổng hợp cây xung nhịp nhằm kiểm soát độ lệch và độ trễ clock.',
          },
          {
            step: '04',
            name: 'Routing',
            detail: 'Đi dây kết nối các lớp kim loại tuân thủ chặt chẽ luật thiết kế.',
          },
          {
            step: '05',
            name: 'Signoff',
            detail: 'Kiểm tra timing, DRC và LVS lần cuối trước khi xuất tệp GDSII.',
          },
        ],
      },
    },
    experience: {
      heading: 'Kinh nghiệm',
      label: 'Công việc & Hoạt động',
      filterAriaLabel: 'Lọc kinh nghiệm theo lĩnh vực',
      currentLabel: 'Hiện tại',
      featuredLabel: 'Dự án trọng tâm',
      filters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'tech', label: 'Kỹ thuật & Dự án' },
        { id: 'leadership', label: 'Lãnh đạo & tình nguyện' },
        { id: 'operations', label: 'Vận hành' },
      ],
      items: [
        {
          id: 'fpt-telecom',
          role: 'Thực tập sinh Hỗ trợ dự án · Lập kế hoạch dự án AI Chip Camera (CDC)',
          organization: 'FPT Telecom',
          period: 'Hiện tại',
          isCurrent: true,
          isFeatured: true,
          category: 'tech',
          categoryLabel: 'Kỹ thuật & Dự án',
          highlights: [
            'Hỗ trợ lập kế hoạch triển khai và theo dõi tiến độ dự án AI Chip Camera (CDC); tổng hợp thông tin phục vụ báo cáo cho các bên liên quan.',
            'Phối hợp với đội ngũ kỹ thuật và vận hành để cập nhật đầy đủ tài liệu và danh mục công việc.',
            'Rèn luyện kỹ năng quản lý thời gian và giải quyết vấn đề trong môi trường doanh nghiệp công nghệ chuyên nghiệp.',
          ],
        },
        {
          id: 'head-of-comms',
          role: 'Ủy viên Ban Chấp hành · Trưởng ban Truyền thông',
          organization: 'Liên chi Hội Sinh viên, Khoa Kỹ thuật và Công nghệ',
          period: '05/2025 – Hiện tại',
          isCurrent: true,
          category: 'leadership',
          categoryLabel: 'Lãnh đạo & Truyền thông',
          highlights: [
            'Điều phối và quản lý nhân sự cho các hoạt động, sự kiện của Khoa.',
            'Sản xuất nội dung hình ảnh và ứng dụng thiết kế đồ họa nhằm củng cố nhận diện thương hiệu của Khoa.',
            'Xây dựng ý tưởng, quay dựng video và thiết kế các ấn phẩm truyền thông.',
          ],
        },
        {
          id: 'mycobox-farm',
          role: 'Nhân viên thời vụ',
          organization: 'Trang trại nấm rơm Mycobox',
          period: '07/2026',
          isCurrent: false,
          category: 'operations',
          categoryLabel: 'Vận hành',
          highlights: [
            'Sơ chế, thu hoạch và đóng gói nấm rơm tuân thủ quy trình công nghiệp của trang trại.',
            'Đáp ứng công việc cường độ cao theo đúng quy định an toàn lao động và phối hợp chia việc hoàn thành trong thời gian ngắn.',
          ],
        },
        {
          id: 'network-lab',
          role: 'Cộng tác viên · Mô phỏng hạ tầng mạng & Triển khai phòng lab',
          organization: 'Dự án học thuật',
          period: '03/2026',
          isCurrent: false,
          category: 'tech',
          categoryLabel: 'Kỹ thuật & Dự án',
          highlights: [
            'Cấu hình mạng LAN/VLAN cho các mô hình doanh nghiệp mô phỏng.',
            'Thực hiện đúng quy trình kỹ thuật chuẩn với tư duy hệ thống và sự cẩn trọng trong từng chi tiết.',
          ],
        },
      ],
    },
    research: {
      heading: 'Nghiên cứu & Giải thưởng',
      label: 'Công bố & Thành tích',
      awardsHeading: 'Cuộc thi & Khen thưởng',
      problemLabel: 'Vấn đề',
      roleLabel: 'Vai trò',
      toolsLabel: 'Công cụ',
      resultLabel: 'Kết quả',
      copyCitation: 'Sao chép trích dẫn',
      citationCopied: 'Đã sao chép',
      inspectDetails: 'Xem chi tiết',
      publication: {
        projectTitle: 'Đề tài Nghiên cứu Khoa học cấp Trường',
        code: 'SV2024-116',
        period: '2024 – 2025',
        supervisor: 'TS. Hồ Văn Cừu',
        rating: 'Xếp loại Tốt',
        paperTitle:
          'Design of FSO-MIMO Wireless Optical Channels to Increase Signal-to-Noise Ratio on River and Swamp Transmission Lines',
        problem:
          'Nghiên cứu mô hình kênh truyền quang không dây FSO-MIMO nhằm tăng tỷ số tín hiệu trên nhiễu (SNR) và thiết lập tuyến truyền dẫn dự phòng cho cáp quang vượt sông, đầm lầy.',
        role: 'Đồng tác giả trong đề tài SV2024-116, dưới sự hướng dẫn của TS. Hồ Văn Cừu.',
        tools: 'Placeholder — sẽ bổ sung tên phần mềm và môi trường mô phỏng cụ thể.',
        toolsIsPlaceholder: true,
        result:
          'Đề tài xếp loại Tốt. Bài báo được chấp nhận và trình bày tại ICEOE 2025, xuất bản bởi Springer — Lecture Notes in Civil Engineering (EI Compendex, Scopus, Inspec).',
        objective:
          'Nghiên cứu mô hình kênh truyền quang trong không gian tự do (FSO) nhằm thiết lập tuyến truyền dẫn dự phòng cho cáp quang vượt sông.',
        venueSummary:
          'Đồng tác giả. Bài báo được chấp nhận và trình bày tại ICEOE 2025 — Hội nghị Quốc tế lần thứ 8 về Kỹ thuật Môi trường và Đại dương.',
        publisher: 'Springer · Lecture Notes in Civil Engineering',
        indexing: 'EI Compendex · Scopus · Inspec',
        citations: SHARED_CITATIONS,
        meta: [
          { label: 'Mã đề tài', value: 'SV2024-116' },
          { label: 'Thời gian', value: '2024 – 2025' },
          { label: 'Đánh giá', value: 'Xếp loại Tốt' },
          { label: 'Giảng viên hướng dẫn', value: 'TS. Hồ Văn Cừu' },
          { label: 'Hội nghị', value: 'ICEOE 2025 (Lần thứ 8)' },
          { label: 'Nhà xuất bản', value: 'Springer · Lecture Notes in Civil Engineering' },
          { label: 'Chỉ mục', value: 'EI Compendex, Scopus, Inspec' },
          { label: 'Vai trò', value: 'Đồng tác giả' },
        ],
      },
      recognitions: [
        {
          id: 'smart-garden',
          kicker: 'Giải Nhất · Creation X',
          title: 'Smart Garden',
          summary: 'Dự án IoT giám sát và chăm sóc khu vườn tự động.',
          issuer: 'CLB EET, Khoa Kỹ thuật và Công nghệ',
          details: [
            'Đạt Giải Nhất tại cuộc thi học thuật Creation X do CLB EET, Trường Đại học Sài Gòn tổ chức.',
            'Kết hợp cảm biến nhúng và điều khiển tự động nhằm theo dõi điều kiện môi trường và tối ưu việc chăm sóc cây trồng.',
          ],
          meta: [
            { label: 'Thành tích', value: 'Giải Nhất' },
            { label: 'Cuộc thi', value: 'Creation X' },
            { label: 'Đơn vị tổ chức', value: 'CLB EET, Khoa Kỹ thuật và Công nghệ' },
            { label: 'Lĩnh vực', value: 'IoT & Hệ thống nhúng' },
          ],
        },
        {
          id: 'student-contracker',
          kicker: 'Giải Ba · Creation IX',
          title: 'Student Contrack-er',
          summary: 'Website xây dựng trên Google AI Studio hỗ trợ sinh viên kiểm tra hợp đồng.',
          issuer: 'CLB EET, Khoa Kỹ thuật và Công nghệ',
          details: [
            'Đạt Giải Ba tại cuộc thi học thuật Creation IX do CLB EET tổ chức.',
            'Xây dựng trên nền tảng Google AI Studio nhằm giúp sinh viên rà soát và kiểm tra các điều khoản hợp đồng thuận tiện hơn.',
          ],
          meta: [
            { label: 'Thành tích', value: 'Giải Ba' },
            { label: 'Cuộc thi', value: 'Creation IX' },
            { label: 'Đơn vị tổ chức', value: 'CLB EET, Khoa Kỹ thuật và Công nghệ' },
            { label: 'Lĩnh vực', value: 'Ứng dụng Web' },
          ],
        },
        {
          id: 'certificate-of-merit',
          kicker: 'Giấy khen · 10/2025',
          title: 'Thành tích xuất sắc trong công tác Hội và phong trào sinh viên',
          summary: 'Ban Chấp hành Hội Sinh viên Trường Đại học Sài Gòn trao tặng năm học 2024 – 2025.',
          issuer: 'Ban Chấp hành Hội Sinh viên, Đại học Sài Gòn',
          details: [
            'Được khen thưởng vào tháng 10/2025 vì những đóng góp tích cực trong tổ chức chương trình, điều phối đội ngũ và truyền thông cấp Khoa suốt năm học 2024 – 2025.',
          ],
          meta: [
            { label: 'Thời điểm trao', value: 'Tháng 10/2025' },
            { label: 'Năm học', value: '2024 – 2025' },
            { label: 'Đơn vị cấp', value: 'Ban Chấp hành Hội Sinh viên, Đại học Sài Gòn' },
          ],
        },
      ],
    },
    modal: {
      closeAriaLabel: 'Đóng hộp thoại chi tiết',
      citationFormatLabel: 'Định dạng trích dẫn',
      citationFormatsAriaLabel: 'Các định dạng trích dẫn',
      copyPrefix: 'Sao chép',
      citationCopied: 'Đã sao chép',
    },
    skills: {
      heading: 'Kỹ năng',
      label: 'Nhóm năng lực',
      placeholderTag: 'Đang cập nhật',
      items: [
        {
          code: 'PHẦN CỨNG / MẠNG',
          title: 'Kỹ thuật',
          description:
            'Cấu hình LAN/VLAN, lập trình IoT, vi điều khiển và mô hình hóa kênh truyền quang.',
          tags: ['LAN/VLAN', 'Lập trình IoT', 'Vi điều khiển', 'Mô hình quang'],
        },
        {
          code: 'VLSI / BACKEND',
          title: 'Physical Design - VLSI',
          description:
            'Placeholder — sẽ bổ sung công cụ EDA, ngôn ngữ script và các bài lab RTL-to-GDSII sau khi hoàn thành.',
          tags: ['Định hướng học tập'],
          isPlaceholder: true,
        },
        {
          code: 'CÔNG CỤ / MEDIA',
          title: 'Văn phòng & Truyền thông',
          description:
            'Google Workspace và Microsoft Office (MOS Word, MOS PowerPoint). Thiết kế đồ họa, quay và dựng video.',
          tags: ['Google Workspace', 'MOS Word', 'MOS PowerPoint', 'Thiết kế & Video'],
        },
        {
          code: 'ĐIỀU PHỐI',
          title: 'Làm việc nhóm & Lãnh đạo',
          description:
            'Điều phối đội ngũ Đoàn – Hội Sinh viên; tổ chức và vận hành chương trình từ ý tưởng ban đầu đến thực thi.',
          tags: ['Điều phối nhóm', 'Tổ chức sự kiện', 'Truyền thông nội bộ'],
        },
        {
          code: 'VẬN HÀNH',
          title: 'Tác phong làm việc',
          description:
            'Tiếp thu nhanh quy trình kỹ thuật, tuân thủ an toàn lao động, đúng giờ và quen thuộc với môi trường phòng lab cũng như nhà xưởng.',
          tags: ['Quy trình chuẩn', 'An toàn lao động', 'Đúng giờ'],
        },
        {
          code: 'NGOẠI NGỮ',
          title: 'Tiếng Anh',
          description:
            'Đọc hiểu tài liệu kỹ thuật, hướng dẫn cấu hình thiết bị và thông số phần cứng. Đang hướng tới TOEIC 600+ vào cuối năm 2026.',
          tags: ['Đọc tài liệu kỹ thuật', 'Thông số phần cứng', 'Mục tiêu TOEIC 600+'],
        },
      ],
    },
    timeline: {
      heading: 'Cột mốc',
      label: 'Hành trình & Chứng chỉ',
      filterAriaLabel: 'Lọc các cột mốc thời gian',
      filters: [
        { id: 'all', label: 'Tất cả' },
        { id: 'milestones', label: 'Cột mốc' },
        { id: 'certifications', label: 'Chứng chỉ' },
      ],
      items: [
        {
          id: 'tl-fpt',
          year: '2026',
          entry: 'Thực tập sinh Hỗ trợ dự án tại FPT Telecom, dự án AI Chip Camera (CDC)',
          category: 'milestones',
          categoryLabel: 'Cột mốc',
        },
        {
          id: 'tl-lab-farm',
          year: '2026',
          entry: 'Dự án triển khai lab hạ tầng mạng · làm việc thời vụ tại trang trại Mycobox',
          category: 'milestones',
          categoryLabel: 'Cột mốc',
        },
        {
          id: 'tl-iceoe',
          year: '2025',
          entry:
            'Bài báo FSO-MIMO tại ICEOE 2025 (Springer) · Trưởng ban Truyền thông · Giấy khen cấp Trường',
          category: 'milestones',
          categoryLabel: 'Cột mốc',
        },
        {
          id: 'tl-research',
          year: '2024',
          entry: 'Bắt đầu đề tài nghiên cứu khoa học cấp Trường SV2024-116',
          category: 'milestones',
          categoryLabel: 'Cột mốc',
        },
        {
          id: 'tl-sgu',
          year: '2023',
          entry: 'Nhập học Trường Đại học Sài Gòn, ngành Kỹ thuật Điện tử – Viễn thông',
          category: 'milestones',
          categoryLabel: 'Cột mốc',
        },
        {
          id: 'tl-mos-ppt',
          year: '2022',
          entry: 'Chứng chỉ MOS PowerPoint Office 2016',
          category: 'certifications',
          categoryLabel: 'Chứng chỉ',
        },
        {
          id: 'tl-mos-word',
          year: '2021',
          entry: 'Chứng chỉ MOS Word Office 2016',
          category: 'certifications',
          categoryLabel: 'Chứng chỉ',
        },
      ],
    },
    contact: {
      heading: 'Liên hệ',
      label: 'Kết nối',
      note: 'Đang tìm kiếm cơ hội thực tập và vị trí trong lĩnh vực viễn thông, mạng máy tính hoặc điều phối dự án công nghệ. Cách nhanh nhất để liên hệ là qua email.',
      emailLabel: 'Email',
      phoneLabel: 'Điện thoại',
      facebookLabel: 'Facebook',
      locationLabel: 'Khu vực',
      locationValue: 'Tăng Nhơn Phú, TP. Hồ Chí Minh',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      send: 'Gửi mail',
      call: 'Gọi',
      open: 'Mở',
    },
    footer: {
      updated: 'Cập nhật ngày 11/12/2026',
      printResume: 'In CV',
      backToTop: 'Lên đầu trang',
    },
  },
};
