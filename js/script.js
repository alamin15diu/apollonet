// HERO SLIDER
let heroSlides = document.querySelectorAll(".hero-slider .slide");
let currentSlide = 0;
setInterval(()=>{
  heroSlides.forEach(s=>s.classList.remove("active"));
  heroSlides[currentSlide].classList.add("active");
  currentSlide=(currentSlide+1)%heroSlides.length;
},4000);

// ABOUT SLIDER
let aboutSlides = document.querySelectorAll(".about-slide");
let aboutIndex=0;
setInterval(()=>{
  aboutSlides.forEach(s=>s.classList.remove("active"));
  aboutSlides[aboutIndex].classList.add("active");
  aboutIndex = (aboutIndex+1)%aboutSlides.length;
},3500);

// DYNAMIC MENU HIGHLIGHT
document.querySelectorAll(".navbar a").forEach(a=>{
  a.addEventListener("click", e=>{
    document.querySelectorAll(".navbar a").forEach(el=>el.classList.remove("active"))
    e.target.classList.add("active")
  })
})

// SCROLL ANIMATION
const faders = document.querySelectorAll('.fade-up');
const appearOptions = {threshold:0.1};
const appearOnScroll = new IntersectionObserver(function(entries, observer){
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);
faders.forEach(fader=>{appearOnScroll.observe(fader)});

// MULTI-LANGUAGE
const langData = {
  bn: { nav_home:"হোম", nav_services:"সেবা", nav_packages:"প্যাকেজ", nav_coverage:"কভারেজ", nav_about:"আমাদের সম্পর্কে", nav_contact:"যোগাযোগ",
        hero_title:"দ্রুত এবং নির্ভরযোগ্য ইন্টারনেট সেবা", hero_text:"উচ্চ গতির ব্রডব্যান্ড এবং কর্পোরেট সংযোগ সমাধান",
        about_title:"আমাদের সম্পর্কে", about_text:"FnF নেটওয়ার্ক একটি পেশাদার ইন্টারনেট সেবা প্রদানকারী...",
        services_title:"আমাদের সেবা", service1:"ব্রডব্যান্ড ইন্টারনেট", service1_desc:"হোম ব্যবহারকারীদের জন্য উচ্চ গতির ফাইবার ইন্টারনেট।",
        service2:"কর্পোরেট ইন্টারনেট", service2_desc:"SLAs সহ নির্ভরযোগ্য ব্যবসায়িক সংযোগ।",
        service3:"ডেডিকেটেড ইন্টারনেট", service3_desc:"উদ্যোগগুলির জন্য নিশ্চিত ব্যান্ডউইথ।",
        service4:"LAN / WAN সমাধান", service4_desc:"নেটওয়ার্ক ডিজাইন, স্থাপন, এবং সমর্থন।",
        service5:"নিরাপত্তা এবং CCTV", service5_desc:"IP নজরদারি এবং নেটওয়ার্ক নিরাপত্তা সমাধান।",
        service6:"ISP বিলিং সমর্থন", service6_desc:"অনলাইন পেমেন্ট এবং বিলিং ম্যানেজমেন্ট।",
        packages_title:"আমাদের প্যাকেজ", coverage_title:"কভারেজ এলাকা", coverage_text:"FnF নেটওয়ার্ক বাংলাদেশে নির্বাচিত অঞ্চলে উচ্চ গতির ফাইবার ইন্টারনেট প্রদান করে।",
        contact_title:"যোগাযোগ করুন"
      },
  en:{}
};

document.getElementById("en-btn").addEventListener("click",()=>{
  document.querySelectorAll("[data-key]").forEach(el=>{
    const key = el.getAttribute("data-key");
    el.innerText = langData.en[key] || el.innerText;
  });
  document.getElementById("en-btn").classList.add("active");
  document.getElementById("bn-btn").classList.remove("active");
});

document.getElementById("bn-btn").addEventListener("click",()=>{
  document.querySelectorAll("[data-key]").forEach(el=>{
    const key = el.getAttribute("data-key");
    el.innerText = langData.bn[key] || el.innerText;
  });
  document.getElementById("bn-btn").classList.add("active");
  document.getElementById("en-btn").classList.remove("active");
});

function toggleMenu() {
  document.getElementById("navLinks").classList.toggle("show");
}
