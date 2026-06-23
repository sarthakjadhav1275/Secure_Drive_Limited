const fs = require('fs');
const path = require('path');

const srcDir = __dirname;
const outputDir = __dirname;

const pages = [
  { dir: 'secure_drive_home', file: 'index.html', key: 'home' },
  { dir: 'about_us_secure_drive', file: 'about.html', key: 'about' },
  { dir: 'ai_technology_secure_drive', file: 'ai.html', key: 'ai' },
  { dir: 'contact_us', file: 'contact.html', key: 'contact' },
  { dir: 'truck_solutions_hardware_updated', file: 'truck.html', key: 'truck' },
  { dir: 'taxi_solutions_redesigned', file: 'taxi.html', key: 'taxi' },
  { dir: 'bus_solutions', file: 'bus.html', key: 'bus' },
  { dir: 'mdvr_ai_truck_solution_detail', file: 'truck-detail.html', key: 'truck-detail' },
  { dir: 'taxi_monitoring_system_solution_secure_drive', file: 'taxi-detail.html', key: 'taxi-detail' },
  { dir: 'bus_surveillance_solution_details_secure_drive', file: 'bus-detail.html', key: 'bus-detail' },
  { dir: 'bus_vehicle_monitoring_system_solution_secure_drive', file: 'bus-monitoring.html', key: 'bus-monitoring' },
  { dir: 'truck_online_surveillance_solution', file: 'surveillance.html', key: 'surveillance' },
  { dir: 'ai_mdvr_for_taxi_solution_secure_drive', file: 'taxi-ai.html', key: 'taxi-ai' }
];

const pathTranslations = {
  '../about_us_secure_drive/code.html': 'about.html',
  'about_us_secure_drive/code.html': 'about.html',
  '../ai_technology_secure_drive/code.html': 'ai.html',
  'ai_technology_secure_drive/code.html': 'ai.html',
  '../contact_us/code.html': 'contact.html',
  'contact_us/code.html': 'contact.html',
  '../truck_solutions_hardware_updated/code.html': 'truck.html',
  'truck_solutions_hardware_updated/code.html': 'truck.html',
  '../taxi_solutions_redesigned/code.html': 'taxi.html',
  'taxi_solutions_redesigned/code.html': 'taxi.html',
  '../bus_solutions/code.html': 'bus.html',
  'bus_solutions/code.html': 'bus.html',
  '../mdvr_ai_truck_solution_detail/code.html': 'truck-detail.html',
  'mdvr_ai_truck_solution_detail/code.html': 'truck-detail.html',
  '../taxi_monitoring_system_solution_secure_drive/code.html': 'taxi-detail.html',
  'taxi_monitoring_system_solution_secure_drive/code.html': 'taxi-detail.html',
  '../bus_surveillance_solution_details_secure_drive/code.html': 'bus-detail.html',
  'bus_surveillance_solution_details_secure_drive/code.html': 'bus-detail.html',
  '../bus_vehicle_monitoring_system_solution_secure_drive/code.html': 'bus-monitoring.html',
  'bus_vehicle_monitoring_system_solution_secure_drive/code.html': 'bus-monitoring.html',
  '../truck_online_surveillance_solution/code.html': 'surveillance.html',
  'truck_online_surveillance_solution/code.html': 'surveillance.html',
  '../ai_mdvr_for_taxi_solution_secure_drive/code.html': 'taxi-ai.html',
  'ai_mdvr_for_taxi_solution_secure_drive/code.html': 'taxi-ai.html',
  '../secure_drive_home/code.html': 'index.html',
  'secure_drive_home/code.html': 'index.html',
  'code.html': 'index.html',
  'bus-surveillance-detail.html': 'bus-detail.html'
};

// Generates the uniform navigation header HTML with active state highlighting
function getHeader(activeKey) {
  const activeClass = 'text-secondary border-b-2 border-secondary pb-1 font-semibold';
  const normalClass = 'text-on-surface-variant hover:text-secondary transition-colors';
  
  const isHome = activeKey === 'home' ? activeClass : normalClass;
  const isAbout = activeKey === 'about' ? activeClass : normalClass;
  const isAi = activeKey === 'ai' ? activeClass : normalClass;
  const isContact = activeKey === 'contact' ? activeClass : normalClass;
  
  // Highlight the Solutions dropdown trigger if on a solutions page
  const isSolutionPage = ['truck', 'taxi', 'bus', 'truck-detail', 'taxi-detail', 'bus-detail', 'bus-monitoring', 'surveillance', 'taxi-ai'].includes(activeKey);
  const isSolutions = isSolutionPage ? 'text-secondary font-semibold' : normalClass;

  return `<!-- TopNavBar -->
<nav class="sticky top-0 w-full z-50 border-b border-outline-variant bg-surface/90 backdrop-blur-md shadow-sm transition-all duration-200 py-0">
  <div class="flex justify-between items-center h-20 px-margin-desktop max-w-container-max mx-auto">
    <a href="index.html" class="flex items-center gap-4 hover:opacity-90 transition-opacity">
      <img alt="Secure Drive Private Limited Logo" class="h-12 object-contain" src="logo_transparent.png">
      <span class="text-headline-md font-headline-md font-bold text-road-navy hidden lg:block">Secure Drive</span>
    </a>
    
    <div class="hidden md:flex gap-8 items-center h-full">
      <a class="nav-link-home ${isHome} font-body-md text-body-md" href="index.html">Home</a>
      
      <!-- Solutions Hover Dropdown -->
      <div class="relative group h-full flex items-center">
        <button class="nav-link-solutions flex items-center gap-1 ${isSolutions} font-body-md text-body-md focus:outline-none">
          Solutions <span class="material-symbols-outlined text-[16px] group-hover:rotate-180 transition-transform">keyboard_arrow_down</span>
        </button>
        <div class="absolute left-1/2 -translate-x-1/2 top-[76px] w-48 rounded-xl bg-white border border-outline-variant shadow-2xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50 py-1 divide-y divide-outline-variant/30">
          <a href="truck.html" class="block px-4 py-2.5 text-center text-body-md text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors font-medium">Truck</a>
          <a href="taxi.html" class="block px-4 py-2.5 text-center text-body-md text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors font-medium">Taxi</a>
          <a href="bus.html" class="block px-4 py-2.5 text-center text-body-md text-on-surface hover:bg-surface-container-low hover:text-secondary transition-colors font-medium">Bus</a>
        </div>
      </div>
      
      <a class="nav-link-ai ${isAi} font-body-md text-body-md" href="ai.html">AI Technology</a>
      <a class="nav-link-about ${isAbout} font-body-md text-body-md" href="about.html">About Us</a>
      <a class="nav-link-contact ${isContact} font-body-md text-body-md" href="contact.html">Contact Us</a>
    </div>
    
    <div class="flex items-center gap-6">
      <a href="contact.html" class="hidden sm:inline-block bg-secondary text-white px-5 py-2.5 rounded-lg font-body-md font-semibold hover:bg-secondary/90 transition-colors shadow-sm hover:shadow">
        Get a Quote
      </a>
      <button class="md:hidden flex items-center" id="mobile-menu-toggle" aria-label="Toggle Menu">
        <span class="material-symbols-outlined text-[28px]">menu</span>
      </button>
    </div>
  </div>
  
  <!-- Mobile Menu -->
  <div class="md:hidden border-t border-outline-variant bg-white px-margin-mobile py-4 shadow-lg hidden" id="mobile-menu">
    <div class="flex flex-col gap-2 max-w-container-max mx-auto">
      <a class="mobile-nav-link-home rounded-lg px-4 py-3 text-on-surface-variant hover:bg-surface-container-low" href="index.html">Home</a>
      
      <div class="border-t border-outline-variant/30 my-1"></div>
      <div class="px-4 py-2 text-label-sm text-outline uppercase tracking-wider">Solutions</div>
      <a class="mobile-nav-link-truck rounded-lg px-4 py-2.5 text-on-surface-variant hover:bg-surface-container-low block" href="truck.html">Truck</a>
      <a class="mobile-nav-link-taxi rounded-lg px-4 py-2.5 text-on-surface-variant hover:bg-surface-container-low block" href="taxi.html">Taxi</a>
      <a class="mobile-nav-link-bus rounded-lg px-4 py-2.5 text-on-surface-variant hover:bg-surface-container-low block" href="bus.html">Bus</a>
      <div class="border-t border-outline-variant/30 my-1"></div>
      
      <a class="mobile-nav-link-ai rounded-lg px-4 py-3 text-on-surface-variant hover:bg-surface-container-low" href="ai.html">AI Technology</a>
      <a class="mobile-nav-link-about rounded-lg px-4 py-3 text-on-surface-variant hover:bg-surface-container-low" href="about.html">About Us</a>
      <a class="mobile-nav-link-contact rounded-lg px-4 py-3 text-on-surface-variant hover:bg-surface-container-low" href="contact.html">Contact Us</a>
      
      <a class="mt-3 block text-center bg-secondary text-white px-4 py-3 rounded-lg font-body-md font-semibold hover:bg-secondary/90 transition-colors" href="contact.html">
        Get a Quote
      </a>
    </div>
  </div>
</nav>`;
}

// Generates the uniform footer HTML
const footerHTML = `<!-- Footer -->
<footer class="bg-road-navy text-white pt-20 pb-10 border-t border-outline-variant/10">
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-8 md:gap-12 px-margin-desktop max-w-container-max mx-auto mb-16">
    <!-- Company Column -->
    <div class="col-span-1 sm:col-span-2 md:col-span-4">
      <div class="flex items-center gap-3 mb-6">
        <img alt="Secure Drive Footer Logo" class="h-10 mb-2 brightness-0 invert" src="logo_transparent.png">
        <span class="text-headline-md font-headline-md font-bold text-white">SECURE DRIVE</span>
      </div>
      <p class="text-slate-400 text-body-md mb-6 leading-relaxed font-light">
        Pioneering the future of vehicle safety through state-of-the-art telematics and AI-driven monitoring solutions.
      </p>
      <div class="flex gap-4">
        <a class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-road-navy hover:border-white transition-all duration-300" href="#" aria-label="Website">
          <span class="material-symbols-outlined">public</span>
        </a>
        <a class="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-road-navy hover:border-white transition-all duration-300" href="#" aria-label="Social">
          <span class="material-symbols-outlined">groups</span>
        </a>
      </div>
    </div>
    
    <!-- Solutions Column -->
    <div class="col-span-1 md:col-span-2 md:col-start-6">
      <h4 class="text-xs font-bold uppercase tracking-widest text-slate-200 border-l-2 border-secondary pl-4 mb-6">Solutions</h4>
      <ul class="space-y-3.5 text-slate-400 text-body-md">
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="truck.html">Truck &amp; Logistics</a></li>
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="taxi.html">Taxi Fleet Solutions</a></li>
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="bus.html">Public Transport Bus</a></li>
      </ul>
    </div>
    
    <!-- Quick Links Column -->
    <div class="col-span-1 md:col-span-2">
      <h4 class="text-xs font-bold uppercase tracking-widest text-slate-200 border-l-2 border-secondary pl-4 mb-6">Quick Links</h4>
      <ul class="space-y-3.5 text-slate-400 text-body-md">
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="index.html">Home</a></li>
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="about.html">About Us</a></li>
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="ai.html">AI Technology</a></li>
        <li><a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="contact.html">Contact Us</a></li>
      </ul>
    </div>

    <!-- Contact Info Column -->
    <div class="col-span-1 sm:col-span-2 md:col-span-3">
      <h4 class="text-xs font-bold uppercase tracking-widest text-slate-200 border-l-2 border-secondary pl-4 mb-6">Contact Info</h4>
      <ul class="space-y-4 text-slate-400 text-body-md">
        <li class="flex items-start gap-3">
          <span class="material-symbols-outlined text-secondary mt-0.5 text-xl shrink-0">location_on</span>
          <span class="leading-relaxed">JRV3+RG8, Industrial Area, Rau,<br>Indore, Madhya Pradesh 453331</span>
        </li>
        <li class="flex items-center gap-3">
          <span class="material-symbols-outlined text-secondary text-xl shrink-0">call</span>
          <a class="hover:text-white transition-colors duration-200" href="tel:+917304446900">+91 73044 46900</a>
        </li>
        <li class="flex items-center gap-3">
          <span class="material-symbols-outlined text-secondary text-xl shrink-0">mail</span>
          <a class="hover:text-white transition-colors duration-200 underline-offset-4 hover:underline" href="mailto:info@mediavisioninfo.com">info@mediavisioninfo.com</a>
        </li>
      </ul>
    </div>
  </div>
  
  <div class="border-t border-white/10 pt-10 px-margin-desktop max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
    <p class="text-label-sm font-label-sm text-slate-500">
      &copy; 2026 Secure Drive Private Limited. All rights reserved.
    </p>
    <div class="flex gap-6 text-label-sm font-label-sm text-slate-500">
      <a class="hover:text-white transition-colors duration-200" href="#">Privacy Policy</a>
      <a class="hover:text-white transition-colors duration-200" href="#">Terms of Service</a>
      <a class="hover:text-white transition-colors duration-200" href="#">Cookie Policy</a>
    </div>
  </div>
</footer>`;

// Translate relative URLs to flat filenames
function translateLinks(htmlContent) {
  let output = htmlContent;
  Object.keys(pathTranslations).forEach(origPath => {
    const flatPath = pathTranslations[origPath];
    // Match href="path" or src="path"
    const hrefRegex = new RegExp(`href="\\.\\.\\/${origPath}"`, 'g');
    const hrefRelativeRegex = new RegExp(`href="${origPath}"`, 'g');
    
    output = output.replace(hrefRegex, `href="${flatPath}"`);
    output = output.replace(hrefRelativeRegex, `href="${flatPath}"`);
  });
  return output;
}

console.log("Starting website compilation...\n");

pages.forEach(page => {
  const sourcePath = path.join(srcDir, page.dir, 'code.html');
  const targetPath = path.join(outputDir, page.file);
  
  if (!fs.existsSync(sourcePath)) {
    console.error(`Error: Source file not found at ${sourcePath}`);
    return;
  }
  
  const content = fs.readFileSync(sourcePath, 'utf8');
  
  // 1. Extract Title
  const titleMatch = content.match(/<title>([^<]+)<\/title>/i);
  const title = titleMatch ? titleMatch[1] : 'Secure Drive';
  
  // 2. Extract style definitions from <head>
  let styles = '';
  const styleRegex = /<style[^>]*>([\s\S]*?)<\/style>/gi;
  let styleMatch;
  while ((styleMatch = styleRegex.exec(content)) !== null) {
    styles += styleMatch[1] + '\n';
  }
  
  // 3. Extract Main content block
  let mainContent = '';
  const mainRegex = /<main[^>]*>([\s\S]*?)<\/main>/i;
  const match = content.match(mainRegex);
  
  if (match) {
    mainContent = match[1];
  } else {
    // If no <main> tag (taxi-ai page), extract everything between </nav> and <footer
    const navEndIdx = content.indexOf('</nav>');
    const footerStartIdx = content.indexOf('<footer');
    
    if (navEndIdx !== -1 && footerStartIdx !== -1) {
      mainContent = content.substring(navEndIdx + 6, footerStartIdx);
    } else {
      // Fallback: search for headers/sections and just skip navigation
      console.warn(`Warning: No structural main boundaries found in ${page.dir}/code.html. Reading raw body.`);
      const bodyRegex = /<body[^>]*>([\s\S]*?)<\/body>/i;
      const bodyMatch = content.match(bodyRegex);
      mainContent = bodyMatch ? bodyMatch[1] : content;
    }
  }
  
  // Clean up any stray navigation or footer blocks if they leaked into main content
  mainContent = mainContent.replace(/<nav[^>]*>[\s\S]*?<\/nav>/gi, '');
  
  // Translate links in the main content block
  const translatedMain = translateLinks(mainContent);
  
  // 4. Construct unified HTML document
  const finalHtml = `<!DOCTYPE html>
<html class="scroll-smooth" lang="en">
<head>
  <meta charset="utf-8">
  <meta content="width=device-width, initial-scale=1.0" name="viewport">
  <title>${title}</title>
  
  <!-- Tailwind CSS & Plugins -->
  <script src="https://cdn.tailwindcss.com?plugins=forms,container-queries"></script>
  
  <!-- Google Fonts & Icons -->
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&amp;display=swap" rel="stylesheet">
  <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&amp;display=swap" rel="stylesheet">
  
  <!-- Leaflet Map CSS & JS -->
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css" integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin=""/>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js" integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  
  <!-- Tailwind Custom Configuration -->
  <script>
    tailwind.config = {
      darkMode: "class",
      theme: {
        extend: {
          "colors": {
            "secondary": "#0054cd",
            "on-primary-container": "#7189b8",
            "primary-fixed-dim": "#aec7fa",
            "on-tertiary": "#ffffff",
            "on-primary-fixed": "#001b3f",
            "on-background": "#191c1d",
            "on-tertiary-fixed": "#001f2a",
            "on-tertiary-fixed-variant": "#004d65",
            "inverse-primary": "#aec7fa",
            "surface-container": "#edeeef",
            "on-error-container": "#93000a",
            "tertiary-fixed": "#bee9ff",
            "surface-tint": "#465e8b",
            "tertiary-fixed-dim": "#8ad0f1",
            "primary-fixed": "#d7e2ff",
            "on-surface-variant": "#44474f",
            "on-secondary-fixed-variant": "#0040a1",
            "primary-container": "#00204a",
            "surface-container-low": "#f3f4f5",
            "outline-variant": "#c4c6d0",
            "status-alert": "#EF4444",
            "road-navy": "#001B3D",
            "on-secondary-fixed": "#001847",
            "surface": "#f8f9fa",
            "secondary-fixed-dim": "#b2c5ff",
            "status-warning": "#F59E0B",
            "inverse-surface": "#2e3132",
            "tertiary-container": "#002532",
            "outline": "#747780",
            "primary": "#000a1f",
            "on-tertiary-container": "#4991b0",
            "on-primary": "#ffffff",
            "surface-bright": "#f8f9fa",
            "tertiary": "#000d13",
            "on-secondary-container": "#fefcff",
            "secondary-container": "#316ee9",
            "error-container": "#ffdad6",
            "surface-container-highest": "#e1e3e4",
            "surface-variant": "#e1e3e4",
            "on-surface": "#191c1d",
            "surface-container-lowest": "#ffffff",
            "inverse-on-surface": "#f0f1f2",
            "on-primary-fixed-variant": "#2e4772",
            "error": "#ba1a1a",
            "on-secondary": "#ffffff",
            "on-error": "#ffffff",
            "surface-dim": "#d9dadb",
            "surface-container-high": "#e7e8e9",
            "background": "#f8f9fa",
            "secondary-fixed": "#dae2ff",
            "status-safe": "#10B981"
          },
          "borderRadius": {
            "DEFAULT": "0.125rem",
            "lg": "0.25rem",
            "xl": "0.5rem",
            "full": "0.75rem"
          },
          "spacing": {
            "margin-mobile": "16px",
            "unit": "8px",
            "container-max": "1280px",
            "margin-desktop": "48px",
            "gutter": "24px"
          },
          "fontFamily": {
            "body-md": ["Inter"],
            "headline-lg": ["Inter"],
            "label-sm": ["Inter"],
            "headline-md": ["Inter"],
            "display-lg": ["Inter"],
            "headline-lg-mobile": ["Inter"],
            "body-lg": ["Inter"]
          },
          "fontSize": {
            "body-md": ["16px", {"lineHeight": "24px", "fontWeight": "400"}],
            "headline-lg": ["32px", {"lineHeight": "40px", "fontWeight": "600"}],
            "label-sm": ["12px", {"lineHeight": "16px", "letterSpacing": "0.05em", "fontWeight": "600"}],
            "headline-md": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
            "display-lg": ["48px", {"lineHeight": "56px", "letterSpacing": "-0.02em", "fontWeight": "700"}],
            "headline-lg-mobile": ["24px", {"lineHeight": "32px", "fontWeight": "600"}],
            "body-lg": ["18px", {"lineHeight": "28px", "fontWeight": "400"}]
          }
        },
      },
    }
  </script>
  
  <style>
    .material-symbols-outlined {
      font-variation-settings: 'FILL' 0, 'wght' 400, 'GRAD' 0, 'opsz' 24;
      vertical-align: middle;
    }
    .hero-gradient {
      background: linear-gradient(to bottom, rgba(0, 27, 61, 0.4) 0%, rgba(0, 27, 61, 0.8) 100%);
    }
    /* Page Specific Custom CSS Styles */
    ${styles}
  </style>
</head>
<body class="bg-background text-on-background font-body-md selection:bg-secondary/30 min-h-screen flex flex-col">

${getHeader(page.key)}

<main class="flex-grow">
${translatedMain}
</main>

${footerHTML}

<script src="site.js"></script>
</body>
</html>
`;
  
  fs.writeFileSync(targetPath, finalHtml, 'utf8');
  console.log(`Successfully compiled: ${page.file} (from ${page.dir}/code.html)`);
});

console.log("\nAll pages compiled successfully!");
