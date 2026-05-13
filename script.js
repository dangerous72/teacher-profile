function scrollToDetails() {
    const detailsSection = document.getElementById('details');
    detailsSection.scrollIntoView({ behavior: 'smooth' });
    
    detailsSection.style.backgroundColor = '#f9f9f9';
    setTimeout(() => {
        detailsSection.style.backgroundColor = 'white';
    }, 1000);
}