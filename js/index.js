/**
 * BYTE NET // CORE SYSTEM
 * Bartosz Panic - Senior .NET & Azure Engineer
 */

function initInteractions() {
    // Subtle Mouse parallax on blocks
    document.addEventListener('mousemove', (e) => {
        const blocks = document.querySelectorAll('.block');
        const x = (e.clientX / window.innerWidth - 0.5) * 15;
        const y = (e.clientY / window.innerHeight - 0.5) * 15;

        blocks.forEach(block => {
            // Check if element exists to avoid errors
            if (block) {
                block.style.boxShadow = `${-x}px ${-y}px 40px rgba(0,0,0,0.5)`;
            }
        });
    });

    console.log("%c BYTE NET %c SYSTEM INITIALIZED ",
                "background: #ff4d00; color: #000; font-weight: bold; padding: 5px;",
                "background: #111; color: #fff; padding: 5px;");
}

// Boot system logic
window.addEventListener('DOMContentLoaded', () => {
    initInteractions();
});
