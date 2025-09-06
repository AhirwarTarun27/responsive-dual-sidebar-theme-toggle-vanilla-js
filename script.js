// Global variables
let currentPanel = 'dashboard';
let isSecondaryExpanded = true;

// DOM elements
const secondarySidebar = document.getElementById('secondarySidebar');
const primaryButtons = document.querySelectorAll('.primary-nav-button');
const panels = document.querySelectorAll('.panel');

// Initialize on page load
document.addEventListener('DOMContentLoaded', function () {
  initializeSidebar();
  initializeTheme();
});

// Initialize sidebar state
function initializeSidebar() {
  // Set initial active states
  updatePrimaryButtonStates();
  showPanel(currentPanel);

  // Initialize expanded state
  if (isSecondaryExpanded) {
    secondarySidebar.classList.add('expanded');
  }
}

// Initialize theme
function initializeTheme() {
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.body.setAttribute('data-theme', savedTheme);
  updateThemeIcon(savedTheme);
}

// Toggle secondary menu
function toggleSecondaryMenu(panelName) {
  if (currentPanel === panelName && isSecondaryExpanded) {
    // If clicking the same panel and it's expanded, close it
    closeSecondaryMenu();
  } else {
    // Open the new panel or reopen the same panel
    openSecondaryMenu(panelName);
  }
}

// Open secondary menu
function openSecondaryMenu(panelName) {
  currentPanel = panelName;
  isSecondaryExpanded = true;

  // Update UI
  secondarySidebar.classList.add('expanded');
  updatePrimaryButtonStates();
  showPanel(panelName);

  // Update ARIA attributes
  updateAriaAttributes();
}

// Close secondary menu
function closeSecondaryMenu() {
  isSecondaryExpanded = false;
  secondarySidebar.classList.remove('expanded');

  // Update primary button states
  updatePrimaryButtonStates();

  // Update ARIA attributes
  updateAriaAttributes();
}

// Update primary button states
function updatePrimaryButtonStates() {
  primaryButtons.forEach((button) => {
    const buttonPanel = button.onclick
      .toString()
      .match(/toggleSecondaryMenu\('(\w+)'\)/);
    if (buttonPanel && buttonPanel[1] === currentPanel && isSecondaryExpanded) {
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
      const isExpanded = panelName === currentPanel && isSecondaryExpanded;
      button.setAttribute('aria-expanded', isExpanded.toString());
    }
  });
}

// Toggle sub-menu
function toggleSubMenu(element) {
  const subMenu = element.nextElementSibling;
  const arrow = element.querySelector('.nav-arrow');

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
  localStorage.setItem('theme', newTheme);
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
  if (event.key === 'Escape' && isSecondaryExpanded) {
    closeSecondaryMenu();
  }
});

// Handle click outside to close sidebar on mobile
document.addEventListener('click', function (event) {
  const isMobile = window.innerWidth <= 768;
  if (isMobile && isSecondaryExpanded) {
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
  if (window.innerWidth > 768 && currentPanel && !isSecondaryExpanded) {
    // On desktop, if we have a current panel but sidebar is closed, keep it closed
    updatePrimaryButtonStates();
  }
});

// Search functionality
document.addEventListener('DOMContentLoaded', function () {
  const searchInputs = document.querySelectorAll('.search-input');

  searchInputs.forEach((input) => {
    input.addEventListener('input', function (e) {
      const searchTerm = e.target.value.toLowerCase();
      const panel = e.target.closest('.panel');
      const navItems = panel.querySelectorAll('.nav-item');

      navItems.forEach((item) => {
        const link = item.querySelector('.nav-link');
        const text = link.textContent.toLowerCase();

        if (text.includes(searchTerm)) {
          item.style.display = 'block';
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
});

// Smooth scroll for nav links (if they were actual page anchors)
document.querySelectorAll('.nav-link').forEach((link) => {
  link.addEventListener('click', function (e) {
    if (this.getAttribute('href') === '#') {
      e.preventDefault();
    }
  });
});

// Initialize tooltips
function initializeTooltips() {
  const tooltips = document.querySelectorAll('.tooltip');
  tooltips.forEach((tooltip) => {
    const parentItem = tooltip.closest('.primary-nav-item');

    parentItem.addEventListener('mouseenter', function () {
      if (!isSecondaryExpanded) {
        tooltip.style.opacity = '1';
        tooltip.style.visibility = 'visible';
      }
    });

    parentItem.addEventListener('mouseleave', function () {
      tooltip.style.opacity = '0';
      tooltip.style.visibility = 'hidden';
    });
  });
}

// Call initialize tooltips on load
document.addEventListener('DOMContentLoaded', initializeTooltips);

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
