// Global variables
let currentPanel = 'dashboard';
let isSecondaryCollapsed = true; // source of truth for expanded/collapsed

// DOM elements
const secondarySidebar = document.getElementById('secondarySidebar');
const primaryButtons = document.querySelectorAll('.primary-nav-button');
const panels = document.querySelectorAll('.panel');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  initializeSidebar();
  initializeTheme();
  initializeSearchWithFallback();
});

// Initialize sidebar state
function initializeSidebar() {
  // Set initial collapsed state
  secondarySidebar.classList.add('expanded');
  secondarySidebar.classList.add('collapsed');

  // Set initial active states
  updatePrimaryButtonStates();
  showPanel(currentPanel);

  // Initialize with current panel's icons
  updateCollapsedIcons(currentPanel);
}

// Initialize theme
function initializeTheme() {
  const savedTheme = 'dark'; // Default to dark theme
  document.body.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleSidebarState() {
  if (isSecondaryCollapsed) {
    expandSidebar();
  } else {
    collapseSidebar();
  }
}

function collapseSidebar() {
  isSecondaryCollapsed = true;

  // Start the transition
  secondarySidebar.classList.add('collapsed');
  secondarySidebar.classList.add('expanded');

  // Stagger the icon animations
  const collapsedItems = document.querySelectorAll('.collapsed-item');
  collapsedItems.forEach((item, index) => {
    setTimeout(() => {
      item.style.transitionDelay = `${index * 0.05}s`;
    }, 200);
  });

  updateAriaAttributes();
}

function expandSidebar() {
  isSecondaryCollapsed = false;

  // Reset transitions for expand
  const collapsedItems = document.querySelectorAll('.collapsed-item');
  collapsedItems.forEach((item) => {
    item.style.transitionDelay = '0s';
  });

  secondarySidebar.classList.remove('collapsed');
  updateAriaAttributes();
}

// Toggle secondary menu
function toggleSecondaryMenu(panelName) {
  if (currentPanel === panelName) {
    // If clicking the same panel, toggle between expanded and collapsed
    if (isSecondaryCollapsed) {
      expandSidebar();
    } else {
      collapseSidebar();
    }
  } else {
    // Switch to new panel while preserving current collapse state
    openSecondaryMenu(panelName);
  }
}

// Open secondary menu
function openSecondaryMenu(panelName) {
  const wasCollapsed = isSecondaryCollapsed;
  currentPanel = panelName;

  // Update UI while preserving collapsed state
  secondarySidebar.classList.add('expanded');
  if (wasCollapsed) {
    secondarySidebar.classList.add('collapsed');
    isSecondaryCollapsed = true;
  }

  updatePrimaryButtonStates();
  showPanel(panelName);
  updateCollapsedIcons(panelName);
  updateAriaAttributes();
}

// Add function to update collapsed icons based on selected panel
function updateCollapsedIcons(panelName) {
  const collapsedContent = document.querySelector('.collapsed-content');
  if (!collapsedContent) return;

  // Get existing dynamic icons (exclude toggle button and search)
  const existingDynamicIcons = collapsedContent.querySelectorAll(
    '.collapsed-item:not(.static-icon):not(:first-child)'
  );

  // Define icons for each panel (same as before)
  const panelIcons = {
    // Dashboard: order exactly as expanded content groups/top-level items
    dashboard: [
      {
        icon: 'M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z',
        label: 'Overview',
      },
      {
        icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',
        label: 'Executive Summary',
      },
      {
        icon: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
        label: 'Operations Dashboard',
      },
      {
        icon: 'M11 17h10v-2H11v2zM3 7v2h18V7H3zm0 6h18v-2H3v2z',
        label: 'Financial Dashboard',
      },
      {
        icon: 'M3 13h8V3H3v10zm0 8h8v-6H3v6zm10 0h8V11h-8v10zm0-18v6h8V3h-8z',
        label: 'Weekly Reports',
      },
      {
        icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
        label: 'Monthly Insights',
      },
      {
        icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',
        label: 'Quarterly Analysis',
      },
      {
        icon: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z',
        label: 'Performance Metrics',
      },
      {
        icon: 'M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z',
        label: 'Predictive Analytics',
      },
    ],
    // Tasks panel: keep current visible top-level links
    tasks: [
      { icon: 'M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z', label: 'New Task' },
      {
        icon: 'M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z',
        label: 'Filter tasks',
      },
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: 'Due today',
      },
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: 'In progress',
      },
      {
        icon: 'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z',
        label: 'Completed',
      },
      {
        icon: 'M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z',
        label: 'Priority tasks',
      },
      {
        icon: 'M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z',
        label: 'Archived',
      },
    ],
    // Analytics panel: only visible item(s)
    analytics: [
      {
        icon: 'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z',
        label: 'Performance',
      },
    ],
    // Settings panel: only visible item(s)
    settings: [
      {
        icon: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z',
        label: 'General',
      },
    ],
  };

  const newIcons = panelIcons[panelName].reverse() || [];

  // Animate existing icons out
  existingDynamicIcons.forEach((icon, index) => {
    icon.classList.add('fade-out');
    setTimeout(() => {
      icon.remove();
    }, 150);
  });

  // Add new icons with animation
  setTimeout(() => {
    const staticElements = collapsedContent.querySelectorAll(
      '.static-icon, .collapsed-toggle-container'
    );
    const insertAfter =
      staticElements[staticElements.length - 1] ||
      collapsedContent.firstElementChild;

    newIcons.forEach((iconData, index) => {
      const iconElement = document.createElement('div');
      iconElement.className = 'collapsed-item fade-in';
      iconElement.innerHTML = `
        <button class="collapsed-icon" aria-label="${iconData.label}">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="${iconData.icon}"/>
          </svg>
        </button>
      `;

      insertAfter.insertAdjacentElement('afterend', iconElement);

      // Animate in with stagger
      setTimeout(() => {
        iconElement.classList.add('show');
      }, index * 50 + 50);
    });
  }, 150);
}

// Close secondary menu
function closeSecondaryMenu() {
  // Don't fully close, just collapse to icon state
  collapseSidebar();
}

// Update primary button states
function updatePrimaryButtonStates() {
  primaryButtons.forEach((button) => {
    const buttonPanel = button.onclick
      .toString()
      .match(/toggleSecondaryMenu\('(\w+)'\)/);
    if (
      buttonPanel &&
      buttonPanel[1] === currentPanel &&
      !isSecondaryCollapsed
    ) {
      button.classList.add('active');
    } else {
      button.classList.remove('active');
    }
  });
}

// Show specific panel
function showPanel(panelName) {
  panels.forEach((panel) => {
    if (panel.id === `${panelName}-panel`) {
      panel.classList.add('active');
    } else {
      panel.classList.remove('active');
    }
  });
}

// Update ARIA attributes
function updateAriaAttributes() {
  primaryButtons.forEach((button) => {
    const buttonPanel = button.onclick
      .toString()
      .match(/toggleSecondaryMenu\('(\w+)'\)/);
    if (buttonPanel) {
      const panelName = buttonPanel[1];
      const isExpanded = panelName === currentPanel && !isSecondaryCollapsed;
      button.setAttribute('aria-expanded', isExpanded.toString());
    }
  });
}

// Toggle sub-menu
function toggleSubMenu(element) {
  const subMenu = element.nextElementSibling;

  if (element.classList.contains('expanded')) {
    // Close sub-menu
    element.classList.remove('expanded');
    subMenu.classList.remove('expanded');
    element.setAttribute('aria-expanded', 'false');
  } else {
    // Open sub-menu
    element.classList.add('expanded');
    subMenu.classList.add('expanded');
    element.setAttribute('aria-expanded', 'true');
  }
}

// Set active navigation link
function setActive(element) {
  // Remove active class from all nav-links in the current panel
  const currentPanelElement = document.querySelector('.panel.active');
  if (currentPanelElement) {
    const navLinks = currentPanelElement.querySelectorAll('.nav-link');
    navLinks.forEach((link) => link.classList.remove('active'));
  }

  // Add active class to clicked element
  element.classList.add('active');
}

// Toggle theme
function toggleTheme() {
  const currentTheme = document.body.getAttribute('data-theme');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

  document.body.setAttribute('data-theme', newTheme);
  updateThemeIcon(newTheme);
}

// Update theme icon
function updateThemeIcon(theme) {
  const sunIcon = document.querySelector('.sun-icon');
  const moonIcon = document.querySelector('.moon-icon');

  if (theme === 'light') {
    sunIcon.style.display = 'block';
    moonIcon.style.display = 'none';
  } else {
    sunIcon.style.display = 'none';
    moonIcon.style.display = 'block';
  }
}

// Handle escape key to close sidebar
document.addEventListener('keydown', function (event) {
  if (event.key === 'Escape' && !isSecondaryCollapsed) {
    closeSecondaryMenu();
  }
});

// Handle click outside to close sidebar on mobile
document.addEventListener('click', function (event) {
  const isMobile = window.innerWidth <= 768;
  if (isMobile && !isSecondaryCollapsed) {
    const clickedInsideSidebar =
      event.target.closest('.primary-sidebar') ||
      event.target.closest('.secondary-sidebar');

    if (!clickedInsideSidebar) {
      closeSecondaryMenu();
    }
  }
});

// Handle window resize
window.addEventListener('resize', function () {
  // Ensure proper layout on resize
  if (window.innerWidth > 768 && currentPanel && isSecondaryCollapsed) {
    // On desktop, if we have a current panel but sidebar is closed, keep it closed
    updatePrimaryButtonStates();
  }
});

// Search functionality
// Enhanced search functionality with fallback
function initializeSearchWithFallback() {
  const searchInputs = document.querySelectorAll('.search-input');

  searchInputs.forEach((input) => {
    input.addEventListener('input', function (e) {
      const searchTerm = e.target.value.toLowerCase().trim();
      const panel = e.target.closest('.panel');
      const navItems = panel.querySelectorAll('.nav-item');
      const secondaryContent = panel.querySelector('.secondary-content');

      let visibleItems = 0;

      // Remove existing no-results message
      const existingNoResults = panel.querySelector('.no-results');
      if (existingNoResults) {
        existingNoResults.remove();
      }

      navItems.forEach((item) => {
        const link = item.querySelector('.nav-link');
        const text = link.textContent.toLowerCase();

        // Also check sub-menu items
        const subMenuLinks = item.querySelectorAll('.sub-menu .nav-link');
        let hasVisibleSubItems = false;

        subMenuLinks.forEach((subLink) => {
          const subText = subLink.textContent.toLowerCase();
          if (subText.includes(searchTerm)) {
            hasVisibleSubItems = true;
          }
        });

        if (
          text.includes(searchTerm) ||
          hasVisibleSubItems ||
          searchTerm === ''
        ) {
          item.style.display = 'block';
          visibleItems++;
        } else {
          item.style.display = 'none';
        }
      });

      // Show no results message if nothing found and search term exists
      if (visibleItems === 0 && searchTerm !== '') {
        const noResultsHTML = `
                    <div class="no-results">
                        <svg class="no-results-icon" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/>
                        </svg>
                        <div class="no-results-title">No results found</div>
                        <div class="no-results-message">Try adjusting your search terms or browse the available options</div>
                    </div>
                `;
        secondaryContent.insertAdjacentHTML('beforeend', noResultsHTML);
      }
    });
  });
}

// Smooth scroll for nav links (if they were actual page anchors)
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', function (e) {
    if (this.getAttribute('href') === '#') {
      e.preventDefault();
    }
  });
});

// Tooltips removed (no .tooltip markup in DOM)

// Add focus management for accessibility
document.addEventListener('DOMContentLoaded', function () {
  // Focus management for keyboard navigation
  const focusableElements =
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';

  function trapFocus(element) {
    const focusableContent = element.querySelectorAll(focusableElements);
    const firstFocusableElement = focusableContent[0];
    const lastFocusableElement = focusableContent[focusableContent.length - 1];

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableElement) {
            lastFocusableElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastFocusableElement) {
            firstFocusableElement.focus();
            e.preventDefault();
          }
        }
      }
    });
  }

  // Apply focus trap to secondary sidebar when expanded
  const observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      if (mutation.attributeName === 'class') {
        const target = mutation.target;
        if (target.classList.contains('expanded')) {
          trapFocus(target);
        }
      }
    });
  });

  observer.observe(secondarySidebar, { attributes: true });
});
