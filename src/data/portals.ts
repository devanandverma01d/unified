

import type { Portal } from "../types";

export const portals: Portal[] = [
  {
    id: 'smgd',
    name: 'Strategic Maritime Grid Deployment',
    abbreviation: 'SMGD',
    description: 'Centralized grid management and optimization for maritime energy distribution and resource allocation.',
    icon: '⚓',
    iconColor: 'text-blue-400',
    gradientColor: 'from-blue-500 to-cyan-500',
    status: {
      label: 'ACTIVE NODES',
      value: '1,248'
    },
    headerMenus: ['GRID MANAGEMENT', 'ENERGY DISTRIBUTION'],
    detailPage: {
      title: 'Strategic Maritime Grid Deployment',
      subtitle: 'STRATEGIC MARITIME GRID DEPLOYMENT',
      quote: '"Sham No Varunah" - May the Lord of Water be auspicious unto us.',
      heroImage: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=1200&q=80',
      about: 'Centralized grid management and optimization system for maritime energy distribution and resource allocation. This advanced platform enables real-time monitoring and control of distributed energy resources across naval installations.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL1111', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'INDIGENOUS DESIGN WHIT...', size: '3.2 MB' },
        { id: '2', title: 'FLEET SAFETY MANUAL 2024', size: '2.4 MB' },
        { id: '3', title: 'SIGNALS PROTOCOL REV. 4', size: '1.1 MB' },
        { id: '4', title: 'SAR OPERATIONAL GUIDEL...', size: '1.2 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '24,812', change: '+12.4%', isPositive: true }
      ]
    }
  },
  {
    id: 'tnd',
    name: 'Tactical Network Defense',
    abbreviation: 'TND',
    description: 'Advanced transmission monitoring and infrastructure protection for secure naval communication networks.',
    icon: '📡',
    iconColor: 'text-green-400',
    gradientColor: 'from-green-500 to-emerald-500',
    status: {
      label: 'VOLTAGE STABILITY',
      value: 'Stable'
    },
    isOnline: true,
    headerMenus: ['NETWORK MONITORING', 'SECURITY PROTOCOLS'],
    detailPage: {
      title: 'Tactical Network Defense',
      subtitle: 'TND - TACTICAL NETWORK DEFENSE',
      quote: '"Sham No Varunah" - May the Lord of Water be auspicious unto us.',
      heroImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80',
      about: 'Advanced transmission monitoring and infrastructure protection for secure naval communication networks. As a critical component of the Nexus Multi-Portal ecosystem, this terminal provides real-time synthesis of tactical data for enhanced operational awareness.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL2222', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'INDIGENOUS DESIGN WHIT...', size: '3.2 MB' },
        { id: '2', title: 'FLEET SAFETY MANUAL 2024', size: '2.4 MB' },
        { id: '3', title: 'SIGNALS PROTOCOL REV. 4', size: '1.1 MB' },
        { id: '4', title: 'SAR OPERATIONAL GUIDEL...', size: '1.2 MB' },
        { id: '5', title: 'TACTICAL DEPLOYMENT CH...', size: '1.8 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '24,812', change: '+12.4%', isPositive: true }
      ]
    }
  },
  {
    id: 'spd',
    name: 'Security Perimeter Defense',
    abbreviation: 'SPD',
    description: 'Comprehensive port security monitoring and defensive perimeter intelligence systems.',
    icon: '🏛️',
    iconColor: 'text-red-400',
    gradientColor: 'from-red-500 to-pink-500',
    status: {
      label: 'THREATS BLOCKED',
      value: '412'
    },
    headerMenus: ['THREAT ASSESSMENT', 'PERIMETER CONTROL'],
    detailPage: {
      title: 'Security Perimeter Defense',
      subtitle: 'SPD - SECURITY PERIMETER DEFENSE',
      quote: '"Vigilance is the price of security" - Eternal watchfulness protects our shores.',
      heroImage: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1200&q=80',
      about: 'Comprehensive port security monitoring and defensive perimeter intelligence systems. Integrated threat detection and response platform for maritime installations.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'THREAT ASSESSMENT 2024', size: '4.1 MB' },
        { id: '2', title: 'PERIMETER PROTOCOLS', size: '2.8 MB' },
        { id: '3', title: 'SECURITY MANUAL REV. 3', size: '1.9 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '18,543', change: '+8.2%', isPositive: true }
      ]
    }
  },
  {
    id: 'naqd',
    name: 'Naval Air Quality & Data',
    abbreviation: 'NAQD',
    description: 'Environmental monitoring and deep-sea data indexing across critical regional sensors.',
    icon: '🌊',
    iconColor: 'text-cyan-400',
    gradientColor: 'from-cyan-500 to-blue-500',
    status: {
      label: 'AQI MEDIAN',
      value: '42'
    },
    headerMenus: ['ENVIRONMENTAL DATA', 'SENSOR NETWORK'],
    detailPage: {
      title: 'Naval Air Quality & Data',
      subtitle: 'NAQD - NAVAL AIR QUALITY & DATA',
      quote: '"The sea, once it casts its spell, holds one in its net of wonder forever."',
      heroImage: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=1200&q=80',
      about: 'Environmental monitoring and deep-sea data indexing across critical regional sensors. Advanced analytics for maritime environmental conditions.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'ENVIRONMENTAL DATA Q1', size: '5.2 MB' },
        { id: '2', title: 'AIR QUALITY REPORT', size: '3.1 MB' },
        { id: '3', title: 'SENSOR CALIBRATION', size: '1.5 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '15,234', change: '+5.7%', isPositive: true }
      ]
    }
  },
  {
    id: 'mfs',
    name: 'Maritime Fleet Surveillance',
    abbreviation: 'MFS',
    description: 'Maritime Fleet Surveillance system for real-time vessel tracking and coordination.',
    icon: '🚢',
    iconColor: 'text-purple-400',
    gradientColor: 'from-purple-500 to-indigo-500',
    status: {
      label: 'VESSELS TRACKED',
      value: '1,847'
    },
    headerMenus: ['FLEET TRACKING', 'VESSEL COORDINATION'],
    detailPage: {
      title: 'Maritime Fleet Surveillance',
      subtitle: 'MFS - MARITIME FLEET SURVEILLANCE',
      quote: '"Command of the sea means security" - Real-time fleet intelligence.',
      heroImage: 'https://images.unsplash.com/photo-1548881650-7a1d604f03c5?w=1200&q=80',
      about: 'Maritime Fleet Surveillance system for real-time vessel tracking and coordination. Comprehensive monitoring of naval assets and commercial traffic.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'FLEET POSITIONING UPDATE', size: '2.9 MB' },
        { id: '2', title: 'VESSEL REGISTRY 2024', size: '4.3 MB' },
        { id: '3', title: 'TRACKING PROTOCOLS', size: '1.7 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '31,092', change: '+15.3%', isPositive: true }
      ]
    }
  },
  {
    id: 'ocr',
    name: 'Ocean Current Research',
    abbreviation: 'OCR',
    description: 'Ocean Current Research platform for predictive modeling and analysis.',
    icon: '🌀',
    iconColor: 'text-teal-400',
    gradientColor: 'from-teal-500 to-cyan-500',
    status: {
      label: 'DATA STREAMS',
      value: '234'
    },
    headerMenus: ['RESEARCH DATA', 'PREDICTIVE MODELS'],
    detailPage: {
      title: 'Ocean Current Research',
      subtitle: 'OCR - OCEAN CURRENT RESEARCH',
      quote: '"To reach a port, we must sail" - Predictive ocean intelligence.',
      heroImage: 'https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=1200&q=80',
      about: 'Ocean Current Research platform for predictive modeling and analysis. Advanced oceanographic data processing for naval operations.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'CURRENT ANALYSIS Q4', size: '6.1 MB' },
        { id: '2', title: 'PREDICTIVE MODELS', size: '3.8 MB' },
        { id: '3', title: 'RESEARCH FINDINGS', size: '2.2 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '12,456', change: '+7.1%', isPositive: true }
      ]
    }
  },
  {
    id: 'sos',
    name: 'Submarine Operations System',
    abbreviation: 'SOS',
    description: 'Submarine Operations System for underwater mission coordination.',
    icon: '🔱',
    iconColor: 'text-indigo-400',
    gradientColor: 'from-indigo-500 to-purple-500',
    status: {
      label: 'ACTIVE SUBS',
      value: '18'
    },
    headerMenus: ['MISSION CONTROL', 'SUBSURFACE OPS'],
    detailPage: {
      title: 'Submarine Operations System',
      subtitle: 'SOS - SUBMARINE OPERATIONS SYSTEM',
      quote: '"Silent service, deadly force" - Underwater dominance assured.',
      heroImage: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=1200&q=80',
      about: 'Submarine Operations System for underwater mission coordination. Command and control platform for subsurface naval operations.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'SUBSURFACE PROTOCOLS', size: '3.4 MB' },
        { id: '2', title: 'MISSION BRIEFINGS', size: '2.1 MB' },
        { id: '3', title: 'OPERATIONAL STANDARDS', size: '1.6 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '8,921', change: '+4.2%', isPositive: true }
      ]
    }
  },
  {
    id: 'cwm',
    name: 'Coastal Warning Monitor',
    abbreviation: 'CWM',
    description: 'Coastal Warning Monitor for tsunami and storm surge prediction.',
    icon: '⚠️',
    iconColor: 'text-orange-400',
    gradientColor: 'from-orange-500 to-red-500',
    status: {
      label: 'ALERTS ACTIVE',
      value: '3'
    },
    headerMenus: ['ALERT SYSTEMS', 'STORM TRACKING'],
    detailPage: {
      title: 'Coastal Warning Monitor',
      subtitle: 'CWM - COASTAL WARNING MONITOR',
      quote: '"Forewarned is forearmed" - Early warning saves lives.',
      heroImage: 'https://images.unsplash.com/photo-1527482797697-8795b05a13fe?w=1200&q=80',
      about: 'Coastal Warning Monitor for tsunami and storm surge prediction. Real-time threat assessment for coastal installations and populations.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'TSUNAMI ALERT SYSTEM', size: '2.7 MB' },
        { id: '2', title: 'STORM SURGE DATA', size: '3.3 MB' },
        { id: '3', title: 'WARNING PROTOCOLS', size: '1.4 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '19,384', change: '+9.6%', isPositive: true }
      ]
    }
  },
  {
    id: 'mls',
    name: 'Maritime Logistics System',
    abbreviation: 'MLS',
    description: 'Maritime Logistics System for supply chain and resource management.',
    icon: '📦',
    iconColor: 'text-yellow-400',
    gradientColor: 'from-yellow-500 to-orange-500',
    status: {
      label: 'SHIPMENTS',
      value: '5,621'
    },
    headerMenus: ['SUPPLY CHAIN', 'RESOURCE MGMT'],
    detailPage: {
      title: 'Maritime Logistics System',
      subtitle: 'MLS - MARITIME LOGISTICS SYSTEM',
      quote: '"Amateurs talk strategy, professionals talk logistics."',
      heroImage: 'https://images.unsplash.com/photo-1494412685616-a5d310fbb07d?w=1200&q=80',
      about: 'Maritime Logistics System for supply chain and resource management. Integrated platform for naval supply operations and resource allocation.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'SUPPLY CHAIN REPORT', size: '4.5 MB' },
        { id: '2', title: 'LOGISTICS MANUAL 2024', size: '3.2 MB' },
        { id: '3', title: 'RESOURCE ALLOCATION', size: '2.8 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '27,651', change: '+11.8%', isPositive: true }
      ]
    }
  },
  {
    id: 'ncd',
    name: 'Naval Communication Database',
    abbreviation: 'NCD',
    description: 'Naval Communication Database for encrypted message routing.',
    icon: '📨',
    iconColor: 'text-pink-400',
    gradientColor: 'from-pink-500 to-rose-500',
    status: {
      label: 'MESSAGES/DAY',
      value: '94K'
    },
    headerMenus: ['MESSAGE CENTER', 'ENCRYPTION KEYS'],
    detailPage: {
      title: 'Naval Communication Database',
      subtitle: 'NCD - NAVAL COMMUNICATION DATABASE',
      quote: '"Communication is the lifeline of command."',
      heroImage: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80',
      about: 'Naval Communication Database for encrypted message routing. Secure communications platform for naval operations worldwide.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'ENCRYPTION UPDATES', size: '1.8 MB' },
        { id: '2', title: 'COMM PROTOCOLS REV. 7', size: '2.3 MB' },
        { id: '3', title: 'MESSAGE ROUTING GUIDE', size: '1.5 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '35,128', change: '+18.2%', isPositive: true }
      ]
    }
  },
  {
    id: 'wrs',
    name: 'Weather Reconnaissance System',
    abbreviation: 'WRS',
    description: 'Weather Reconnaissance System for maritime meteorological analysis.',
    icon: '🌤️',
    iconColor: 'text-sky-400',
    gradientColor: 'from-sky-500 to-blue-500',
    status: {
      label: 'SATELLITES',
      value: '12'
    },
    headerMenus: ['WEATHER ANALYSIS', 'SATELLITE DATA'],
    detailPage: {
      title: 'Weather Reconnaissance System',
      subtitle: 'WRS - WEATHER RECONNAISSANCE SYSTEM',
      quote: '"Weather is a force multiplier in naval operations."',
      heroImage: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=1200&q=80',
      about: 'Weather Reconnaissance System for maritime meteorological analysis. Advanced weather prediction and monitoring for naval operations.',
      sidebarMenu: [
        { id: 'overview', label: 'OVERVIEW', icon: '📊' },
        { id: 'command', label: 'COMMAND DOSSIER', icon: '📋' },
        { id: 'establishments', label: 'ESTABLISHMENTS', icon: '🏢' },
        { id: 'policy', label: 'POLICY', icon: '⚖️' },
        { id: 'guidelines', label: 'GUIDELINES', icon: '📖' },
        { id: 'gallery', label: 'GALLERY/EVENTS', icon: '🖼️' },
        { id: 'maritime', label: 'MARITIME OPS', icon: '⚓', hasSubmenu: true },
        { id: 'fleet', label: 'FLEET READINESS', icon: '🚢', hasSubmenu: true },
        { id: 'signals', label: 'SIGNALS ARCHIVE', icon: '📡' },
        { id: 'security', label: 'SECURITY PROTOCOL', icon: '🔒' }
      ],
      updates: [
        { id: '1', title: 'WEATHER PATTERNS 2024', size: '5.4 MB' },
        { id: '2', title: 'SATELLITE DATA FEED', size: '7.2 MB' },
        { id: '3', title: 'FORECAST MODELS', size: '4.1 MB' }
      ],
      stats: [
        { icon: '👥', label: 'TOTAL VISITORS', value: '16,743', change: '+6.9%', isPositive: true }
      ]
    }
  },
]