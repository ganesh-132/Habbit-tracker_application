export function generateConfetti() {
    const confettiContainer = document.getElementById('confetti-container');
    if (!confettiContainer) return;

    // Updated colors to match the new palette, including the Rose accent
    const colors = ['#4f46e5', '#ec4899', '#f9fafb', '#a3a3a3']; // Primary, Accent (Rose), Text-main (dark mode), Text-muted (dark mode)

    for (let i = 0; i < 50; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti-piece';
        confetti.style.width = `${Math.random() * 10 + 5}px`;
        confetti.style.height = `${Math.random() * 10 + 5}px`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.position = 'absolute';
        confetti.style.left = `${Math.random() * 100}%`;
        confetti.style.top = `${Math.random() * 100}%`;
        confetti.style.opacity = '0'; // Start invisible
        confetti.style.transform = `translate(-50%, -50%) rotate(${Math.random() * 360}deg)`;
        confetti.style.transition = 'none'; // Disable initial transition

        confettiContainer.appendChild(confetti);

        // Trigger animation after a slight delay to allow initial positioning
        setTimeout(() => {
            confetti.style.transition = `transform ${Math.random() * 1 + 0.5}s ease-out, opacity ${Math.random() * 0.5 + 0.3}s ease-out`;
            confetti.style.transform = `translate(${Math.random() * 400 - 200}px, ${Math.random() * 400 - 200}px) rotate(${Math.random() * 720}deg) scale(0)`;
            confetti.style.opacity = '1'; // Fade in
            confetti.style.opacity = '0'; // Then fade out
            confetti.addEventListener('transitionend', () => confetti.remove());
        }, 50);
    }
}
