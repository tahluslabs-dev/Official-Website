

    // Scroll to careers section function
    function scrollToCareersSection() {
        const careersSection = document.querySelector('.careers-section');
        if (careersSection) {
            careersSection.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    }



// Custom Cursor Functionality
document.addEventListener('DOMContentLoaded', function() {
    const cursor = document.querySelector('.custom-cursor');
    const cursorCircle = cursor.querySelector('.cursor-circle');
    const cursorArrow = cursor.querySelector('.cursor-arrow');
    const cursorBrackets = cursor.querySelector('.cursor-brackets');
    const floatingObject = cursor.querySelector('.floating-object');
    
    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;
    let isHovering = false;
    
    // Update mouse position
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    // Handle hover states
    document.addEventListener('mouseenter', function() {
        cursor.style.opacity = '1';
    });
    
    document.addEventListener('mouseleave', function() {
        cursor.style.opacity = '0';
    });
    
    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .nav-link, .selection-card, .demo-button, .learn-more-button');
    
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            isHovering = true;
            cursorCircle.style.transform = 'scale(1.5)';
            cursorArrow.style.transform = 'scale(1.2) rotate(-90deg)';
        });
        
        element.addEventListener('mouseleave', function() {
            isHovering = false;
            cursorCircle.style.transform = 'scale(1)';
            cursorArrow.style.transform = 'scale(1) rotate(-90deg)';
        });
    });
    
    // Animate cursor
    function animateCursor() {
        // Smooth cursor following
        cursorX += (mouseX - cursorX) * 0.1;
        cursorY += (mouseY - cursorY) * 0.1;
        
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        
        // Add subtle floating animation
        const time = Date.now() * 0.001;
        floatingObject.style.transform = `translate(${Math.sin(time * 2) * 3}px, ${Math.cos(time * 2) * 3}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    animateCursor();
});

// Video Selection Functionality
document.addEventListener('DOMContentLoaded', function() {
    const selectionCards = document.querySelectorAll('.selection-cards .selection-card');
    const videoBackgrounds = document.querySelectorAll('.video-backgrounds .video-bg');
    const statusItems = document.querySelectorAll('.status-item');
    let infraredInterval = null;
    
    function updateActiveState(videoType) {
        // Clear any existing infrared interval
        if (infraredInterval) {
            clearInterval(infraredInterval);
            infraredInterval = null;
        }
        
        // Update video backgrounds
        videoBackgrounds.forEach(bg => {
            bg.classList.remove('active');
            if (bg.dataset.video === videoType) {
                bg.classList.add('active');
            }
        });
        
        // Update selection cards
        selectionCards.forEach(card => {
            card.classList.remove('active');
            if (card.dataset.video === videoType) {
                card.classList.add('active');
            }
        });
        
        // Update status items (if they have data-video attributes)
        statusItems.forEach(item => {
            item.classList.remove('active');
            if (item.dataset.video === videoType) {
                item.classList.add('active');
            }
        });
        
        // Update all UI overlays
        const lawEnforcementUI = document.querySelector('.law-enforcement-ui');
        const searchRescueUI = document.querySelector('.search-rescue-ui');
        const wildfireUI = document.querySelector('.wildfire-ui');
        
        // Hide all UI overlays first
        [lawEnforcementUI, searchRescueUI, wildfireUI].forEach(ui => {
            if (ui) {
                ui.classList.remove('active');
            }
        });
        
        // Show the appropriate UI overlay based on video type
        if (videoType === 'law-enforcement' && lawEnforcementUI) {
            lawEnforcementUI.classList.add('active');
        } else if (videoType === 'search-rescue' && searchRescueUI) {
            searchRescueUI.classList.add('active');
        } else if (videoType === 'wildfire' && wildfireUI) {
            wildfireUI.classList.add('active');
        }
        
        // Set video-specific settings (zoom and altitude)
        setVideoSpecificSettings(videoType);
        
        // Start infrared effect for search and rescue video
        if (videoType === 'search-rescue') {
            const searchRescueVideo = document.getElementById('search-rescue-video');
            if (searchRescueVideo) {
                let isInfrared = false;
                
                infraredInterval = setInterval(() => {
                    if (isInfrared) {
                        searchRescueVideo.classList.remove('infrared');
                        isInfrared = false;
                    } else {
                        searchRescueVideo.classList.add('infrared');
                        isInfrared = true;
                    }
                }, 5000); // Toggle every 5 seconds
            }
        }
    }
    
    // Add click handlers to selection cards
    selectionCards.forEach(card => {
        card.addEventListener('click', function() {
            const videoType = this.dataset.video;
            updateActiveState(videoType);
        });
    });
    
    // Add click handlers to status items (if they exist)
    statusItems.forEach(item => {
        item.addEventListener('click', function() {
            const videoType = this.dataset.video;
            if (videoType) {
                updateActiveState(videoType);
            }
        });
    });
    
    // Set initial state to Law Enforcement (first video)
    updateActiveState('law-enforcement');
});

// Throttle function for performance
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Handle window resize
window.addEventListener('resize', throttle(function() {
    // Update any responsive elements here
}, 100));

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Parallax effect for light beam
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const lightBeam = document.querySelector('.light-beam');
    const rate = scrolled * -0.5;
    
    if (lightBeam) {
        lightBeam.style.transform = `translateX(-50%) translateY(${rate}px)`;
    }
});

// Animate altitude values
function animateAltitudeValues() {
    const altitudeValues = document.querySelectorAll('.altitude-value');
    const altitudes = ['280ft', '300ft', '260ft', '290ft', '270ft', '310ft', '285ft'];
    let currentIndex = 0;
    
    setInterval(() => {
        altitudeValues.forEach(value => {
            if (value.parentElement.classList.contains('active')) {
                value.textContent = altitudes[currentIndex];
            }
        });
        currentIndex = (currentIndex + 1) % altitudes.length;
    }, 3000); // Change every 3 seconds
}

// Set different zoom levels and altitudes for each video type
function setVideoSpecificSettings(videoType) {
    const lawEnforcementUI = document.querySelector('.law-enforcement-ui');
    const searchRescueUI = document.querySelector('.search-rescue-ui');
    const wildfireUI = document.querySelector('.wildfire-ui');
    
    // Reset all active states
    [lawEnforcementUI, searchRescueUI, wildfireUI].forEach(ui => {
        if (ui) {
            // Reset altitude items
            const altitudeItems = ui.querySelectorAll('.altitude-item');
            altitudeItems.forEach(item => item.classList.remove('active'));
            
            // Reset zoom items
            const zoomItems = ui.querySelectorAll('.zoom-item');
            zoomItems.forEach(item => item.classList.remove('active'));
        }
    });
    
    if (videoType === 'law-enforcement' && lawEnforcementUI) {
        // Law Enforcement: Medium altitude (280ft), 1x zoom
        const altitudeItems = lawEnforcementUI.querySelectorAll('.altitude-item');
        altitudeItems[5].classList.add('active'); // 280ft
        
        const zoomItems = lawEnforcementUI.querySelectorAll('.zoom-item');
        zoomItems[4].classList.add('active'); // 1x
        
        const altitudeValue = lawEnforcementUI.querySelector('.altitude-value');
        if (altitudeValue) altitudeValue.textContent = '280ft';
        
    } else if (videoType === 'search-rescue' && searchRescueUI) {
        // Search & Rescue: Low altitude (150ft), 50x zoom
        const altitudeItems = searchRescueUI.querySelectorAll('.altitude-item');
        altitudeItems[8].classList.add('active'); // 150ft
        
        const zoomItems = searchRescueUI.querySelectorAll('.zoom-item');
        zoomItems[1].classList.add('active'); // 50x
        
        const altitudeValue = searchRescueUI.querySelector('.altitude-value');
        if (altitudeValue) altitudeValue.textContent = '150ft';
        
    } else if (videoType === 'wildfire' && wildfireUI) {
        // Wildfire: High altitude (450ft), 10x zoom
        const altitudeItems = wildfireUI.querySelectorAll('.altitude-item');
        altitudeItems[1].classList.add('active'); // 450ft
        
        const zoomItems = wildfireUI.querySelectorAll('.zoom-item');
        zoomItems[3].classList.add('active'); // 10x
        
        const altitudeValue = wildfireUI.querySelector('.altitude-value');
        if (altitudeValue) altitudeValue.textContent = '450ft';
    }
}

// Start altitude animation when page loads
document.addEventListener('DOMContentLoaded', () => {
    animateAltitudeValues();
    
    // SKYSHIELD Overlay functionality
    const skyshieldTrigger = document.getElementById('skyshield-trigger');
    const skyshieldOverlay = document.getElementById('skyshield-overlay');
    const closeOverlay = document.getElementById('close-overlay');
    
    if (skyshieldTrigger && skyshieldOverlay && closeOverlay) {
        skyshieldTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            skyshieldOverlay.classList.add('active');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        });
        
        closeOverlay.addEventListener('click', () => {
            skyshieldOverlay.classList.remove('active');
            document.body.style.overflow = ''; // Restore scrolling
        });
        
        // Close overlay when clicking outside content
        skyshieldOverlay.addEventListener('click', (e) => {
            if (e.target === skyshieldOverlay) {
                skyshieldOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close overlay with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && skyshieldOverlay.classList.contains('active')) {
                skyshieldOverlay.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
});



// Button click effects
document.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add ripple effect styles dynamically
const style = document.createElement('style');
style.textContent = `
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: scale(0);
        animation: ripple-animation 0.6s linear;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    button {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(style);

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.hero-content > *').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// Add some interactive particle effects
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'fixed';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.background = '#0019FF';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.zIndex = '1';
    
    // Random position
    particle.style.left = Math.random() * window.innerWidth + 'px';
    particle.style.top = Math.random() * window.innerHeight + 'px';
    
    document.body.appendChild(particle);
    
    // Animate particle
    const animation = particle.animate([
        { opacity: 0, transform: 'translateY(0px)' },
        { opacity: 1, transform: 'translateY(-100px)' },
        { opacity: 0, transform: 'translateY(-200px)' }
    ], {
        duration: 3000,
        easing: 'ease-out'
    });
    
    animation.onfinish = () => {
        particle.remove();
    };
}

// Create particles periodically
setInterval(createParticle, 2000);

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
window.addEventListener('scroll', throttle(() => {
    // Any scroll-based animations can go here
}, 16)); // ~60fps

// How It Works Interactive Demo - Static Version
document.addEventListener('DOMContentLoaded', function() {
    const selectionCards = document.querySelectorAll('.how-it-works-section .selection-card');
    const mapDescription = document.getElementById('map-description');
    const alertTimeElement = document.getElementById('alert-time');

    // Step descriptions for each card
    const stepDescriptions = {
        1: "The Tahlus system determines if a 911 call warrants a drone response and sends a drone to the location in less than 3 minutes.",
        2: "Fully autonomous drone operations with advanced flight control systems and real-time decision making capabilities.",
        3: "Beyond visual line of sight operations with advanced navigation, obstacle avoidance, and safety protocols.",
        4: "Live HD video feed transmitted directly to emergency personnel and command centers in real-time.",
        5: "Automated drone swapping system for continuous operation with seamless battery and equipment management."
    };

    // Alert times for each step
    const alertTimes = {
        1: "10 SECONDS AGO",
        2: "15 SECONDS AGO", 
        3: "25 SECONDS AGO",
        4: "45 SECONDS AGO",
        5: "2 MINUTES AGO"
    };

    // Add click event listeners to selection cards
    selectionCards.forEach(card => {
        card.addEventListener('click', function() {
            // Remove active class from all cards
            selectionCards.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked card
            this.classList.add('active');
            
            // Get step number
            const stepNumber = this.getAttribute('data-step');
            
            // Debug logging
            console.log('Step clicked:', stepNumber);
            console.log('Card active:', this.classList.contains('active'));
            
            // Update description
            if (mapDescription && stepDescriptions[stepNumber]) {
                mapDescription.textContent = stepDescriptions[stepNumber];
            }

            // Update alert time
            if (alertTimeElement && alertTimes[stepNumber]) {
                alertTimeElement.textContent = alertTimes[stepNumber];
            }

            // Update map elements visibility based on step
            updateMapElements(stepNumber);
        });
    });

    // Function to update map elements visibility
    function updateMapElements(stepNumber) {
        // Get all map elements with data-step attributes
        const mapElements = document.querySelectorAll('.map-container [data-step]');
        
        mapElements.forEach(element => {
            const elementSteps = element.getAttribute('data-step').split(',');
            const shouldShow = elementSteps.includes(stepNumber);
            
            if (shouldShow) {
                element.style.opacity = '1';
                element.style.transform = 'scale(1)';
            } else {
                element.style.opacity = '0';
                element.style.transform = 'scale(0)';
            }
        });
    }

    // Initialize with step 1
    updateMapElements('1');
});

// About Skyshield Accordion Function
function toggleAccordion(id) {
    const content = document.getElementById(id + '-content');
    const button = content.previousElementSibling;
    const arrow = button.querySelector('.accordion-arrow');
    
    // Close all other accordions
    document.querySelectorAll('.accordion-content').forEach(item => {
        if (item !== content) {
            item.classList.remove('active');
            item.previousElementSibling.querySelector('.accordion-arrow').classList.remove('active');
        }
    });
    
    // Toggle current accordion
    content.classList.toggle('active');
    arrow.classList.toggle('active');
}

// Launch SkyShield Form Handling
document.addEventListener('DOMContentLoaded', function() {
    const launchForm = document.getElementById('launchForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    console.log('Form found:', launchForm);
    console.log('Confirmation message found:', confirmationMessage);
    
    if (launchForm) {
        launchForm.addEventListener('submit', function(e) {
            console.log('Form submitted!');
            e.preventDefault();
            e.stopPropagation();
            
            // Hide the form
            launchForm.style.display = 'none';
            
            // Show confirmation message
            if (confirmationMessage) {
                confirmationMessage.style.display = 'block';
                
                // Scroll to confirmation message
                confirmationMessage.scrollIntoView({ 
                    behavior: 'smooth',
                    block: 'center'
                });
            }
            
            return false;
        });
    }
});

// Reset form function
function resetForm() {
    const launchForm = document.getElementById('launchForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    if (launchForm && confirmationMessage) {
        // Reset form fields
        launchForm.reset();
        
        // Show form again
        launchForm.style.display = 'block';
        
        // Hide confirmation message
        confirmationMessage.style.display = 'none';
        
        // Scroll back to form
        launchForm.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Handle form submission (backup function)
function handleFormSubmit(event) {
    alert('Button clicked!'); // Test alert
    
    event.preventDefault();
    event.stopPropagation();
    
    console.log('Button clicked - handling form submission');
    
    const launchForm = document.getElementById('launchForm');
    const confirmationMessage = document.getElementById('confirmationMessage');
    
    console.log('Form element:', launchForm);
    console.log('Confirmation element:', confirmationMessage);
    
    if (launchForm) {
        // Hide the form
        launchForm.style.display = 'none';
        console.log('Form hidden');
    }
    
    if (confirmationMessage) {
        // Show confirmation message
        confirmationMessage.style.display = 'block';
        console.log('Confirmation shown');
        
        // Scroll to confirmation message
        confirmationMessage.scrollIntoView({ 
            behavior: 'smooth',
            block: 'center'
        });
    }
    
    return false;
}

// Show step content function
function showStep(stepNumber) {
    // Hide all content
    for (let i = 1; i <= 3; i++) {
        const content = document.getElementById(`content-${i}`);
        const navItem = document.getElementById(`step-nav-${i}`);
        const stepNumberElement = navItem.querySelector('.step-number');
        const stepTitle = navItem.querySelector('.step-title');
        
        content.style.display = 'none';
        navItem.style.borderLeft = '4px solid transparent';
        stepNumberElement.style.background = '#e5e7eb';
        stepNumberElement.style.color = '#6b7280';
        stepTitle.style.color = '#6b7280';
    }
    
    // Show selected content
    const selectedContent = document.getElementById(`content-${stepNumber}`);
    const selectedNavItem = document.getElementById(`step-nav-${stepNumber}`);
    const selectedStepNumber = selectedNavItem.querySelector('.step-number');
    const selectedStepTitle = selectedNavItem.querySelector('.step-title');
    
    selectedContent.style.display = 'block';
    selectedNavItem.style.borderLeft = '4px solid #0019FF';
    selectedStepNumber.style.background = 'linear-gradient(45deg, #0019FF, #000000)';
    selectedStepNumber.style.color = 'white';
    selectedStepTitle.style.color = '#0019FF';
}

// Initialize step 1 as active when page loads
document.addEventListener('DOMContentLoaded', function() {
    showStep(1);
});