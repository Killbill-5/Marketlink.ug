// Function to handle smooth sliding text
function slidingText(containerClass) {
    const texts = document.querySelectorAll(containerClass + ' p');
    let currentIndex = 0;

    // Initially show the first text
    texts[0].classList.add('active');

    setInterval(() => {
        // Remove active from current
        texts[currentIndex].classList.remove('active');

        // Move to next
        currentIndex = (currentIndex + 1) % texts.length;

        // Add active to next
        texts[currentIndex].classList.add('active');
    }, 3000); // 3 seconds interval
}

// Apply to seller and buyer sections
slidingText('.seller-descriptions');
slidingText('.buyer-descriptions');
