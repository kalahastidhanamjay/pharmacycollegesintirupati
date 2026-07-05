/**
 * Pharmacy Colleges in Tirupati - Main Script
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // --- Data ---
    const colleges = [
        {
            id: 0,
            name: "Krishna Teja Pharmacy College",
            university: "JNTUA",
            address: "Tirupati",
            mapLink: "https://www.google.com/maps/search/Krishna+Teja+Pharmacy+College+Tirupati",
            courses: ["B.Pharm", "Pharm.D", "M.Pharm"],
            seatsTotal: 100,
            seatsAvailable: 20,
            fees: "₹45,000",
            naac: "A",
            status: "Available",
            image: "assets/images/krishna-teja-pharmacy-college.webp"
        },
        {
            id: 1,
            name: "Sri Padmavathi School of Pharmacy",
            university: "JNTUA",
            address: "Tiruchanoor, Tirupati",
            mapLink: "https://www.google.com/maps/search/Sri+Padmavathi+School+of+Pharmacy,+Tirupati",
            courses: ["B.Pharm", "Pharm.D", "M.Pharm"],
            seatsTotal: 100,
            seatsAvailable: 15,
            fees: "₹45,000",
            naac: "A",
            status: "Available",
            image: "assets/images/sri_padmavathi_school_of_pharmacy.avif"
        },
        {
            id: 2,
            name: "Seven Hills College of Pharmacy",
            university: "JNTUA",
            address: "Venkatramapuram, Tirupati",
            mapLink: "https://www.google.com/maps/search/Seven+Hills+College+of+Pharmacy,+Tirupati",
            courses: ["B.Pharm", "M.Pharm"],
            seatsTotal: 100,
            seatsAvailable: 5,
            fees: "₹40,000",
            naac: "B++",
            status: "Limited",
            image: "assets/images/Seven-Hills-College-of-Pharmacy.jpg"
        },
        {
            id: 3,
            name: "Sri Venkateswara College of Pharmacy",
            university: "SVU",
            address: "RVS Nagar, Chittoor (Near TPT)",
            mapLink: "https://www.google.com/maps/search/Sri+Venkateswara+College+of+Pharmacy+RVS+Nagar+Chittoor",
            courses: ["B.Pharm", "Pharm.D", "M.Pharm"],
            seatsTotal: 120,
            seatsAvailable: 0,
            fees: "₹50,000",
            naac: "A+",
            status: "Full",
            image: "assets/images/Sri_Venkateswara_Colleg_ of_Pharmacy.jpg"
        },
        {
            id: 4,
            name: "Sree Vidyanikethan College of Pharmacy",
            university: "JNTUA",
            address: "A.Rangampet, Tirupati",
            mapLink: "https://maps.app.goo.gl/keHUZKp6D4gSTxD99",
            courses: ["B.Pharm", "Pharm.D", "M.Pharm", "Ph.D"],
            seatsTotal: 100,
            seatsAvailable: 25,
            fees: "₹65,000",
            naac: "A+",
            status: "Available",
            image: "assets/images/vidhyanikethan.webp"
        },
        {
            id: 6,
            name: "Annamacharya College of Pharmacy",
            university: "JNTUA",
            address: "Rajampet (Near Tirupati)",
            mapLink: "https://www.google.com/maps/search/?api=1&query=Annamacharya+College+of+Pharmacy+Rajampet",
            courses: ["B.Pharm", "Pharm.D", "M.Pharm"],
            seatsTotal: 100,
            seatsAvailable: 40,
            fees: "₹42,000",
            naac: "A",
            status: "Available",
            image: "assets/images/annamacharya.webp"
        }
    ];

    // --- Loading Screen ---
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 800); // simulate loading


    // --- Render Functions ---
    const collegeGrid = document.getElementById('collegeGrid');
    const comparisonBody = document.getElementById('comparisonBody');

    function getStatusClass(status) {
        if (status === 'Available') return 'status-available';
        if (status === 'Limited') return 'status-limited';
        return 'status-full';
    }

    function renderColleges(data) {
        collegeGrid.innerHTML = '';
        if(data.length === 0) {
            collegeGrid.innerHTML = '<p style="grid-column: 1/-1; text-align:center;">No colleges found matching your criteria.</p>';
            return;
        }

        data.forEach(college => {
            const card = document.createElement('div');
            card.className = 'college-card fade-in appear';
            
            card.innerHTML = `
                <div class="card-img-wrapper">
                    <span class="status-badge card-status ${getStatusClass(college.status)}">${college.status}</span>
                    <img src="${college.image}" alt="${college.name}" loading="lazy">
                </div>
                <div class="card-body">
                    <h3 class="card-title">${college.name}</h3>
                    <p class="card-university">Affiliated to: ${college.university} | NAAC: ${college.naac}</p>
                    
                    <div class="card-details">
                        <div class="detail-item">
                            <span class="detail-label">Courses</span>
                            <span class="detail-value">${college.courses.join(', ')}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Available Seats</span>
                            <span class="detail-value">${college.seatsAvailable} / ${college.seatsTotal}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Fees / Year</span>
                            <span class="detail-value">${college.fees}</span>
                        </div>
                        <div class="detail-item">
                            <span class="detail-label">Location</span>
                            <span class="detail-value" style="font-size: 0.8rem">
                                ${college.mapLink 
                                    ? `<a href="${college.mapLink}" target="_blank" rel="noopener noreferrer" style="color: var(--primary); text-decoration: underline;">${college.address}</a>` 
                                    : college.address}
                            </span>
                        </div>
                    </div>
                    
                    <div class="card-footer">
                        ${college.mapLink 
                            ? `<a href="${college.mapLink}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-block" style="text-decoration:none;">See in Maps</a>`
                            : `<button class="btn btn-outline btn-block" disabled>No Map Link</button>`}
                        <button class="btn btn-primary btn-block">Apply Now</button>
                    </div>
                </div>
            `;
            collegeGrid.appendChild(card);
        });
    }

    function renderTable(data) {
        comparisonBody.innerHTML = '';
        data.forEach(college => {
            const tr = document.createElement('tr');
            
            // Randomize features for demo
            const hasHostel = Math.random() > 0.3 ? '✅' : '❌';
            const hasTransport = Math.random() > 0.1 ? '✅' : '❌';
            const hasPlacement = Math.random() > 0.2 ? '✅' : '❌';

            tr.innerHTML = `
                <td><strong>${college.name}</strong></td>
                <td>${college.courses.join(', ')}</td>
                <td>${college.seatsAvailable}</td>
                <td>${college.fees}</td>
                <td>${hasHostel}</td>
                <td>${hasTransport}</td>
                <td>${hasPlacement}</td>
                <td><span class="status-badge ${getStatusClass(college.status)}">${college.status}</span></td>
            `;
            comparisonBody.appendChild(tr);
        });
    }

    // Initial Render
    renderColleges(colleges);
    renderTable(colleges);


    // --- Dark Mode Toggle ---
    const themeToggle = document.getElementById('themeToggle');
    
    // Check saved preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });


    // --- Mobile Menu Toggle ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });


    // --- Sticky Navbar & Scroll Progress ---
    const navbar = document.querySelector('.navbar');
    const scrollProgress = document.getElementById('scrollProgress');
    const backToTop = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        // Sticky Nav
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Progress
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";

        // Back to Top Button
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    });

    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });


    // --- Scroll Animations (Fade-in) ---
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const appearOnScroll = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('appear');
            observer.unobserve(entry.target);
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });


    // --- Animated Counters ---
    const counters = document.querySelectorAll('.counter');
    let counted = false;

    const counterObserver = new IntersectionObserver((entries, observer) => {
        const [entry] = entries;
        if(entry.isIntersecting && !counted) {
            counted = true;
            counters.forEach(counter => {
                const target = +counter.getAttribute('data-target');
                const duration = 2000; // ms
                const increment = target / (duration / 16); // 60fps
                
                let current = 0;
                
                const updateCounter = () => {
                    current += increment;
                    if(current < target) {
                        counter.innerText = Math.ceil(current);
                        requestAnimationFrame(updateCounter);
                    } else {
                        counter.innerText = target;
                    }
                };
                
                updateCounter();
            });
        }
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.statistics');
    if(statsSection) counterObserver.observe(statsSection);


    // --- FAQ Accordion ---
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const btn = item.querySelector('.faq-question');
        const answer = item.querySelector('.faq-answer');
        
        btn.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all
            faqItems.forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-answer').style.maxHeight = null;
            });

            // Open clicked if it wasn't active
            if (!isActive) {
                item.classList.add('active');
                answer.style.maxHeight = answer.scrollHeight + "px";
            }
        });
    });


    // --- Contact Form Validation ---
    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if(contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // Basic validation is handled by HTML5 attributes
            // Simulate sending
            const btn = contactForm.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            
            btn.innerText = 'Sending...';
            btn.disabled = true;

            setTimeout(() => {
                btn.innerText = originalText;
                btn.disabled = false;
                
                formMessage.className = 'form-message success';
                formMessage.innerText = 'Thank you! Your message has been sent successfully. We will get back to you soon.';
                
                contactForm.reset();
                
                // Hide message after 5 seconds
                setTimeout(() => {
                    formMessage.style.display = 'none';
                    formMessage.className = 'form-message';
                }, 5000);
                
            }, 1500);
        });
    }
});
