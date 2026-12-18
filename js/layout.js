/* Shared header/footer — edit navigation here once, all pages update.
   হেডার/ফুটার এখানে একবার বদলালেই সব পেজে আপডেট হবে। */
(function () {
  var page = location.pathname.split("/").pop() || "index.html";
  function active(p) { return page === p ? ' class="active-link"' : ""; }
  document.getElementById("siteHeader").innerHTML =
    '<header class="header">' +
    '<a class="logo" href="index.html" aria-label="Cyber Infinity home">' +
    '<span class="logo-mark">∞</span><span class="logo-text">CYBER <strong>INFINITY</strong></span></a>' +
    '<nav class="nav" id="nav">' +
    '<a href="index.html"' + active("index.html") + ' data-en="Home" data-bn="হোম">Home</a>' +
    '<a href="services.html"' + active("services.html") + ' data-en="Services" data-bn="সার্ভিস">Services</a>' +
    '<a href="about.html"' + active("about.html") + ' data-en="About" data-bn="সম্পর্কে">About</a>' +
    '<a href="contact.html"' + active("contact.html") + ' data-en="Contact" data-bn="যোগাযোগ">Contact</a>' +
    "</nav>" +
    '<div class="header-actions">' +
    '<button id="langToggle" class="lang-btn" aria-label="Switch language">বাংলা</button>' +
    '<a class="btn btn-primary btn-sm" data-wa href="#" target="_blank" rel="noopener" data-en="WhatsApp Us" data-bn="WhatsApp করুন">WhatsApp Us</a>' +
    '<button id="menuBtn" class="menu-btn" aria-label="Menu">☰</button>' +
    "</div></header>";

  document.getElementById("siteFooter").innerHTML =
    '<footer class="footer">' +
    '<div class="logo"><span class="logo-mark">∞</span><span class="logo-text">CYBER <strong>INFINITY</strong></span></div>' +
    '<p data-en="Social media security, recovery and digital growth — done legitimately." ' +
    'data-bn="সোশ্যাল মিডিয়া সিকিউরিটি, রিকভারি ও ডিজিটাল গ্রোথ — বৈধভাবে।">' +
    "Social media security, recovery and digital growth — done legitimately.</p>" +
    '<p class="footer-small">© <span id="year"></span> Cyber Infinity • Atikul Islam Rabbi • ' +
    '<a href="services.html" data-en="Services" data-bn="সার্ভিস">Services</a> • ' +
    '<a href="about.html" data-en="About" data-bn="সম্পর্কে">About</a> • ' +
    '<a href="contact.html" data-en="Contact" data-bn="যোগাযোগ">Contact</a> • ' +
    '<a data-link="portfolio" href="#" target="_blank" rel="noopener">Portfolio</a> • ' +
    '<a data-link="upwork" href="#" target="_blank" rel="noopener">Upwork</a> • ' +
    '<a data-link="linkedin" href="#" target="_blank" rel="noopener">LinkedIn</a></p>' +
    '<p class="footer-small" data-en="Cyber Infinity is an independent service provider and is not affiliated with Meta, Facebook, Instagram, TikTok, LinkedIn or WhatsApp." ' +
    'data-bn="Cyber Infinity একটি স্বতন্ত্র সেবা প্রদানকারী এবং Meta, Facebook, Instagram, TikTok, LinkedIn বা WhatsApp-এর সঙ্গে সম্পৃক্ত নয়।">' +
    "Cyber Infinity is an independent service provider and is not affiliated with Meta, Facebook, Instagram, TikTok, LinkedIn or WhatsApp.</p>" +
    "</footer>" +
    '<a class="wa-float" data-wa href="#" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">💬</a>';
})();
