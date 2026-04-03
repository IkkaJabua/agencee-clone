// Dark Mode + Language Switcher (EN/GE) for Agencee

const translations = {
  // Nav
  "HOME": "მთავარი",
  "ABOUT": "ჩვენ შესახებ",
  "SERVICES": "სერვისები",
  "PROJECTS": "პროექტები",
  "REVIEWS": "მიმოხილვები",
  "BLOG": "ბლოგი",
  "CONTACT": "კონტაქტი",
  "TEMPLATE": "შაბლონი",

  // Hero
  "The Best": "საუკეთესო",
  "Digital": "ციფრული",
  "Maketing": "მარკეტინგ",
  "Agency.": "სააგენტო.",
  "We believe in combining innovative design, sustainable practices, and exceptional craftsmanship to bring your vision to life.": "ჩვენ გვჯერა ინოვაციური დიზაინის, მდგრადი პრაქტიკისა და განსაკუთრებული ოსტატობის გაერთიანების, რათა თქვენი ხედვა რეალობად ვაქციოთ.",
  "GET TEMPLATE": "შაბლონის მიღება",

  // Badge
  "#1 DIGITAL MARKETING AGENCY IN ASIA": "#1 ციფრული მარკეტინგის სააგენტო აზიაში",
  "#1 Digital Marketing": "#1 ციფრული მარკეტინგის",
  "Agency in Asia": "სააგენტო აზიაში",
  "200+ 5 Star Reviews": "200+ 5 ვარსკვლავიანი მიმოხილვა",

  // Services
  "What we are offering": "რას გთავაზობთ",
  "What We Are Offering": "რას გთავაზობთ",
  "SEO": "SEO ოპტიმიზაცია",
  "Content Marketing": "კონტენტ მარკეტინგი",
  "Website Design": "ვებსაიტის დიზაინი",
  "Social Media Marketing": "სოციალური მედია მარკეტინგი",
  "Learn More": "გაიგე მეტი",
  "View All Services": "ყველა სერვისის ნახვა",

  // Stats
  "Years of Experience": "წლიანი გამოცდილება",
  "Successful Projects": "წარმატებული პროექტი",
  "Happy Clients": "კმაყოფილი კლიენტი",
  "5 Star Reviews": "5 ვარსკვლავიანი მიმოხილვა",

  // Why Us
  "Why we are your best choice": "რატომ ვართ თქვენი საუკეთესო არჩევანი",
  "Proven Track Record": "დადასტურებული გამოცდილება",
  "Tailored Solutions": "მორგებული გადაწყვეტები",
  "Client-Centric Focus": "კლიენტზე ორიენტირება",
  "Continuous Innovation": "უწყვეტი ინოვაცია",
  "Transparent Communication": "გამჭვირვალე კომუნიკაცია",
  "Dedicated Support": "ერთგული მხარდაჭერა",
  "Expertise Across Industries": "ექსპერტიზა ყველა ინდუსტრიაში",

  // Case Studies
  "Case Studies": "შემთხვევის კვლევები",
  "Content Writing For Video Grapher": "კონტენტის წერა ვიდეოგრაფისთვის",
  "Transforming Barber Buzz": "Barber Buzz-ის ტრანსფორმაცია",
  "SEO Success": "SEO წარმატება",
  "View All Projects": "ყველა პროექტის ნახვა",

  // Testimonials
  "What Our Clients Say": "რას ამბობენ ჩვენი კლიენტები",
  "View All Reviews": "ყველა მიმოხილვის ნახვა",

  // Pricing
  "Simple, Transparent Pricing": "მარტივი, გამჭვირვალე ფასები",
  "Monthly": "თვიური",
  "Yearly": "წლიური",
  "Save 20%": "დაზოგე 20%",
  "Starter Plan": "საწყისი გეგმა",
  "Growth Plan": "ზრდის გეგმა",
  "Pro Plan": "პროფესიონალური გეგმა",
  "Best Value": "საუკეთესო ფასი",
  "Get Started": "დაწყება",

  // Specialities
  "Our Specialities": "ჩვენი სპეციალობები",
  "Average Traffic Increase": "ტრაფიკის საშუალო ზრდა",
  "Revenue Generated": "გენერირებული შემოსავალი",
  "Brand Visibility Increase": "ბრენდის ხილვადობის ზრდა",

  // Values
  "Quality": "ხარისხი",
  "Personalization": "პერსონალიზაცია",
  "Reliability": "საიმედოობა",
  "Collaboration": "თანამშრომლობა",
  "Innovation": "ინოვაცია",
  "Customer Focus": "კლიენტზე ფოკუსირება",
  "Long-Term Relationships": "გრძელვადიანი ურთიერთობები",
  "Positive Experience": "პოზიტიური გამოცდილება",
  "Trustworthiness": "სანდოობა",
  "Passion": "ვნება",
  "Customer Support": "კლიენტის მხარდაჭერა",
  "Enhanced Brand Visibility": "გაუმჯობესებული ბრენდის ხილვადობა",

  // Blog
  "Dive into our collection of engaging blog posts": "გაეცანით ჩვენს საინტერესო ბლოგ პოსტებს",
  "Read Blogs": "ბლოგების წაკითხვა",
  "News": "სიახლეები",
  "Tips": "რჩევები",

  // FAQ
  "Got Questions?": "გაქვთ კითხვები?",
  "We've Got Answers!": "ჩვენ გვაქვს პასუხები!",
  "What is SEO and why is it important?": "რა არის SEO და რატომ არის მნიშვნელოვანი?",
  "How long does it take to see results from SEO?": "რამდენ ხანს სჭირდება SEO-ს შედეგების ნახვას?",
  "What are the key factors that influence SEO rankings?": "რა ფაქტორები ახდენს გავლენას SEO რეიტინგზე?",
  "Do I need to hire an SEO agency, or can I do SEO myself?": "მჭირდება SEO სააგენტოს დაქირავება, თუ შემიძლია თვითონ?",
  "How much does SEO cost?": "რა ღირს SEO?",
  "Can I rank #1 on Google for any keyword?": "შემიძლია Google-ში #1 ადგილზე მოხვედრა ნებისმიერი საკვანძო სიტყვით?",
  "Is SEO a one-time effort, or does it require ongoing maintenance?": "SEO ერთჯერადია თუ მუდმივ მოვლას საჭიროებს?",

  // CTA
  "Ready to Grow Your Business?": "მზად ხართ ბიზნესის გასაზრდელად?",
  "Let's work together": "ვიმუშაოთ ერთად",
  "Get Started Now": "დაიწყე ახლავე",
  "Book A Free Meeting": "დაჯავშნე უფასო შეხვედრა",

  // Footer
  "Services": "სერვისები",
  "Quick Links": "სწრაფი ბმულები",
  "Contact": "კონტაქტი",
  "Privacy Policy": "კონფიდენციალურობის პოლიტიკა",
  "Terms of Service": "მომსახურების პირობები",
  "License": "ლიცენზია",
  "About": "ჩვენ შესახებ",
  "About Us": "ჩვენ შესახებ",

  // About page
  "Welcome": "მოგესალმებით",
  "Our History": "ჩვენი ისტორია",
  "Our Mission": "ჩვენი მისია",
  "Our Vision": "ჩვენი ხედვა",
  "Meet Our Founder": "გაიცანით ჩვენი დამფუძნებელი",
  "Our Core Values": "ჩვენი ძირითადი ღირებულებები",
  "Our Process": "ჩვენი პროცესი",
  "Meet The Experts": "გაიცანით ექსპერტები",
  "Our Agency Snaps": "ჩვენი სააგენტოს ფოტოები",

  // Common
  "All rights reserved.": "ყველა უფლება დაცულია.",
  "Read More": "წაიკითხე მეტი",
  "Submit": "გაგზავნა",
  "Send Message": "შეტყობინების გაგზავნა",
  "First Name": "სახელი",
  "Last Name": "გვარი",
  "Email": "ელ-ფოსტა",
  "Phone": "ტელეფონი",
  "Message": "შეტყობინება",
  "Address": "მისამართი",
};

let currentLang = 'EN';
const originalTexts = new Map();

function translatePage(lang) {
  if (lang === currentLang) return;

  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT,
    { acceptNode: n => n.textContent.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT }
  );

  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);

  nodes.forEach(node => {
    const text = node.textContent.trim();
    if (!text) return;

    if (lang === 'GE') {
      // Store original
      if (!originalTexts.has(node)) originalTexts.set(node, node.textContent);

      // Try exact match first
      if (translations[text]) {
        node.textContent = node.textContent.replace(text, translations[text]);
        return;
      }
      // Try partial matches
      for (const [en, ge] of Object.entries(translations)) {
        if (node.textContent.includes(en)) {
          node.textContent = node.textContent.replace(en, ge);
        }
      }
    } else {
      // Restore original
      if (originalTexts.has(node)) {
        node.textContent = originalTexts.get(node);
      }
    }
  });

  currentLang = lang;
}

function switchLang(lang) {
  translatePage(lang);
  document.getElementById('current-lang').textContent = lang;
  document.getElementById('lang-menu').classList.remove('show');
  document.querySelectorAll('.lang-option').forEach(el => {
    el.classList.toggle('active', el.textContent.includes(lang === 'EN' ? 'English' : 'ქართული'));
  });
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const btn = document.getElementById('theme-toggle');
  const isLight = document.body.classList.contains('light-mode');
  btn.querySelector('.theme-icon').textContent = isLight ? '☀️' : '🌙';
  btn.querySelector('.theme-text').textContent = isLight ? 'Light' : 'Dark';
}

document.addEventListener('click', function(e) {
  if (!e.target.closest('.lang-dropdown')) {
    document.getElementById('lang-menu')?.classList.remove('show');
  }
});
