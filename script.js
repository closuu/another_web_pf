document.addEventListener('DOMContentLoaded', () => {
    const toggleButton = document.getElementById('darkModeToggle');
    const body = document.body;
    const icon = toggleButton.querySelector('i');

    // Function to set the theme based on local storage
    const setDarkMode = (isDark) => {
        if (isDark) {
            body.classList.add('dark-mode');
            icon.classList.remove('fa-sun');
            icon.classList.add('fa-moon');
            toggleButton.innerHTML = '<i class="fas fa-moon"></i> Light Mode';
            localStorage.setItem('darkMode', 'enabled');
        } else {
            body.classList.remove('dark-mode');
            icon.classList.remove('fa-moon');
            icon.classList.add('fa-sun');
            toggleButton.innerHTML = '<i class="fas fa-sun"></i> Dark Mode';
            localStorage.setItem('darkMode', 'disabled');
        }
    };

    // Check saved preference on load
    if (localStorage.getItem('darkMode') === 'enabled') {
        setDarkMode(true);
    } else {
        setDarkMode(false);
    }

    // Toggle logic on button click
    toggleButton.addEventListener('click', () => {
        if (body.classList.contains('dark-mode')) {
            setDarkMode(false);
        } else {
            setDarkMode(true);
        }
    });
});