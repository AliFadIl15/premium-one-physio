/**
 * Premium One Physiotherapy Center
 * Main JavaScript: assets/js/main.js
 * Handles: Language toggle, content rendering, mobile menu, scroll effects
 */

// Content Data (Normally loaded from /data/content.json)
// Embedded here for single-file deployment simplicity
const contentData = {
    en: {
        meta_title: "Premium One Physiotherapy Center | New Cairo",
        meta_description: "Expert physiotherapy services in New Cairo. Advanced techniques, personalized care, and specialized doctors. Book your appointment today.",
        logo_sub: "Physiotherapy Center",
        call_now: "Call Now",
        book_now: "Book Now",
        nav_services: "Services",
        nav_doctors: "Our Doctors",
        nav_reviews: "Reviews",
        nav_contact: "Contact",
        hero_title: "Premium Care for Your Recovery",
        hero_pretitle: "Welcome to Premium One",
        hero_title: "Healing happens with human connection",
        hero_subtitle: "Expert physiotherapy that listens first, treats second. Personalized recovery plans from Cairo's most dedicated specialists.",
        book_whatsapp: "Book via WhatsApp",
        call_us: "Call Us",
        trust_plan: "Personalized Plan",
        trust_team: "Specialized Team",
        trust_modern: "Modern Techniques",
        trust_follow: "Continuous Follow-up",
        services_tag: "Our Services",
        services_title: "Comprehensive Physiotherapy Care",
        doctors_tag: "Expert Team",
        doctors_title: "Our Specialists",
        reviews_tag: "Testimonials",
        reviews_title: "What Our Patients Say",
        reviews_placeholder: "Google Reviews Widget Placeholder",
        reviews_instruction: "Paste your Trustindex/Elfsight/SociableKIT widget code here",
        view_google: "View on Google Maps",
        contact_tag: "Visit Us",
        contact_title: "Get in Touch",
        address_label: "Address",
        address_value: "Next To Banque, M1-20, Agora Mall, El Nasr, Misr Club Road (New Cairo / El Tagamoa)",
        phone_label: "Phone",
        whatsapp_label: "WhatsApp",
        book_appointment: "Book Appointment",
        accessibility_title: "Accessibility",
        accessibility_parking: "Wheelchair-accessible car park",
        accessibility_entrance: "Wheelchair-accessible entrance",
        accessibility_seating: "Wheelchair-accessible seating",
        accessibility_toilet: "Wheelchair-accessible toilet",
        footer_tagline: "Your health, our priority",
        rights: "All rights reserved",
        services: [
            {
                icon: "fa-bone",
                title: "Orthopedic Physiotherapy",
                description: "Treatment for fractures, joint replacements, and musculoskeletal conditions"
            },
            {
                icon: "fa-running",
                title: "Sports Rehabilitation",
                description: "Recovery from sports injuries and performance enhancement programs"
            },
            {
                icon: "fa-brain",
                title: "Neurological Physio",
                description: "Specialized care for stroke, Parkinson's, and neurological conditions"
            },
            {
                icon: "fa-baby",
                title: "Pediatric Physiotherapy",
                description: "Developmental support and treatment for children"
            },
            {
                icon: "fa-heartbeat",
                title: "Cardiopulmonary Rehab",
                description: "Recovery programs for heart and lung conditions"
            },
            {
                icon: "fa-spa",
                title: "Acupuncture Therapy",
                description: "Traditional Chinese medicine for pain relief and wellness"
            },
            {
                icon: "fa-hand-holding-medical",
                title: "Manual Therapy",
                description: "Hands-on techniques for joint mobilization and soft tissue work"
            },
            {
                icon: "fa-sun",
                title: "Laser Therapy",
                description: "Advanced therapeutic laser for orthopedic conditions"
            }
        ],
        doctors: [
            {
                name: "Dr. Hagar Ayman",
                title: "Acupuncture practitioner",
                initials: "HA",
                credentials: ["OMTC, UK"]
            },
            {
                name: "Dr. Mai Orban",
                title: "Certified dry needling practitioner",
                initials: "MO",
                credentials: ["Diploma in therapeutic laser in orthopedic cases"]
            },
            {
                name: "Dr. Mahmoud Gaber",
                title: "PhD in physical therapy, Cairo University",
                initials: "MG",
                credentials: ["Lecturer (May University)", "Specialist in BFR"]
            },
            {
                name: "Dr. Hossam Al Hashmi",
                title: "Specialized in spine manual therapy",
                initials: "HH",
                credentials: ["CMT by OMTA UK", "Diploma in therapeutic laser in orthopedic cases"]
            },
            {
                name: "Dr. Caroline Kamel",
                title: "Physical therapy specialist",
                initials: "CK",
                credentials: ["Dpt orthopedic, Cairo University", "12 years practice in manual therapy"]
            },
            {
                name: "Dr. Sara Adel",
                title: "Spine rehabilitation specialist",
                initials: "SA",
                credentials: ["CMT by OMTA UK"]
            },
            {
                name: "Dr. Randa Magdy",
                title: "PhD candidate of musculoskeletal disorders",
                initials: "RM",
                credentials: ["Cairo University", "CMT by OMTA UK"]
            },
            {
                name: "Dr. Amin Al-Rashidy",
                title: "Head of PT dept at Sheikh Zayed Al Nahyan Hospital",
                initials: "AR",
                credentials: ["MSc, Cairo University", "Dpt orthopedic, Cairo University", "Specialized in Acupuncture", "Sports injury rehabilitation specialist"]
            }
        ]
    },
    ar: {
        meta_title: "بريميوم وان للعلاج الطبيعي | القاهرة الجديدة",
        meta_description: "خدمات علاج طبيعي متخصصة في القاهرة الجديدة. تقنيات متقدمة، رعاية شخصية، وأطباء متخصصون. احجز موعدك اليوم.",
        logo_sub: "مركز العلاج الطبيعي",
        call_now: "اتصل الآن",
        book_now: "احجز الآن",
        nav_services: "خدماتنا",
        nav_doctors: "فريقنا",
        nav_reviews: "آراء المرضى",
        nav_contact: "تواصل معنا",
        hero_title: "رعاية متميزة لتعافيك",
        hero_pretitle: "مرحباً بكم في بريميوم وان",
        hero_title: "الشفاء يأتي من التواصل الإنساني",
        hero_subtitle: "علاج طبيعي خبير يستمع أولاً، ثم يعالج. خطط تعافٍ شخصية من أكثر أخصائيي القاهرة تفانياً.",
        book_whatsapp: "احجز عبر واتساب",
        call_us: "اتصل بنا",
        trust_plan: "خطة علاجية شخصية",
        trust_team: "فريق متخصص",
        trust_modern: "تقنيات حديثة",
        trust_follow: "متابعة مستمرة",
        services_tag: "خدماتنا",
        services_title: "رعاية علاج طبيعي شاملة",
        doctors_tag: "فريق الخبراء",
        doctors_title: "أطباؤنا المتخصصون",
        reviews_tag: "شهادات المرضى",
        reviews_title: "ماذا يقول مرضانا",
        reviews_placeholder: "مكان ودجت تقييمات جوجل",
        reviews_instruction: "الصق كود ودجت Trustindex/Elfsight/SociableKIT هنا",
        view_google: "عرض على خرائط جوجل",
        contact_tag: "زورنا",
        contact_title: "تواصل معنا",
        address_label: "العنوان",
        address_value: "بجوار بنك، M1-20، مول أجورا، النصر، طريق نادي مصر (القاهرة الجديدة / التجمع)",
        phone_label: "الهاتف",
        whatsapp_label: "واتساب",
        book_appointment: "احجز موعد",
        book_appointment: "احجز موعد",
        accessibility_title: "إمكانية الوصول",
        accessibility_parking: "موقف سيارات مناسب للكراسي المتحركة",
        accessibility_entrance: "مدخل مناسب للكراسي المتحركة",
        accessibility_seating: "أماكن جلوس مناسبة للكراسي المتحركة",
        accessibility_toilet: "دورة مياه مناسبة للكراسي المتحركة",
        footer_tagline: "صحتك، أولويتنا",
        footer_tagline: "صحتك، أولويتنا",
        rights: "جميع الحقوق محفوظة",
        services: [
            {
                icon: "fa-bone",
                title: "العلاج الطبيعي العظمي",
                description: "علاج الكسور، زراعة المفاصل، وحالات الجهاز العضلي الهيكلي"
            },
            {
                icon: "fa-running",
                title: "إعادة التأهيل الرياضي",
                description: "التعافي من الإصابات الرياضية وبرامج تحسين الأداء"
            },
            {
                icon: "fa-brain",
                title: "العلاج الطبيعي العصبي",
                description: "رعاية متخصصة للسكتة الدماغية، باركنسون، والحالات العصبية"
            },
            {
                icon: "fa-baby",
                title: "العلاج الطبيعي للأطفال",
                description: "الدعم التنموي والعلاج للأطفال"
            },
            {
                icon: "fa-heartbeat",
                title: "تأهيل القلب والرئة",
                description: "برامج التعافي لحالات القلب والرئة"
            },
            {
                icon: "fa-spa",
                title: "علاج الإبر الصينية",
                description: "الطب الصيني التقليدي لتخفيف الألم والعافية"
            },
            {
                icon: "fa-hand-holding-medical",
                title: "العلاج اليدوي",
                description: "تقنيات يدوية لتحريك المفاصل والعمل على الأنسجة الرخوة"
            },
            {
                icon: "fa-sun",
                title: "العلاج بالليزر",
                description: "ليزر علاجي متقدم للحالات العظمية"
            }
        ],
        doctors: [
            {
                name: "د. هاجر أيمن",
                title: "ممارس علاج بالإبر",
                initials: "هـ أ",
                credentials: ["OMTC, UK"]
            },
            {
                name: "د. مي أوربان",
                title: "ممارسة معتمدة للإبر الجافة",
                initials: "م أ",
                credentials: ["دبلومة الليزر العلاجي في الحالات العظمية"]
            },
            {
                name: "د. محمود جابر",
                title: "دكتوراه في العلاج الطبيعي، جامعة القاهرة",
                initials: "م ج",
                credentials: ["محاضر (جامعة ماي)", "متخصص في BFR"]
            },
            {
                name: "د. حسام الهاشمي",
                title: "متخصص في العلاج اليدوي للعمود الفقري",
                initials: "ح هـ",
                credentials: ["CMT by OMTA UK", "دبلومة الليزر العلاجي في الحالات العظمية"]
            },
            {
                name: "د. كارولين كامل",
                title: "أخصائية علاج طبيعي",
                initials: "ك ك",
                credentials: ["Dpt orthopedic, جامعة القاهرة", "12 عاماً ممارسة في العلاج اليدوي"]
            },
            {
                name: "د. سارة عادل",
                title: "أخصائية إعادة تأهيل العمود الفقري",
                initials: "س ع",
                credentials: ["CMT by OMTA UK"]
            },
            {
                name: "د. رندة مجدي",
                title: "طالبة دكتوراه في اضطرابات العضلات والعظام",
                initials: "ر م",
                credentials: ["جامعة القاهرة", "CMT by OMTA UK"]
            },
            {
                name: "د. أمين الرشيدي",
                title: "رئيس قسم العلاج الطبيعي بمستشفى الشيخ زايد آل نهيان",
                initials: "أ ر",
                credentials: ["ماجستير، جامعة القاهرة", "Dpt orthopedic, جامعة القاهرة", "متخصص في العلاج بالإبر", "أخصائي إعادة تأهيل الإصابات الرياضية"]
            }
        ]
    }
};

// Configuration
const CONFIG = {
    whatsappNumber: "201016518688",
    whatsappMessage: "Hi Premium One, I want to book a physiotherapy appointment",
    defaultLang: "en",
    storageKey: "premiumone_lang"
};

// State
let currentLang = localStorage.getItem(CONFIG.storageKey) || CONFIG.defaultLang;

// DOM Elements
const elements = {
    html: document.documentElement,
    langToggle: document.getElementById("lang-toggle"),
    mobileToggle: document.getElementById("mobile-toggle"),
    mobileClose: document.getElementById("mobile-close"),
    mobileMenu: document.getElementById("mobile-menu"),
    header: document.getElementById("header"),
    servicesGrid: document.getElementById("services-grid"),
    doctorsGrid: document.getElementById("doctors-grid"),
    pageTitle: document.getElementById("page-title")
};

// Initialize
function init() {
    setupEventListeners();
    setLanguage(currentLang);
    renderContent();
    setupScrollEffects();
}

// Event Listeners
function setupEventListeners() {
    // Language toggle
    elements.langToggle.addEventListener("click", toggleLanguage);
    
    // Mobile menu
    elements.mobileToggle.addEventListener("click", openMobileMenu);
    elements.mobileClose.addEventListener("click", closeMobileMenu);
    
    // Close mobile menu on link click
    document.querySelectorAll(".mobile-menu__link").forEach(link => {
        link.addEventListener("click", closeMobileMenu);
    });
    
    // Close mobile menu on outside click
    document.addEventListener("click", (e) => {
        if (elements.mobileMenu.classList.contains("mobile-menu--open") && 
            !elements.mobileMenu.contains(e.target) && 
            !elements.mobileToggle.contains(e.target)) {
            closeMobileMenu();
        }
    });
}

// Language Functions
function toggleLanguage() {
    const newLang = currentLang === "en" ? "ar" : "en";
    setLanguage(newLang);
}

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem(CONFIG.storageKey, lang);
    
    // Update HTML attributes
    elements.html.lang = lang;
    elements.html.dir = lang === "ar" ? "rtl" : "ltr";
    
    // Update toggle button
    const toggleText = elements.langToggle.querySelector(".lang-toggle__text");
    toggleText.textContent = lang === "en" ? "العربية" : "English";
    
    // Update meta tags
    updateMetaTags(lang);
    
    // Update static content
    updateStaticContent(lang);
    
    // Re-render dynamic content
    renderServices(lang);
    renderDoctors(lang);
}

function updateMetaTags(lang) {
    const content = contentData[lang];
    elements.pageTitle.textContent = content.meta_title;
    document.querySelector('meta[name="description"]').content = content.meta_description;
}

function updateStaticContent(lang) {
    const content = contentData[lang];
    
    // Update all elements with data-i18n attribute
    document.querySelectorAll("[data-i18n]").forEach(el => {
        const key = el.getAttribute("data-i18n");
        if (content[key]) {
            el.textContent = content[key];
        }
    });
}

// Rendering Functions
function renderContent() {
    renderServices(currentLang);
    renderDoctors(currentLang);
}

function renderServices(lang) {
    const services = contentData[lang].services;
    
    elements.servicesGrid.innerHTML = services.map(service => `
        <div class="service-card">
            <div class="service-card__icon">
                <i class="fas ${service.icon}"></i>
            </div>
            <h3>${service.title}</h3>
            <p>${service.description}</p>
        </div>
    `).join("");
}

function renderDoctors(lang) {
    const doctors = contentData[lang].doctors;

    const imageList = [
        "assets/img/doctors/dr-hagar.jpg",
        "assets/img/doctors/dr-mai.jpg",
        "assets/img/doctors/dr-mahmoud.jpg",
        "assets/img/doctors/dr-hossam.jpg",
        "assets/img/doctors/dr-caroline.jpg",
        "assets/img/doctors/dr-sara.jpg",
        "assets/img/doctors/dr-randa.jpg",
        "assets/img/doctors/dr-amin.jpg"
    ];

    if (!elements.doctorsGrid) return;

    elements.doctorsGrid.innerHTML = doctors.map((doctor, index) => `
        <div class="doctor-card doctor-card--with-photo">
            <div class="doctor-card__photo-wrap">
                <img class="doctor-card__photo-img" src="${imageList[index]}" alt="${doctor.name}" loading="lazy">
            </div>

            <div class="doctor-card__info">
                <h3>${doctor.name}</h3>
                <div class="doctor-card__title">${doctor.title}</div>
                <ul class="doctor-card__creds">
                    ${doctor.credentials.map(cred => `<li>${cred}</li>`).join("")}
                </ul>
            </div>
        </div>
    `).join("");
}

// Mobile Menu Functions
function openMobileMenu() {
    elements.mobileMenu.classList.add("mobile-menu--open");
    document.body.style.overflow = "hidden";
}

function closeMobileMenu() {
    elements.mobileMenu.classList.remove("mobile-menu--open");
    document.body.style.overflow = "";
}

// Scroll Effects
function setupScrollEffects() {
    // Header shadow on scroll
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            elements.header.classList.add("header--scrolled");
        } else {
            elements.header.classList.remove("header--scrolled");
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });
}

// WhatsApp Link Generator (Utility)
function generateWhatsAppLink(number, message) {
    const encodedMessage = encodeURIComponent(message);
    return `https://wa.me/${number}?text=${encodedMessage}`;
}

// Initialize when DOM is ready
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
} else {
    init();
}

// Expose utilities for global access
window.PremiumOne = {
    setLanguage,
    generateWhatsAppLink,
    config: CONFIG
};