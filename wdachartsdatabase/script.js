// Chart Registry Database
const chartDatabase = [
  {
    id: "worldPopulationContinentsTotal",
    title: "World Population Continents Total",
    description: "Interactive column bar chart displaying the 2026 total population broken down by continent. Built using the ECharts visualization library with rich interactive legends and tooltips.",
    library: "Echarts",
    wdaSubtopic: "Demographics",
    finance: "",
    subject: "",
    chartType: "Bar Charts",
    ai: "",
    filePath: "charts/worldDemographics/worldPopulationContinentsTotal.html",
    thumbnailPath: "assets/images/worldPopulationContinentsTotal.png",
    tags: ["Demographics", "Population", "Echarts", "Continents", "Bar Chart", "2026"]
  },
  {
    id: "usdEurExchangeRate",
    title: "USD to EUR Historical Exchange Rate",
    description: "A line chart tracking the currency fluctuations between the United States Dollar (USD) and the Euro (EUR) over the last 12 months. Uses Chart.js for smooth bezier curves and custom tooltips.",
    library: "Chart Js",
    wdaSubtopic: "Finance",
    finance: "Forex",
    subject: "",
    chartType: "Line Charts",
    ai: "",
    filePath: "charts/finance/usdEurExchangeRate.html",
    thumbnailPath: "assets/images/usdEurExchangeRate.png",
    tags: ["Finance", "Forex", "Exchange Rate", "Chart.js", "Line Chart", "USD", "EUR"]
  },
  {
    id: "cryptoMarketCapShare",
    title: "Cryptocurrency Market Cap Share",
    description: "A dynamic donut/pie chart tracking the total market capitalization share of top cryptocurrencies (Bitcoin, Ethereum, Solana, and others). Built using Plotly.js with hover animations.",
    library: "Plotly js",
    wdaSubtopic: "Finance",
    finance: "Crypto",
    subject: "",
    chartType: "Pie Charts",
    ai: "",
    filePath: "charts/finance/cryptoMarketCapShare.html",
    thumbnailPath: "assets/images/cryptoMarketCapShare.png",
    tags: ["Finance", "Crypto", "Market Share", "Plotly.js", "Pie Chart", "BTC", "ETH"]
  },
  {
    id: "globalCarbonEmissionsMap",
    title: "Global Carbon Emissions Map",
    description: "An interactive choropleth map visualization representing national annual carbon dioxide emissions per capita. Built using D3.js and geographic projection models.",
    library: "D3js",
    wdaSubtopic: "Geography",
    finance: "",
    subject: "Science",
    chartType: "Choropleth maps",
    ai: "",
    filePath: "charts/geography/globalCarbonEmissionsMap.html",
    thumbnailPath: "assets/images/globalCarbonEmissionsMap.png",
    tags: ["Geography", "Science", "Emissions", "D3.js", "Choropleth", "CO2"]
  },
  {
    id: "codingAgentsPerformance",
    title: "Coding Agents Task Performance",
    description: "A comparative bar graph showing autonomous coding agent completion rates across benchmark software challenges. Uses ECharts to render multiline datasets.",
    library: "Echarts",
    wdaSubtopic: "Macroeconomics",
    finance: "",
    subject: "",
    chartType: "Bar Charts",
    ai: "Coding Agents",
    filePath: "charts/ai/codingAgentsPerformance.html",
    thumbnailPath: "assets/images/codingAgentsPerformance.png",
    tags: ["Macroeconomics", "AI", "Coding Agents", "Performance", "Echarts", "Bar Chart"]
  },
  {
    id: "marsRoverPath",
    title: "Mars Rover Exploratory Coordinates",
    description: "A scatter-line plot showing the path traversed by the Mars Perseverance Rover in Jezero Crater. Created using Plotly.js for interactive spatial plotting.",
    library: "Plotly js",
    wdaSubtopic: "Geography",
    finance: "",
    subject: "Space",
    chartType: "Line Charts",
    ai: "",
    filePath: "charts/space/marsRoverPath.html",
    thumbnailPath: "assets/images/marsRoverPath.png",
    tags: ["Geography", "Space", "Mars", "Rover", "Plotly.js", "Scatter Plot"]
  }
];

// Active Filters State
const activeFilters = {
  library: [],
  wdaSubtopic: [],
  finance: [],
  subject: [],
  chartType: [],
  ai: []
};

// Search State
let searchQuery = "";
let sortMode = "default";

// DOMContentLoaded Initialization
document.addEventListener("DOMContentLoaded", () => {
  initFilters();
  initTheme();
  setupEventListeners();
  renderCharts();
  updateCounts();
});

// Initialize Filter Checkboxes
function initFilters() {
  // Bind change events to all filter checkboxes
  document.querySelectorAll(".filter-checkbox").forEach(checkbox => {
    checkbox.addEventListener("change", (e) => {
      const category = e.target.dataset.category;
      const value = e.target.value;

      if (e.target.checked) {
        if (!activeFilters[category].includes(value)) {
          activeFilters[category].push(value);
        }
      } else {
        activeFilters[category] = activeFilters[category].filter(v => v !== value);
      }

      renderCharts();
      updateCounts();
      renderActiveBadges();
    });
  });
}

// Setup Event Listeners (Search, Sort, Mobile Drawer, Modals)
function setupEventListeners() {
  // Search bar input
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.trim().toLowerCase();
    
    // Toggle clear search button visibility
    if (searchQuery) {
      clearSearchBtn.classList.remove("hidden");
    } else {
      clearSearchBtn.classList.add("hidden");
    }
    
    renderCharts();
  });

  clearSearchBtn.addEventListener("click", () => {
    searchInput.value = "";
    searchQuery = "";
    clearSearchBtn.classList.add("hidden");
    renderCharts();
  });

  // Sort dropdown
  const sortSelect = document.getElementById("sortSelect");
  sortSelect.addEventListener("change", (e) => {
    sortMode = e.target.value;
    renderCharts();
  });

  // Mobile Filters toggle
  const mobileFiltersBtn = document.getElementById("mobileFiltersBtn");
  const closeMobileFiltersBtn = document.getElementById("closeMobileFiltersBtn");
  const sidebarContainer = document.getElementById("sidebarContainer");

  mobileFiltersBtn.addEventListener("click", () => {
    sidebarContainer.classList.remove("-translate-x-full");
    sidebarContainer.classList.add("translate-x-0");
  });

  closeMobileFiltersBtn.addEventListener("click", () => {
    sidebarContainer.classList.remove("translate-x-0");
    sidebarContainer.classList.add("-translate-x-full");
  });

  // Close modals when clicking overlay background
  document.querySelectorAll(".modal-overlay-bg").forEach(bg => {
    bg.addEventListener("click", () => {
      closeAllModals();
    });
  });

  // Close modals on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeAllModals();
    }
  });
}

// Toggle Sidebar accordions
function toggleAccordion(header) {
  const panel = header.nextElementSibling;
  const icon = header.querySelector(".accordion-icon");

  if (panel.classList.contains("hidden")) {
    panel.classList.remove("hidden");
    icon.classList.add("rotate-180");
  } else {
    panel.classList.add("hidden");
    icon.classList.remove("rotate-180");
  }
}

// Filter and Sort Charts Array
function getFilteredCharts() {
  return chartDatabase.filter(chart => {
    // 1. Search Query filter (matches Title, Description, Library, Subtopic, or Tags)
    if (searchQuery) {
      const matchText = `${chart.title} ${chart.description} ${chart.library} ${chart.wdaSubtopic} ${chart.tags.join(" ")}`.toLowerCase();
      if (!matchText.includes(searchQuery)) return false;
    }

    // 2. Advanced Multi-category filter matching (OR within same category, AND across different categories)
    for (const [category, values] of Object.entries(activeFilters)) {
      if (values.length > 0) {
        const chartValue = chart[category];
        if (!values.includes(chartValue)) {
          return false;
        }
      }
    }

    return true;
  }).sort((a, b) => {
    // 3. Sort logic
    if (sortMode === "az") {
      return a.title.localeCompare(b.title);
    } else if (sortMode === "za") {
      return b.title.localeCompare(a.title);
    }
    // Default/unsorted returns original database order
    return 0;
  });
}

// Render dynamic card grid
function renderCharts() {
  const chartGrid = document.getElementById("chartGrid");
  const filteredCharts = getFilteredCharts();
  
  // Update result count header
  document.getElementById("resultsCount").innerText = filteredCharts.length;

  if (filteredCharts.length === 0) {
    chartGrid.innerHTML = `
      <div class="col-span-full py-16 px-4 text-center">
        <svg class="w-16 h-16 text-slate-300 dark:text-slate-700 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 class="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-1">No charts match your selection</h3>
        <p class="text-sm text-slate-500 dark:text-slate-400">Try adjusting your filters or search keywords</p>
      </div>
    `;
    return;
  }

  chartGrid.innerHTML = filteredCharts.map(chart => {
    // Determine color coding based on libraries
    let libColorClass = "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300";
    if (chart.library === "Echarts") {
      libColorClass = "bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300";
    } else if (chart.library === "Chart Js") {
      libColorClass = "bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-300";
    } else if (chart.library === "Plotly js") {
      libColorClass = "bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300";
    } else if (chart.library === "D3js") {
      libColorClass = "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300";
    }

    // WDA subtopic color coding
    let subtopicColorClass = "bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-300";
    if (chart.wdaSubtopic === "Demographics") {
      subtopicColorClass = "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300";
    } else if (chart.wdaSubtopic === "Finance") {
      subtopicColorClass = "bg-teal-100 text-teal-800 dark:bg-teal-900/30 dark:text-teal-300";
    } else if (chart.wdaSubtopic === "Geography") {
      subtopicColorClass = "bg-sky-100 text-sky-800 dark:bg-sky-900/30 dark:text-sky-300";
    }

    // Build tags markup
    const tagsHtml = chart.tags.slice(0, 4).map(tag => `
      <span class="inline-flex items-center px-2 py-0.5 rounded text-[10px] font-mono border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50 cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800" onclick="applyTagFilter('${tag}')">
        #${tag}
      </span>
    `).join("");

    return `
      <div class="glow-interactive bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl overflow-hidden flex flex-col h-full animate-fade-in shadow-sm">
        
        <!-- Thumbnail Container -->
        <div class="relative aspect-[4/3] bg-slate-50 dark:bg-slate-950 overflow-hidden border-b border-slate-100 dark:border-slate-800 group">
          <img src="${chart.thumbnailPath}" alt="${chart.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://placehold.co/400x300/e2e8f0/1e293b?text=${encodeURIComponent(chart.title)}'"/>
          
          <div class="absolute top-3 left-3 flex flex-wrap gap-1.5">
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${libColorClass}">
              ${chart.library}
            </span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase ${subtopicColorClass}">
              ${chart.wdaSubtopic}
            </span>
          </div>
        </div>

        <!-- Details -->
        <div class="p-5 flex-grow flex flex-col justify-between">
          <div>
            <h3 class="text-base font-bold text-slate-900 dark:text-white mb-2 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
              ${chart.title}
            </h3>
            <p class="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-4 line-clamp-3">
              ${chart.description}
            </p>
          </div>

          <!-- Tags list -->
          <div class="flex flex-wrap gap-1.5 mb-5">
            ${tagsHtml}
          </div>

          <!-- Card Actions -->
          <div class="grid grid-cols-2 gap-2 border-t border-slate-100 dark:border-slate-800 pt-4">
            <button onclick="openPreviewModal('${chart.id}')" class="flex items-center justify-center gap-1.5 px-3 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition-colors duration-200">
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              Live Preview
            </button>
            <button onclick="openCodeModal('${chart.id}')" class="flex items-center justify-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 rounded-lg text-xs font-semibold transition-colors duration-200">
              <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
              </svg>
              View Code
            </button>
          </div>

        </div>
      </div>
    `;
  }).join("");
}

// Update filter selection counts displayed on UI sidebar
function updateCounts() {
  // Count how many matching charts exist for each filter option
  const categories = ["library", "wdaSubtopic", "finance", "subject", "chartType", "ai"];
  
  categories.forEach(category => {
    const checkboxes = document.querySelectorAll(`.filter-checkbox[data-category="${category}"]`);
    checkboxes.forEach(checkbox => {
      const value = checkbox.value;
      
      // Calculate how many charts match if we select this option (keeping other categories' active filters)
      const count = chartDatabase.filter(chart => {
        // Search filter matching
        if (searchQuery) {
          const matchText = `${chart.title} ${chart.description} ${chart.library} ${chart.wdaSubtopic} ${chart.tags.join(" ")}`.toLowerCase();
          if (!matchText.includes(searchQuery)) return false;
        }

        // Match all categories other than the current category
        for (const [cat, vals] of Object.entries(activeFilters)) {
          if (cat !== category && vals.length > 0) {
            if (!vals.includes(chart[cat])) return false;
          }
        }

        // Match current category option
        return chart[category] === value;
      }).length;

      const badge = checkbox.nextElementSibling.querySelector(".filter-count");
      if (badge) {
        badge.innerText = count;
        // style differently if count is 0
        if (count === 0) {
          badge.classList.remove("bg-slate-100", "dark:bg-slate-800", "text-slate-600");
          badge.classList.add("bg-slate-50", "dark:bg-slate-900/30", "text-slate-350", "opacity-50");
        } else {
          badge.classList.add("bg-slate-100", "dark:bg-slate-800", "text-slate-600");
          badge.classList.remove("bg-slate-50", "dark:bg-slate-900/30", "text-slate-350", "opacity-50");
        }
      }
    });
  });
}

// Render active filter badges below the search bar
function renderActiveBadges() {
  const container = document.getElementById("activeFiltersContainer");
  const badgesList = [];

  for (const [category, values] of Object.entries(activeFilters)) {
    values.forEach(val => {
      badgesList.push({ category, value: val });
    });
  }

  if (badgesList.length === 0) {
    container.innerHTML = "";
    container.classList.add("hidden");
    return;
  }

  container.classList.remove("hidden");
  
  let badgesHtml = badgesList.map(badge => `
    <span class="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border border-blue-100 dark:border-blue-900/30">
      ${badge.value}
      <button onclick="removeFilter('${badge.category}', '${badge.value}')" class="hover:text-blue-800 dark:hover:text-blue-200">
        <svg class="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </span>
  `).join("");

  badgesHtml += `
    <button onclick="clearAllFilters()" class="text-xs font-bold text-red-500 hover:text-red-700 transition-colors ml-2 py-1">
      Clear All
    </button>
  `;

  container.innerHTML = badgesHtml;
}

// Remove filter badge programmatically
function removeFilter(category, value) {
  const checkbox = document.querySelector(`.filter-checkbox[data-category="${category}"][value="${value}"]`);
  if (checkbox) {
    checkbox.checked = false;
  }
  
  activeFilters[category] = activeFilters[category].filter(v => v !== value);
  renderCharts();
  updateCounts();
  renderActiveBadges();
}

// Clear all active filters
function clearAllFilters() {
  document.querySelectorAll(".filter-checkbox").forEach(cb => cb.checked = false);
  
  for (const category in activeFilters) {
    activeFilters[category] = [];
  }

  renderCharts();
  updateCounts();
  renderActiveBadges();
}

// Apply tag filter on tag badge click
function applyTagFilter(tagName) {
  // Clear search and set search to tag name
  const searchInput = document.getElementById("searchInput");
  const clearSearchBtn = document.getElementById("clearSearchBtn");
  
  searchInput.value = tagName;
  searchQuery = tagName.toLowerCase();
  clearSearchBtn.classList.remove("hidden");
  
  renderCharts();
  // Scroll to grid area smoothly
  document.getElementById("catalogSection").scrollIntoView({ behavior: "smooth" });
}

// Preview Modal Control
function openPreviewModal(chartId) {
  const chart = chartDatabase.find(c => c.id === chartId);
  if (!chart) return;

  const modal = document.getElementById("previewModal");
  const iframe = document.getElementById("previewIframe");
  const title = document.getElementById("previewModalTitle");
  const desc = document.getElementById("previewModalDesc");
  const externalLink = document.getElementById("previewExternalLink");

  title.innerText = chart.title;
  desc.innerText = chart.description;
  iframe.src = chart.filePath;
  externalLink.href = chart.filePath;

  // Render info details inside preview sidebar
  document.getElementById("previewLibraryBadge").innerText = chart.library;
  document.getElementById("previewSubtopicBadge").innerText = chart.wdaSubtopic;
  
  // Finance details panel visibility
  const financePanel = document.getElementById("previewFinancePanel");
  if (chart.finance) {
    financePanel.classList.remove("hidden");
    document.getElementById("previewFinanceBadge").innerText = chart.finance;
  } else {
    financePanel.classList.add("hidden");
  }

  // Subject details panel visibility
  const subjectPanel = document.getElementById("previewSubjectPanel");
  if (chart.subject) {
    subjectPanel.classList.remove("hidden");
    document.getElementById("previewSubjectBadge").innerText = chart.subject;
  } else {
    subjectPanel.classList.add("hidden");
  }

  // Chart type panel visibility
  const typePanel = document.getElementById("previewTypePanel");
  if (chart.chartType) {
    typePanel.classList.remove("hidden");
    document.getElementById("previewTypeBadge").innerText = chart.chartType;
  } else {
    typePanel.classList.add("hidden");
  }

  // AI panel visibility
  const aiPanel = document.getElementById("previewAiPanel");
  if (chart.ai) {
    aiPanel.classList.remove("hidden");
    document.getElementById("previewAiBadge").innerText = chart.ai;
  } else {
    aiPanel.classList.add("hidden");
  }

  // Display active tags in preview
  const tagsContainer = document.getElementById("previewTagsContainer");
  tagsContainer.innerHTML = chart.tags.map(t => `
    <span class="px-2 py-0.5 rounded text-[10px] font-mono border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-900/50">
      #${t}
    </span>
  `).join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden"; // Prevent background scroll
}

// Source Code Modal Control
function openCodeModal(chartId) {
  const chart = chartDatabase.find(c => c.id === chartId);
  if (!chart) return;

  const modal = document.getElementById("codeModal");
  const title = document.getElementById("codeModalTitle");
  const codeBlock = document.getElementById("rawCodeBlock");
  const copyBtn = document.getElementById("copyCodeBtn");

  title.innerText = chart.title + " - HTML Source Code";
  codeBlock.textContent = "Loading source code...";
  copyBtn.dataset.code = "";

  // Fetch the source HTML code of the chart file
  fetch(chart.filePath)
    .then(response => {
      if (!response.ok) throw new Error("Could not load chart file");
      return response.text();
    })
    .then(htmlText => {
      // Escape HTML entities for printing safely
      codeBlock.textContent = htmlText;
      copyBtn.dataset.code = htmlText;
    })
    .catch(error => {
      codeBlock.textContent = `Error loading source code: ${error.message}\n\nPlease ensure the chart file exists at: ${chart.filePath}`;
    });

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

// Copy Code to Clipboard
function copyCodeToClipboard() {
  const copyBtn = document.getElementById("copyCodeBtn");
  const code = copyBtn.dataset.code;
  if (!code) return;

  navigator.clipboard.writeText(code).then(() => {
    const originalText = copyBtn.innerHTML;
    copyBtn.innerHTML = `
      <svg class="w-4 h-4 text-emerald-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
      </svg>
      Copied!
    `;
    copyBtn.classList.remove("bg-blue-600", "hover:bg-blue-700");
    copyBtn.classList.add("bg-emerald-500/10", "text-emerald-500", "border", "border-emerald-500/30");

    setTimeout(() => {
      copyBtn.innerHTML = originalText;
      copyBtn.classList.add("bg-blue-600", "hover:bg-blue-700");
      copyBtn.classList.remove("bg-emerald-500/10", "text-emerald-500", "border", "border-emerald-500/30");
    }, 2000);
  }).catch(err => {
    alert("Failed to copy code: " + err);
  });
}

// Close all active modals
function closeAllModals() {
  const previewModal = document.getElementById("previewModal");
  const codeModal = document.getElementById("codeModal");

  // Reset iframe src to free up memory
  document.getElementById("previewIframe").src = "about:blank";

  previewModal.classList.add("hidden");
  previewModal.classList.remove("flex");

  codeModal.classList.add("hidden");
  codeModal.classList.remove("flex");

  document.body.style.overflow = ""; // Restore scroll
}

// Theme Management
function initTheme() {
  // Check localstorage or default preference
  if (localStorage.getItem("wda-theme") === "dark" || 
      (!localStorage.getItem("wda-theme") && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
    document.documentElement.classList.add("dark");
    updateThemeIcon(true);
  } else {
    document.documentElement.classList.remove("dark");
    updateThemeIcon(false);
  }
}

function toggleTheme() {
  if (document.documentElement.classList.contains("dark")) {
    document.documentElement.classList.remove("dark");
    localStorage.setItem("wda-theme", "light");
    updateThemeIcon(false);
  } else {
    document.documentElement.classList.add("dark");
    localStorage.setItem("wda-theme", "dark");
    updateThemeIcon(true);
  }
}

function updateThemeIcon(isDark) {
  const lightIcon = document.getElementById("themeIconLight");
  const darkIcon = document.getElementById("themeIconDark");

  if (isDark) {
    lightIcon.classList.remove("hidden");
    darkIcon.classList.add("hidden");
  } else {
    lightIcon.classList.add("hidden");
    darkIcon.classList.remove("hidden");
  }
}
