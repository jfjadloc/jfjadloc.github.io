document.addEventListener('mousemove', (e) => {
    // This updates the --x and --y variables on the <html> element
    document.documentElement.style.setProperty('--x', e.clientX + 'px');
    document.documentElement.style.setProperty('--y', e.clientY + 'px');
});