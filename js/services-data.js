/* ============================================================
   Cyber Infinity — Services Data
   ------------------------------------------------------------
   HOW TO ADD A NEW SERVICE / নতুন সার্ভিস যোগ করার নিয়ম:
   1. Copy one whole block below, from { to },
   2. Paste it before the closing ];  (keep the comma)
   3. Change icon, category, title, description.
   4. Save the file. Done — the website updates automatically.
   বিস্তারিত নির্দেশনা README.md ফাইলে আছে।

   Categories / ক্যাটাগরি: recovery | growth | security | creative
   ============================================================ */

const SITE_CONFIG = {
  // ✏️ Change phone / email here — পুরো ওয়েবসাইটে আপডেট হয়ে যাবে
  whatsapp: "8801300228105",
  email: "help.atikulislam@gmail.com",
  portfolio: "https://atikulislam.me",
  upwork: "https://www.upwork.com/freelancers/~0176d6fb5eb6536095",
  linkedin: "https://www.linkedin.com/in/atikul-islam-rabbi-275975386/"
};

const SERVICES = [
  {
    icon: "🛡️",
    category: "recovery",
    title: { en: "Facebook & Instagram Account Recovery", bn: "Facebook ও Instagram অ্যাকাউন্ট রিকভারি" },
    desc: {
      en: "Legitimate recovery support for hacked, disabled, restricted or locked accounts through official channels.",
      bn: "হ্যাক, ডিজেবল, রেস্ট্রিক্টেড বা লক হওয়া অ্যাকাউন্টের জন্য অফিসিয়াল চ্যানেলে বৈধ রিকভারি সাপোর্ট।"
    }
  },
  {
    icon: "💼",
    category: "recovery",
    title: { en: "Business Manager & Ad Account Recovery", bn: "Business Manager ও Ad Account রিকভারি" },
    desc: {
      en: "Restore compromised admin access, Business Manager assets and restricted ad accounts safely.",
      bn: "কম্প্রোমাইজড অ্যাডমিন অ্যাক্সেস, Business Manager অ্যাসেট ও রেস্ট্রিক্টেড ad account নিরাপদে ফিরিয়ে আনা।"
    }
  },
  {
    icon: "✅",
    category: "recovery",
    title: { en: "Page & Profile Verification Support", bn: "Page ও Profile ভেরিফিকেশন সাপোর্ট" },
    desc: {
      en: "Guidance and preparation for Meta verification and Business Verification through official processes.",
      bn: "অফিসিয়াল প্রসেসে Meta ভেরিফিকেশন ও Business Verification-এর জন্য গাইডলাইন ও প্রস্তুতি।"
    }
  },
  {
    icon: "📱",
    category: "recovery",
    title: { en: "TikTok, LinkedIn & WhatsApp Recovery", bn: "TikTok, LinkedIn ও WhatsApp রিকভারি" },
    desc: {
      en: "Account recovery and verification support for TikTok, LinkedIn and WhatsApp Business.",
      bn: "TikTok, LinkedIn ও WhatsApp Business অ্যাকাউন্ট রিকভারি ও ভেরিফিকেশন সাপোর্ট।"
    }
  },
  {
    icon: "🔒",
    category: "security",
    title: { en: "Page Protection & Security Setup", bn: "Page প্রোটেকশন ও সিকিউরিটি সেটআপ" },
    desc: {
      en: "Two-factor authentication, admin role audit, backup access and security hardening for your assets.",
      bn: "Two-factor authentication, অ্যাডমিন রোল অডিট, ব্যাকআপ অ্যাক্সেস ও সিকিউরিটি শক্ত করা।"
    }
  },
  {
    icon: "🚨",
    category: "security",
    title: { en: "Cyber Security & Emergency Support", bn: "সাইবার সিকিউরিটি ও জরুরি সাপোর্ট" },
    desc: {
      en: "Fast, policy-compliant help when your account or page is under attack or suddenly restricted.",
      bn: "অ্যাকাউন্ট বা পেজ আক্রমণের শিকার হলে বা হঠাৎ রেস্ট্রিক্ট হলে দ্রুত, নীতিমালা-সম্মত সাহায্য।"
    }
  },
  {
    icon: "🧹",
    category: "security",
    title: { en: "Content & Impersonation Removal Support", bn: "কনটেন্ট ও ভুয়া অ্যাকাউন্ট রিমুভাল সাপোর্ট" },
    desc: {
      en: "Reporting support for fake profiles, impersonation and harmful content through official reporting tools.",
      bn: "অফিসিয়াল রিপোর্টিং টুলের মাধ্যমে ভুয়া প্রোফাইল, ইম্পারসোনেশন ও ক্ষতিকর কনটেন্ট রিপোর্টে সহায়তা।"
    }
  },
  {
    icon: "📈",
    category: "growth",
    title: { en: "Organic Social Media Growth", bn: "অর্গানিক সোশ্যাল মিডিয়া গ্রোথ" },
    desc: {
      en: "Content strategy and organic growth planning for pages, profiles and brands — no fake engagement.",
      bn: "পেজ, প্রোফাইল ও ব্র্যান্ডের জন্য কনটেন্ট স্ট্র্যাটেজি ও অর্গানিক গ্রোথ প্ল্যানিং — ভুয়া এনগেজমেন্ট নয়।"
    }
  },
  {
    icon: "🎯",
    category: "growth",
    title: { en: "Meta Ads Setup & Management", bn: "Meta Ads সেটআপ ও ম্যানেজমেন্ট" },
    desc: {
      en: "Ad account setup, campaign structure and ongoing management for businesses and creators.",
      bn: "ব্যবসা ও ক্রিয়েটরদের জন্য ad account সেটআপ, ক্যাম্পেইন স্ট্রাকচার ও নিয়মিত ম্যানেজমেন্ট।"
    }
  },
  {
    icon: "🌐",
    category: "creative",
    title: { en: "Website & Landing Page Development", bn: "ওয়েবসাইট ও ল্যান্ডিং পেজ ডেভেলপমেন্ট" },
    desc: {
      en: "Fast, mobile-friendly business websites and high-converting landing pages.",
      bn: "দ্রুত, মোবাইল-ফ্রেন্ডলি ব্যবসায়িক ওয়েবসাইট ও হাই-কনভার্টিং ল্যান্ডিং পেজ।"
    }
  },
  {
    icon: "🎬",
    category: "creative",
    title: { en: "Video Editing & Content Production", bn: "ভিডিও এডিটিং ও কনটেন্ট প্রোডাকশন" },
    desc: {
      en: "Reels, ads and promotional video editing that keeps your audience watching.",
      bn: "রিলস, বিজ্ঞাপন ও প্রমোশনাল ভিডিও এডিটিং যা দর্শককে ধরে রাখে।"
    }
  },
  {
    icon: "🎨",
    category: "creative",
    title: { en: "Branding & Graphic Design", bn: "ব্র্যান্ডিং ও গ্রাফিক ডিজাইন" },
    desc: {
      en: "Logo, social media creatives and complete brand identity design.",
      bn: "লোগো, সোশ্যাল মিডিয়া ক্রিয়েটিভ ও সম্পূর্ণ ব্র্যান্ড আইডেন্টিটি ডিজাইন।"
    }
  }
];
