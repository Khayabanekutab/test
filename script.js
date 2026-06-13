const serviceData = {
  'it-infra': {
    title: "IT Infrastructure Engineering",
    sub: "Virtualization & Server Hardening",
    body: "Our infrastructure solutions include comprehensive virtualization architectures using VMware ESXi and Proxmox. We design SAN/NAS shared storage configurations with RAID levels for data redundancy, implement kernel hardening on Ubuntu/CentOS servers, and deploy centralized monitoring systems. Our team ensures high availability clusters, automated failover mechanisms, and disaster recovery protocols for mission-critical environments."
  },
  'networks': {
    title: "Network & Wi-Fi Architecture",
    sub: "Layer-3 Routing & Security",
    body: "We design and deploy advanced Layer-3 routing infrastructures using enterprise-grade hardware from Ubiquiti, MikroTik, and Cisco. Our solutions include multi-tier firewall configurations, site-to-site VPN tunnels, VLAN segmentation, and corporate wireless distribution profiles with RADIUS authentication. We ensure optimal throughput, low latency, and seamless roaming across large facilities."
  },
  'cybersecurity': {
    title: "Cybersecurity Operations",
    sub: "SIEM & Active Defense",
    body: "Our cybersecurity practice implements centralized SIEM engineering using Wazuh and Zabbix for real-time threat detection. We conduct automated network event audits, vulnerability assessments, and active defensive scanning. Services include endpoint protection, log aggregation, compliance reporting (ISO 27001), incident response playbooks, and continuous security posture improvement."
  },
  'healthcare-it': {
    title: "Healthcare IT Solutions",
    sub: "PACS & Medical Imaging",
    body: "We specialize in healthcare IT infrastructure including DICOM imaging data routers and scalable open PACS servers (dcm4chee). Our solutions enable secure medical image storage, retrieval, and distribution across enterprise networks. We ensure HIPAA-aligned data protection, DICOM modality connectivity, and long-term archiving strategies for radiology departments and hospitals."
  },
  'solar': {
    title: "Solar Energy (EPC)",
    sub: "Turnkey Engineering & Installation",
    body: "We provide turnkey EPC solutions for solar energy systems including on-grid, off-grid, and hybrid configurations. Our services include multi-megawatt engineering designs, high-output inverter selection, structural net-metering integration, and comprehensive site assessments. We manage procurement, civil works, electrical balance-of-system, and grid interconnection following NEPRA standards."
  },
  'electrical': {
    title: "Electrical Engineering",
    sub: "Industrial Distribution & UPS",
    body: "Our electrical solutions include industrial distribution balance frameworks, automatic transfer switches (ATS), synchronized generator controllers, and isolated facility grounding grids. We design and install main panel boards, distribution boards, UPS matrices with battery banks, and power factor correction systems for industrial and commercial facilities."
  },
  'managed-it': {
    title: "Managed IT Services (SLA)",
    sub: "Proactive Operations & DR",
    body: "We deliver comprehensive managed IT services under SLAs including continuous OS patch pipelines, offsite immutable backup retention, and 24/7 infrastructure monitoring. Our tier-3 helpdesk provides rapid issue resolution while our disaster recovery framework ensures business continuity. Services include hardware lifecycle management, software updates, and compliance auditing."
  },
  'asset-mgmt': {
    title: "IT Asset Management",
    sub: "CMDB & Lifecycle Tracking",
    body: "We implement Snipe-IT and custom CMDB solutions for complete IT asset lifecycle tracking. Services include hardware inventory management, software license compliance, configuration management databases, warranty tracking, and automated audit reporting. Our solutions provide visibility into asset utilization, procurement planning, and disposal compliance."
  },
  'physical-security': {
    title: "Physical Security Systems",
    sub: "IP CCTV & Access Control",
    body: "We deploy enterprise IP camera arrays with centralized NVR storage systems featuring AI-powered analytics. Our physical security solutions include biometric access terminals, interlocking door controls, perimeter detection sensors, and centralized security management platforms. We ensure 24/7 recording retention, mobile monitoring access, and integration with existing security infrastructure."
  },
  'software-dev': {
    title: "Custom Software Development",
    sub: "Internal Utilities & Automation",
    body: "We develop internal custom applications, automated data pipeline scripts, and database views tailored to business workflows. Our services include web-based control panels, RESTful API integrations, reporting dashboards, and workflow automation tools. Using Python, SQL, and modern frameworks, we build scalable solutions that streamline operations and reduce manual effort."
  },
  'cloud-backup': {
    title: "Cloud Tenancy & Migration",
    sub: "M365 & Workspace Administration",
    body: "We provide cloud tenant administration including Microsoft 365 and Google Workspace migration, configuration, and governance. Services include MX/SPF/DKIM zone management, identity federation, data loss prevention policies, and backup solutions. Our team ensures seamless hybrid identity integration, secure collaboration setups, and compliance with data residency requirements."
  },
  'training': {
    title: "Technical Training & Workshops",
    sub: "Knowledge Transfer & Upskilling",
    body: "We deliver corporate technical training on Linux administration, network diagnostics, cybersecurity fundamentals, and ITIL processes. Our workshops include hands-on simulations, runbook development, and knowledge transfer sessions tailored to organizational needs. We also provide IT advisory services, documentation standards, and best practice guidelines for internal IT teams."
  },
  'default': {
    title: "System Vector Loaded",
    sub: "Subsystem Diagnostics Profile",
    body: "Parsing data pipeline details and tracking operational constraints for system deployment profiles."
  }
};

function toggleMenu() {
  document.getElementById('mobileMenu').classList.toggle('open');
}

function closeMenu() {
  document.getElementById('mobileMenu').classList.remove('open');
}

function openModal(serviceKey) {
  const data = serviceData[serviceKey] || serviceData['default'];
  document.getElementById('modalTitle').innerText = data.title;
  document.getElementById('modalSub').innerText = data.sub;
  document.getElementById('modalBody').innerText = data.body;
  
  document.getElementById('serviceModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal(event) {
  if (!event || event.target.id === 'serviceModal' || event.target.classList.contains('modal-close')) {
    document.getElementById('serviceModal').classList.remove('open');
    document.body.style.overflow = 'auto';
  }
}

function showToast(message, isError = false) {
  const toastNode = document.getElementById('toast');
  toastNode.innerText = message;
  toastNode.style.background = isError ? 'linear-gradient(135deg, #cc0000, #ff3333)' : 'linear-gradient(135deg, #0057FF, #00C8FF)';
  toastNode.classList.add('show');
  setTimeout(() => { toastNode.classList.remove('show'); }, 4000);
}

function submitForm() {
  const nameVal = document.getElementById('fname').value.trim();
  const phoneVal = document.getElementById('fphone').value.trim();
  const emailVal = document.getElementById('femail').value.trim();
  const serviceVal = document.getElementById('fservice').value;
  const msgVal = document.getElementById('fmessage').value.trim();

  if (!nameVal || !phoneVal || !emailVal) {
    showToast("Error: Missing core parameters (Name, Phone, Email).", true);
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(emailVal)) {
    showToast("Error: Secure route string invalid.", true);
    return;
  }

  showToast(`Handshake Confirmed. Blueprint initialized for ${nameVal}!`);
  
  document.getElementById('fname').value = "";
  document.getElementById('fphone').value = "";
  document.getElementById('femail').value = "";
  document.getElementById('fservice').value = "";
  document.getElementById('fmessage').value = "";
}

document.addEventListener('DOMContentLoaded', () => {
  const reveals = document.querySelectorAll('.reveal');
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section');

  const revealOnScroll = () => {
    reveals.forEach(el => {
      if (el.getBoundingClientRect().top < window.innerHeight - 50) {
        el.classList.add('active');
      }
    });
  };

  const trackActiveNav = () => {
    let scrollPos = window.scrollY + 120;
    sections.forEach(sec => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sec.id}`) link.classList.add('active');
        });
      }
    });
  };

  window.addEventListener('scroll', () => {
    revealOnScroll();
    trackActiveNav();
  });
  revealOnScroll();
});