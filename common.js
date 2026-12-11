/**
 * MaintainXpert Common JavaScript
 * This file contains common functionality used across all pages
 * including theme management and language switching
 */

// Theme Management
// ----------------

/**
 * Sets the theme for the entire application
 * @param {string} theme - 'light', 'dark', or 'system'
 */
function setTheme(theme) {
    // Save theme preference to localStorage
    localStorage.setItem('theme', theme);
    
    if (theme === 'dark') {
        document.documentElement.classList.add('dark');
        document.body.classList.add('bg-gray-900');
        document.body.classList.remove('bg-gray-100');
        document.body.classList.remove('bg-white');
    } else if (theme === 'light') {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('bg-gray-900');
        document.body.classList.add('bg-gray-100');
        document.body.classList.remove('bg-white');
    } else if (theme === 'system') {
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            document.documentElement.classList.add('dark');
            document.body.classList.add('bg-gray-900');
            document.body.classList.remove('bg-gray-100');
            document.body.classList.remove('bg-white');
        } else {
            document.documentElement.classList.remove('dark');
            document.body.classList.remove('bg-gray-900');
            document.body.classList.add('bg-gray-100');
            document.body.classList.remove('bg-white');
        }
    }
    
    // Force the dark mode to be applied
    if (theme === 'dark' || (theme === 'system' && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.querySelectorAll('.bg-white').forEach(element => {
            if (element.classList.contains('sidebar')) {
                element.classList.remove('bg-white');
                element.classList.add('bg-gray-800');
                
                // Update border colors for sidebar
                element.classList.remove('border-gray-200');
                element.classList.add('border-gray-700');
            }
        });
        
        // Update border colors for all elements with border-gray-200
        const borderElements = document.querySelectorAll('.border-gray-200');
        borderElements.forEach(element => {
            element.classList.remove('border-gray-200');
            element.classList.add('border-gray-700');
        });
        
        // Update hover states for sidebar links
        const sidebarLinks = document.querySelectorAll('.sidebar a');
        sidebarLinks.forEach(link => {
            link.classList.remove('hover:bg-gray-100');
            link.classList.add('hover:bg-gray-700');
            
            if (link.classList.contains('text-gray-700')) {
                link.classList.remove('text-gray-700');
                link.classList.add('text-gray-300');
            }
        });
        
        // Update text colors for sidebar titles and user info
        const menuTitles = document.querySelectorAll('.menu-title, .text-gray-500');
        menuTitles.forEach(title => {
            title.classList.remove('text-gray-500');
            title.classList.add('text-gray-400');
        });
        
        const userRole = document.querySelector('.user-role');
        if (userRole) {
            userRole.classList.remove('text-gray-500');
            userRole.classList.add('text-gray-400');
        }
    } else {
        document.querySelectorAll('.bg-gray-800').forEach(element => {
            if (element.classList.contains('sidebar')) {
                element.classList.remove('bg-gray-800');
                element.classList.add('bg-white');
                
                // Restore border colors for sidebar
                element.classList.remove('border-gray-700');
                element.classList.add('border-gray-200');
            }
        });
        
        // Restore border colors for all elements with border-gray-700
        const borderElements = document.querySelectorAll('.border-gray-700');
        borderElements.forEach(element => {
            element.classList.remove('border-gray-700');
            element.classList.add('border-gray-200');
        });
        
        // Restore hover states for sidebar links
        const sidebarLinks = document.querySelectorAll('.sidebar a');
        sidebarLinks.forEach(link => {
            link.classList.remove('hover:bg-gray-700');
            link.classList.add('hover:bg-gray-100');
            
            if (link.classList.contains('text-gray-300')) {
                link.classList.remove('text-gray-300');
                link.classList.add('text-gray-700');
            }
        });
        
        // Restore text colors for sidebar titles and user info
        const menuTitles = document.querySelectorAll('.menu-title, .text-gray-400');
        menuTitles.forEach(title => {
            title.classList.remove('text-gray-400');
            title.classList.add('text-gray-500');
        });
        
        const userRole = document.querySelector('.user-role');
        if (userRole) {
            userRole.classList.remove('text-gray-400');
            userRole.classList.add('text-gray-500');
        }
    }
}

// Language Management
// ------------------

/**
 * Translations for all supported languages
 */
const translations = {
    'en': {
        'settings': 'Settings',
        'appearance': 'Appearance',
        'language': 'Language',
        'account': 'Account',
        'security': 'Security',
        'notifications': 'Notifications',
        'privacy': 'Privacy',
        // Add more translations as needed
    },
    'es': {
        'settings': 'Configuración',
        'appearance': 'Apariencia',
        'language': 'Idioma',
        'account': 'Cuenta',
        'security': 'Seguridad',
        'notifications': 'Notificaciones',
        'privacy': 'Privacidad',
        // Add more translations as needed
    },
    'hi': {
        'settings': 'सेटिंग्स',
        'appearance': 'दिखावट',
        'language': 'भाषा',
        'account': 'खाता',
        'security': 'सुरक्षा',
        'notifications': 'सूचनाएं',
        'privacy': 'गोपनीयता',
        // Add more translations as needed
    },
    'ta': {
        'settings': 'அமைப்புகள்',
        'appearance': 'தோற்றம்',
        'language': 'மொழி',
        'account': 'கணக்கு',
        'security': 'பாதுகாப்பு',
        'notifications': 'அறிவிப்புகள்',
        'privacy': 'தனியுரிமை',
        // Add more translations as needed
    },
    'te': {
        'settings': 'సెట్టింగులు',
        'appearance': 'రూపం',
        'language': 'భాష',
        'account': 'ఖాతా',
        'security': 'భద్రత',
        'notifications': 'నోటిఫికేషన్లు',
        'privacy': 'గోప్యత',
        // Add more translations as needed
    }
    // Add more languages as needed
};

/**
 * Applies the selected language to all elements with data-i18n attributes
 * @param {string} language - Language code (e.g., 'en', 'es', 'hi')
 */
function applyLanguage(language) {
    // Save language preference to localStorage
    localStorage.setItem('language', language);
    
    // Apply translations if available for the selected language
    if (translations[language]) {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            if (translations[language][key]) {
                element.textContent = translations[language][key];
            }
        });
    }
}

// Initialize theme and language on page load
// -----------------------------------------

// Apply saved theme immediately
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    setTheme(savedTheme);
}

document.addEventListener('DOMContentLoaded', function() {
    // Apply saved theme again to ensure all elements are updated
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
        
        // Update radio buttons if they exist
        const themeRadios = {
            'dark': document.getElementById('dark-theme'),
            'light': document.getElementById('light-theme'),
            'system': document.getElementById('system-theme')
        };
        
        if (themeRadios[savedTheme] && themeRadios[savedTheme].checked !== undefined) {
            themeRadios[savedTheme].checked = true;
        }
    } else {
        // If no theme is set, default to system
        setTheme('system');
    }
    
    // Apply saved language
    const savedLanguage = localStorage.getItem('language');
    if (savedLanguage) {
        applyLanguage(savedLanguage);
        
        // Update language select if it exists
        const languageSelect = document.getElementById('primary-language');
        if (languageSelect) {
            languageSelect.value = savedLanguage;
        }
    }
    
    // Add a mutation observer to ensure theme is applied to dynamically added elements
    const observer = new MutationObserver(function(mutations) {
        if (savedTheme) {
            setTheme(savedTheme);
        }
    });
    
    observer.observe(document.body, { childList: true, subtree: true });
});