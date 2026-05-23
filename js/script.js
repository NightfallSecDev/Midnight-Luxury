document.addEventListener("DOMContentLoaded", () => {
    const cursor = document.getElementById("custom-cursor");
    const imageWrappers = document.querySelectorAll(".image-wrapper");
    const isMobile = window.matchMedia("(max-width: 1024px)").matches;

    // We only enable the custom cursor logic if we are not on mobile
    if (!isMobile && cursor) {
        let mouseX = 0;
        let mouseY = 0;
        
        // Track mouse position globally
        document.addEventListener("mousemove", (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            // Update cursor position continuously if active
            if(cursor.classList.contains("active")) {
                // Using requestAnimationFrame could make it smoother, 
                // but for a simple cursor, translating it directly works well.
                cursor.style.left = mouseX + "px";
                cursor.style.top = mouseY + "px";
            }
        });

        // Add hover event listeners to product images
        imageWrappers.forEach(wrapper => {
            wrapper.addEventListener("mouseenter", (e) => {
                cursor.classList.add("active");
                
                // Set initial position immediately to avoid jumping
                cursor.style.left = e.clientX + "px";
                cursor.style.top = e.clientY + "px";
                
                // Hide default cursor
                wrapper.style.cursor = "none";
            });

            wrapper.addEventListener("mouseleave", () => {
                cursor.classList.remove("active");
                wrapper.style.cursor = "auto";
            });
            
            // Optional: Enhance distortion effect based on mouse movement over image
            wrapper.addEventListener("mousemove", (e) => {
                const rect = wrapper.getBoundingClientRect();
                const x = e.clientX - rect.left; // x position within the element
                const y = e.clientY - rect.top;  // y position within the element
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                // Calculate a subtle translation based on distance from center
                const transX = (x - centerX) / 25;
                const transY = (y - centerY) / 25;
                
                const img = wrapper.querySelector(".product-img");
                if(img) {
                    img.style.transform = `scale(1.1) translate(${transX}px, ${transY}px) rotate(1deg)`;
                }
            });
            
            // Reset transform when leaving
            wrapper.addEventListener("mouseleave", () => {
                const img = wrapper.querySelector(".product-img");
                if(img) {
                    // The CSS transition will smoothly return it to normal
                    img.style.transform = ""; 
                }
            });
        });
    }

    // --- Dynamic Fake Social Proof ---
    
    // 1. Randomize Fake Star Ratings
    const ratingSpans = document.querySelectorAll(".product-rating span");
    ratingSpans.forEach(span => {
        // Generate random score between 4.7 and 5.0
        const randomScore = (Math.random() * (5.0 - 4.7) + 4.7).toFixed(1);
        // Generate random review count between 80 and 450
        const randomReviews = Math.floor(Math.random() * (450 - 80 + 1)) + 80;
        span.textContent = `(${randomScore}/5 from ${randomReviews} Reviews)`;
    });

    // 2. Randomize Fake Client Review
    const fakeReviews = [
        { text: "Absolutely stunning craftsmanship. I wore it to a gala in Paris and felt incredible all night. The silk drapes perfectly.", name: "Elena V." },
        { text: "Exceeded all my expectations. The attention to detail is flawless, and the fit is incredibly flattering.", name: "Sophia M." },
        { text: "A true masterpiece of design. It feels so luxurious against the skin. Worth every penny.", name: "Isabella R." },
        { text: "I've never received so many compliments. The silhouette is striking yet elegant.", name: "Chloe T." },
        { text: "Perfection. The fabric quality is outstanding and the delivery was incredibly fast and beautifully packaged.", name: "Mia L." },
        { text: "The Midnight Luxury experience is unmatched. From the brushed gold accents to the perfect tailoring, I am obsessed.", name: "Victoria C." }
    ];

    const reviewBlock = document.querySelector(".fake-review");
    if (reviewBlock) {
        // Pick a random review
        const randomReview = fakeReviews[Math.floor(Math.random() * fakeReviews.length)];
        reviewBlock.innerHTML = `
            "${randomReview.text}"
            <div style="margin-top: 0.5rem; font-size: 0.85rem; color: var(--accent-color); font-style: normal; font-weight: 500;">— ${randomReview.name} <span style="color: rgba(255,255,255,0.4); font-weight: 300;">(Verified Buyer)</span></div>
        `;
    }
});
