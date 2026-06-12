/* ============================================================
   TUSHER GAMING & DIGITAL — Master Application Engine
   ============================================================ */

// ============================================================
// 1. PRODUCT DATABASE
// ============================================================
const CATEGORIES = [
  { id: 'gaming', name: 'Gaming Top-Ups', icon: '🎮', count: 0 },
  { id: 'subscriptions', name: 'Premium Subscriptions', icon: '📺', count: 0 },
  { id: 'giftcards', name: 'Gift Cards', icon: '🎁', count: 0 },
  { id: 'software', name: 'Software Licenses', icon: '💻', count: 0 },
  { id: 'webservices', name: 'Web Services', icon: '🌐', count: 0 },
  { id: 'digital', name: 'Digital Services', icon: '⚡', count: 0 },
];

let PRODUCTS = [
  // Gaming Top-Ups
  { id: 'pubg-uc', name: 'PUBG Mobile UC', category: 'gaming', emoji: '🎮', price: 120, delivery: '5-15 Min', rating: 4.9, badge: 'best-seller', requiresId: true, idLabel: 'Player ID', idPlaceholder: 'Enter your PUBG Player ID', description: 'PUBG Mobile UC (Unknown Cash) lets you purchase in-game items like outfits, weapon skins, and the Royal Pass. Perfect for gamers who want to customize their experience and stay competitive.', benefits: ['⚡ Instant top-up to your account', '🎯 Access exclusive items & skins', '🔒 Safe & verified delivery', '🌍 Works worldwide'], faqs: [{q:'How do I find my Player ID?',a:'Open PUBG Mobile, go to your profile, and copy the numeric ID shown below your name.'},{q:'How long does top-up take?',a:'Usually 5-15 minutes after payment verification.'},{q:'Is it safe?',a:'Yes, we use official channels for all top-ups.'}], related: ['freefire','mlbb','valorant','steam-wallet'] },
  { id: 'freefire', name: 'Free Fire Diamonds', category: 'gaming', emoji: '💎', price: 110, delivery: '5-15 Min', rating: 4.8, badge: 'popular', requiresId: true, idLabel: 'Player ID', idPlaceholder: 'Enter your Free Fire Player ID', description: 'Free Fire Diamonds are the premium currency in Garena Free Fire. Use them to purchase characters, weapon skins, bundles, and the Elite Pass for the ultimate gaming advantage.', benefits: ['⚡ Fast diamond delivery','🎯 Unlock premium characters','🔒 Secure transaction','🌍 All regions supported'], faqs: [{q:'Can I use my own account?',a:'Yes, provide your Player ID and we top up directly.'},{q:'How long does activation take?',a:'5-15 minutes after verification.'}], related: ['pubg-uc','mlbb','coc','genshin'] },
  { id: 'mlbb', name: 'Mobile Legends Diamonds', category: 'gaming', emoji: '⚔️', price: 105, delivery: '5-15 Min', rating: 4.8, badge: 'popular', requiresId: true, idLabel: 'Player ID (ID + Server)', idPlaceholder: 'e.g. 123456789 (1234)', description: 'Mobile Legends: Bang Bang Diamonds allow you to purchase heroes, skins, and battle passes. Dominate the Land of Dawn with premium items.', benefits: ['⚡ Instant delivery','🎯 Unlock all heroes','🔒 Official channel','🌍 All servers'], faqs: [{q:'What info do I need?',a:'Your User ID and Server ID from the game profile.'}], related: ['pubg-uc','freefire','valorant','hok'] },
  { id: 'valorant', name: 'Valorant Points', category: 'gaming', emoji: '🔫', price: 250, delivery: '10-30 Min', rating: 4.7, badge: 'fast-delivery', requiresId: true, idLabel: 'Riot ID', idPlaceholder: 'YourName#TAG', description: 'Valorant Points (VP) let you unlock premium weapon skins, battle passes, and character bundles in Riot Games\' tactical shooter.', benefits: ['⚡ Quick VP delivery','🎯 Premium skins access','🔒 Riot-verified','🌍 All regions'], faqs: [{q:'How do I find my Riot ID?',a:'Check your profile in the Valorant client, format: Name#TAG.'}], related: ['pubg-uc','steam-wallet','freefire','mlbb'] },
  { id: 'steam-wallet', name: 'Steam Wallet', category: 'gaming', emoji: '🎯', price: 500, delivery: '10-30 Min', rating: 4.9, badge: 'best-seller', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Steam Wallet codes let you add funds to your Steam account to purchase games, DLCs, in-game items, and software from the world\'s largest PC gaming platform.', benefits: ['⚡ Code delivered instantly','🎯 Access 50,000+ games','🔒 Official Steam codes','🌍 Global activation'], faqs: [{q:'How do I redeem?',a:'Go to Steam > Account Details > Add Funds > Redeem a Steam Wallet Code.'}], related: ['pubg-uc','valorant','genshin','ps-giftcard'] },
  { id: 'genshin', name: 'Genshin Impact', category: 'gaming', emoji: '🌟', price: 200, delivery: '10-30 Min', rating: 4.7, badge: 'new', requiresId: true, idLabel: 'UID', idPlaceholder: 'Enter Genshin UID', description: 'Genesis Crystals and Welkin Moon for Genshin Impact. Unlock characters, weapons, and premium items in miHoYo\'s open-world adventure.', benefits: ['⚡ Fast delivery','🎯 Premium wishes','🔒 Safe top-up','🌍 All servers'], faqs: [{q:'Where is my UID?',a:'Open Genshin Impact, check the bottom right corner of the screen.'}], related: ['hok','coc','pubg-uc','freefire'] },
  { id: 'hok', name: 'Honor of Kings', category: 'gaming', emoji: '👑', price: 150, delivery: '10-30 Min', rating: 4.6, badge: '', requiresId: true, idLabel: 'Player ID', idPlaceholder: 'Enter HOK ID', description: 'Top up Honor of Kings tokens to unlock heroes, skins, and battle passes in this popular MOBA game.', benefits: ['⚡ Quick delivery','🎯 All items available','🔒 Verified','🌍 Global'], faqs: [], related: ['mlbb','pubg-uc','freefire','valorant'] },
  { id: 'coc', name: 'Clash of Clans Gems', category: 'gaming', emoji: '🏰', price: 180, delivery: '10-30 Min', rating: 4.7, badge: '', requiresId: true, idLabel: 'Player Tag', idPlaceholder: '#XXXXXXXX', description: 'Gems for Clash of Clans to speed up building, train troops faster, and boost your village development.', benefits: ['⚡ Instant gems','🎯 Speed up progress','🔒 Safe delivery','🌍 All accounts'], faqs: [], related: ['freefire','genshin','pubg-uc','mlbb'] },

  // Premium Subscriptions
  { id: 'chatgpt', name: 'ChatGPT Plus', category: 'subscriptions', emoji: '🤖', price: 2499, delivery: '10-30 Min', rating: 4.9, badge: 'best-seller', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'ChatGPT Plus provides access to faster responses, GPT-4 and advanced AI models, priority access during peak hours, image generation, and enhanced productivity features for students, professionals, creators, and developers.', benefits: ['⚡ GPT-4 Access','🎯 Better Productivity','🔒 Priority Access','🌍 Worldwide Service'], faqs: [{q:'Can I use my own account?',a:'Yes, we activate Plus on your existing OpenAI account.'},{q:'How long does activation take?',a:'10-30 minutes after payment verification.'},{q:'Is it safe?',a:'Absolutely. We use secure activation methods.'},{q:'Can I get support later?',a:'Yes, contact us anytime for subscription issues.'}], related: ['canva','grammarly','notion','ms365'] },
  { id: 'canva', name: 'Canva Pro', category: 'subscriptions', emoji: '🎨', price: 250, delivery: '10-30 Min', rating: 4.9, badge: 'best-seller', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'Canva Pro unlocks premium templates, brand kits, background remover, content planner, 100GB cloud storage, and advanced design features perfect for creators, marketers, and students.', benefits: ['⚡ Premium Templates','🎯 Brand Kit Access','🔒 100GB Storage','🌍 Team Collaboration'], faqs: [{q:'Can I use my own account?',a:'Yes, Pro is activated on your email.'},{q:'How long?',a:'Usually 10-30 minutes.'}], related: ['chatgpt','grammarly','notion','ms365'] },
  { id: 'spotify', name: 'Spotify Premium', category: 'subscriptions', emoji: '🎵', price: 200, delivery: '10-30 Min', rating: 4.8, badge: 'popular', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'Spotify Premium gives you ad-free music, offline downloads, high quality audio, and unlimited skips across millions of songs and podcasts.', benefits: ['⚡ Ad-free Music','🎯 Offline Downloads','🔒 HD Audio','🌍 Global Library'], faqs: [], related: ['youtube-premium','netflix','canva','chatgpt'] },
  { id: 'youtube-premium', name: 'YouTube Premium', category: 'subscriptions', emoji: '📺', price: 180, delivery: '10-30 Min', rating: 4.8, badge: 'popular', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'YouTube Premium removes ads, enables background play, offline downloads, and includes YouTube Music Premium — all in one subscription.', benefits: ['⚡ No Ads','🎯 Background Play','🔒 Offline Mode','🌍 YouTube Music'], faqs: [], related: ['spotify','netflix','chatgpt','canva'] },
  { id: 'netflix', name: 'Netflix', category: 'subscriptions', emoji: '🎬', price: 350, delivery: '30-60 Min', rating: 4.7, badge: '', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'Netflix gives you access to thousands of movies, TV shows, documentaries, and exclusive original content in stunning quality.', benefits: ['⚡ Unlimited Streaming','🎯 Original Content','🔒 Multiple Profiles','🌍 Global Library'], faqs: [], related: ['spotify','youtube-premium','chatgpt','canva'] },
  { id: 'grammarly', name: 'Grammarly Premium', category: 'subscriptions', emoji: '📝', price: 300, delivery: '10-30 Min', rating: 4.8, badge: 'fast-delivery', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'Grammarly Premium provides advanced grammar checking, tone detection, plagiarism detection, vocabulary suggestions, and AI writing assistance.', benefits: ['⚡ Advanced Grammar','🎯 Plagiarism Check','🔒 Tone Detection','🌍 All Platforms'], faqs: [], related: ['chatgpt','canva','notion','ms365'] },
  { id: 'notion', name: 'Notion AI', category: 'subscriptions', emoji: '📋', price: 280, delivery: '10-30 Min', rating: 4.7, badge: 'new', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'Notion AI brings artificial intelligence directly into your workspace — write, summarize, brainstorm, translate, and organize with AI-powered productivity tools.', benefits: ['⚡ AI Writing','🎯 Smart Summaries','🔒 Team Workspace','🌍 Cross-Platform'], faqs: [], related: ['chatgpt','grammarly','canva','ms365'] },
  { id: 'ms365', name: 'Microsoft 365', category: 'subscriptions', emoji: '💼', price: 450, delivery: '30-60 Min', rating: 4.8, badge: '', requiresId: false, idLabel: 'Email Address', idPlaceholder: 'your@email.com', description: 'Microsoft 365 includes Word, Excel, PowerPoint, Outlook, OneDrive cloud storage, and Teams — the complete productivity suite for work and study.', benefits: ['⚡ Full Office Suite','🎯 1TB OneDrive','🔒 Premium Features','🌍 Multi-Device'], faqs: [], related: ['chatgpt','grammarly','notion','canva'] },

  // Gift Cards
  { id: 'google-play', name: 'Google Play Gift Card', category: 'giftcards', emoji: '🟢', price: 500, delivery: 'Instant', rating: 4.9, badge: 'best-seller', requiresId: false, idLabel: '', idPlaceholder: '', description: 'Google Play Gift Cards let you purchase apps, games, movies, books, and subscriptions from the Google Play Store.', benefits: ['⚡ Instant Code','🎯 Apps & Games','🔒 Official Codes','🌍 Global'], faqs: [], related: ['apple-gc','steam-gc','ps-giftcard','xbox-gc'] },
  { id: 'apple-gc', name: 'Apple Gift Card', category: 'giftcards', emoji: '🍎', price: 550, delivery: 'Instant', rating: 4.8, badge: '', requiresId: false, idLabel: '', idPlaceholder: '', description: 'Apple Gift Cards work for App Store, iTunes, Apple Music, iCloud, and Apple devices accessories.', benefits: ['⚡ Instant Code','🎯 Apple Ecosystem','🔒 Official','🌍 US/UK/Global'], faqs: [], related: ['google-play','steam-gc','ps-giftcard','amazon-gc'] },
  { id: 'steam-gc', name: 'Steam Gift Card', category: 'giftcards', emoji: '🎮', price: 500, delivery: 'Instant', rating: 4.9, badge: 'popular', requiresId: false, idLabel: '', idPlaceholder: '', description: 'Steam Gift Cards add funds to your Steam Wallet for purchasing games, DLCs, and in-game items.', benefits: ['⚡ Instant Code','🎯 50,000+ Games','🔒 Official','🌍 Global'], faqs: [], related: ['google-play','ps-giftcard','xbox-gc','steam-wallet'] },
  { id: 'ps-giftcard', name: 'PlayStation Gift Card', category: 'giftcards', emoji: '🎯', price: 600, delivery: 'Instant', rating: 4.7, badge: '', requiresId: false, idLabel: '', idPlaceholder: '', description: 'PlayStation Store Gift Cards for purchasing games, add-ons, and PS Plus subscriptions.', benefits: ['⚡ Instant Code','🎯 PS Store Access','🔒 Official','🌍 Regional'], faqs: [], related: ['xbox-gc','steam-gc','google-play','apple-gc'] },
  { id: 'xbox-gc', name: 'Xbox Gift Card', category: 'giftcards', emoji: '🟩', price: 550, delivery: 'Instant', rating: 4.7, badge: '', requiresId: false, idLabel: '', idPlaceholder: '', description: 'Xbox Gift Cards for purchasing games, Game Pass, add-ons, and entertainment from the Microsoft Store.', benefits: ['⚡ Instant Code','🎯 Game Pass Ready','🔒 Official','🌍 Global'], faqs: [], related: ['ps-giftcard','steam-gc','google-play','amazon-gc'] },
  { id: 'amazon-gc', name: 'Amazon Gift Card', category: 'giftcards', emoji: '📦', price: 500, delivery: 'Instant', rating: 4.8, badge: 'new', requiresId: false, idLabel: '', idPlaceholder: '', description: 'Amazon Gift Cards for shopping millions of products on Amazon.com including electronics, books, and more.', benefits: ['⚡ Instant Code','🎯 Millions of Products','🔒 Official','🌍 US/UK/Global'], faqs: [], related: ['google-play','apple-gc','steam-gc','ps-giftcard'] },

  // Software Licenses
  { id: 'windows-key', name: 'Windows License Key', category: 'software', emoji: '🪟', price: 800, delivery: '10-30 Min', rating: 4.8, badge: 'popular', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Genuine Windows license key for Windows 10 or Windows 11 Pro. Activate your PC with a legitimate product key.', benefits: ['⚡ Instant Key','🎯 Genuine License','🔒 Lifetime Valid','🌍 Global Activation'], faqs: [], related: ['office-key','antivirus','vpn'] },
  { id: 'office-key', name: 'Office License Key', category: 'software', emoji: '📄', price: 700, delivery: '10-30 Min', rating: 4.8, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Microsoft Office product key including Word, Excel, PowerPoint, and Outlook.', benefits: ['⚡ Instant Key','🎯 Full Office Suite','🔒 Lifetime','🌍 Global'], faqs: [], related: ['windows-key','ms365','antivirus','vpn'] },
  { id: 'antivirus', name: 'Antivirus License', category: 'software', emoji: '🛡️', price: 400, delivery: '10-30 Min', rating: 4.6, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Premium antivirus subscription for comprehensive protection against malware, viruses, and online threats.', benefits: ['⚡ Instant Activation','🎯 Full Protection','🔒 Real-time Scanning','🌍 Multi-Device'], faqs: [], related: ['vpn','windows-key','office-key'] },
  { id: 'vpn', name: 'VPN Service', category: 'software', emoji: '🔐', price: 350, delivery: '10-30 Min', rating: 4.7, badge: 'fast-delivery', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Premium VPN service for secure browsing, streaming access, and online privacy across all your devices.', benefits: ['⚡ Instant Setup','🎯 Global Servers','🔒 End-to-End Encryption','🌍 All Devices'], faqs: [], related: ['antivirus','windows-key','hosting'] },

  // Web Services
  { id: 'domain', name: 'Domain Registration', category: 'webservices', emoji: '🌐', price: 1200, delivery: '1-24 Hours', rating: 4.6, badge: '', requiresId: false, idLabel: 'Desired Domain', idPlaceholder: 'example.com', description: 'Register your own domain name (.com, .net, .org, .xyz and more) for your website, blog, or business.', benefits: ['⚡ Quick Setup','🎯 All Extensions','🔒 Full Ownership','🌍 DNS Management'], faqs: [], related: ['hosting','vps','ssl'] },
  { id: 'hosting', name: 'Web Hosting', category: 'webservices', emoji: '🖥️', price: 1500, delivery: '1-24 Hours', rating: 4.7, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Reliable web hosting with cPanel, SSD storage, free SSL, and 99.9% uptime for your website or application.', benefits: ['⚡ cPanel Access','🎯 SSD Storage','🔒 Free SSL','🌍 99.9% Uptime'], faqs: [], related: ['domain','vps','ssl'] },
  { id: 'vps', name: 'VPS Server', category: 'webservices', emoji: '🗄️', price: 2500, delivery: '1-24 Hours', rating: 4.6, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Virtual Private Server with root access, dedicated resources, and full control for demanding applications and websites.', benefits: ['⚡ Root Access','🎯 Dedicated Resources','🔒 Full Control','🌍 Global Locations'], faqs: [], related: ['hosting','domain','ssl'] },
  { id: 'ssl', name: 'SSL Certificate', category: 'webservices', emoji: '🔒', price: 800, delivery: '1-24 Hours', rating: 4.5, badge: '', requiresId: false, idLabel: 'Domain', idPlaceholder: 'yourdomain.com', description: 'SSL certificates for website security, encrypted connections, and improved Google ranking with HTTPS.', benefits: ['⚡ Quick Issuance','🎯 Browser Trust','🔒 Encryption','🌍 SEO Boost'], faqs: [], related: ['domain','hosting','vps'] },

  // Digital Services
  { id: 'ai-tools', name: 'AI Tools Bundle', category: 'digital', emoji: '🤖', price: 500, delivery: '10-30 Min', rating: 4.7, badge: 'new', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Access to premium AI tools including writing assistants, image generators, and productivity enhancers for your creative and professional needs.', benefits: ['⚡ Multiple AI Tools','🎯 Creative + Productive','🔒 Premium Access','🌍 Web-Based'], faqs: [], related: ['chatgpt','canva','grammarly','notion'] },
  { id: 'productivity', name: 'Productivity Tools Pack', category: 'digital', emoji: '📊', price: 400, delivery: '10-30 Min', rating: 4.6, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Bundle of productivity tools for task management, note-taking, project planning, and team collaboration.', benefits: ['⚡ Instant Access','🎯 All-in-One','🔒 Cloud Sync','🌍 Team Ready'], faqs: [], related: ['chatgpt','notion','ms365','grammarly'] },
  { id: 'design-tools', name: 'Design Tools Pack', category: 'digital', emoji: '🎨', price: 450, delivery: '10-30 Min', rating: 4.6, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Premium design tools for graphic design, video editing, UI/UX design, and creative content production.', benefits: ['⚡ Full Creative Suite','🎯 Templates Included','🔒 Commercial License','🌍 Cross-Platform'], faqs: [], related: ['canva','ai-tools','productivity'] },
  { id: 'business-tools', name: 'Business Tools Pack', category: 'digital', emoji: '💼', price: 600, delivery: '10-30 Min', rating: 4.5, badge: '', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: 'Essential business tools for CRM, email marketing, analytics, accounting, and business automation.', benefits: ['⚡ All-in-One Business','🎯 CRM + Marketing','🔒 Data Security','🌍 Scalable'], faqs: [], related: ['productivity','ms365','chatgpt','ai-tools'] },
];

// ============================================================
// 2. BUNDLES
// ============================================================
const BUNDLES = [
  { id: 'gamer-pack', name: 'Gamer Starter Pack', icon: '🎮', products: ['pubg-uc','freefire','steam-wallet'], originalPrice: 730, price: 599, desc: 'The ultimate gaming bundle for mobile and PC gamers.' },
  { id: 'creator-pack', name: 'Creator Pack', icon: '🎨', products: ['canva','chatgpt','grammarly'], originalPrice: 3049, price: 2499, desc: 'Everything a content creator needs to produce amazing work.' },
  { id: 'student-pack', name: 'Student Pack', icon: '📚', products: ['ms365','notion','google-play'], originalPrice: 1230, price: 999, desc: 'Essential tools for students to excel in academics.' },
];

// ============================================================
// 3. BLOG ARTICLES DATABASE
// ============================================================
const BLOG_ARTICLES = [
  { id: 'chatgpt-bd', title: 'How to Buy ChatGPT Plus in Bangladesh', category: 'AI Tools', icon: '🤖', excerpt: 'A complete guide to getting ChatGPT Plus subscription using bKash, Nagad, or Rocket payment methods.', date: 'June 10, 2026', readTime: '5 min read',
    content: `<h2>Why ChatGPT Plus?</h2><p>ChatGPT Plus gives you access to GPT-4, the most advanced AI model available. It provides faster responses, priority access during peak hours, and exclusive features like image generation and advanced data analysis.</p><h2>The Problem for Bangladeshi Users</h2><p>OpenAI requires international payment methods — Visa, MasterCard, or PayPal. Most Bangladeshi users don't have access to these. That's where Tusher Gaming & Digital comes in.</p><h2>How to Purchase</h2><p>Simply visit our store, select ChatGPT Plus, provide your email address, choose bKash/Nagad/Rocket as your payment method, send the payment, enter your Transaction ID, and we'll activate ChatGPT Plus on your account within 10-30 minutes.</p><h2>Frequently Asked Questions</h2><ul><li>Can I use my existing OpenAI account? Yes!</li><li>Is it a monthly subscription? We offer various duration options.</li><li>What if activation fails? We provide full support and refunds if needed.</li></ul>` },
  { id: 'canva-bkash', title: 'How to Buy Canva Pro Using bKash', category: 'Tutorials', icon: '🎨', excerpt: 'Step-by-step tutorial on purchasing Canva Pro subscription using bKash mobile banking.', date: 'June 8, 2026', readTime: '4 min read',
    content: `<h2>Canva Pro Benefits</h2><p>Canva Pro unlocks premium templates, brand kit, background remover, content planner, 100GB storage, and thousands of premium design assets. It's essential for creators, marketers, and students.</p><h2>Step-by-Step Guide</h2><p>1. Visit Tusher Gaming & Digital<br>2. Search for "Canva Pro"<br>3. Enter your Canva account email<br>4. Select bKash as payment<br>5. Send payment to our bKash number<br>6. Enter Transaction ID<br>7. Wait 10-30 minutes for activation</p><h2>Tips</h2><p>Make sure your Canva account email is correct. Double-check your Transaction ID. Contact support if you have any questions.</p>` },
  { id: 'pubg-topup', title: 'How to Top Up PUBG UC in Bangladesh', category: 'Gaming', icon: '🎮', excerpt: 'The fastest way to buy PUBG Mobile UC using local payment methods in Bangladesh.', date: 'June 6, 2026', readTime: '3 min read',
    content: `<h2>PUBG UC Top-Up Guide</h2><p>PUBG Mobile UC (Unknown Cash) is the premium currency used to purchase outfits, weapon skins, and the Royal Pass. Here's how to top up easily from Bangladesh.</p><h2>Requirements</h2><p>You'll need your PUBG Mobile Player ID (found in your profile) and a bKash, Nagad, or Rocket account for payment.</p><h2>Process</h2><p>Select your UC amount, enter your Player ID, complete payment, and receive your UC within 5-15 minutes.</p>` },
  { id: 'productivity-students', title: 'Best Productivity Tools for Students', category: 'Guides', icon: '📚', excerpt: 'Top digital tools every student in Bangladesh should use for better academic performance.', date: 'June 4, 2026', readTime: '6 min read',
    content: `<h2>Essential Student Tools</h2><p>As a student in Bangladesh, having access to the right digital tools can dramatically improve your academic performance. Here are the top picks.</p><h2>1. Microsoft 365</h2><p>Word, Excel, PowerPoint, and OneDrive cloud storage — everything you need for assignments and projects.</p><h2>2. Notion AI</h2><p>Organize notes, plan projects, and use AI to summarize lectures and generate study materials.</p><h2>3. Grammarly Premium</h2><p>Perfect your English writing with advanced grammar, tone detection, and plagiarism checking.</p><h2>4. ChatGPT Plus</h2><p>Your AI study assistant for explanations, practice problems, and research help.</p>` },
  { id: 'ai-freelancers', title: 'Best AI Tools for Freelancers', category: 'AI Tools', icon: '💼', excerpt: 'How freelancers in Bangladesh can leverage AI tools to boost their productivity and earnings.', date: 'June 2, 2026', readTime: '5 min read',
    content: `<h2>AI Revolution for Freelancers</h2><p>AI tools are transforming freelancing. From writing to design to development, here are the must-have AI tools for Bangladeshi freelancers.</p><h2>Top AI Tools</h2><p>ChatGPT Plus for writing and research. Canva Pro for design. Grammarly for proofreading. Notion AI for project management.</p>` },
  { id: 'spotify-vs-free', title: 'Spotify Premium vs Free: Is It Worth It?', category: 'Product Reviews', icon: '🎵', excerpt: 'A detailed comparison of Spotify Free and Premium to help you decide if the upgrade is worth it.', date: 'May 30, 2026', readTime: '4 min read',
    content: `<h2>Free vs Premium</h2><p>Spotify Free gives you access to millions of songs but with ads, limited skips, and no offline downloads. Premium removes all limitations.</p><h2>Premium Benefits</h2><p>No ads, unlimited skips, offline downloads, higher audio quality, and the ability to play any song on demand.</p><h2>Verdict</h2><p>If you listen to music daily, Spotify Premium is absolutely worth it. And with Tusher Gaming & Digital, you can get it using bKash!</p>` },
  { id: 'premium-subscriptions', title: 'Why Premium Subscriptions Save Time', category: 'Guides', icon: '⏰', excerpt: 'Understanding the value proposition of premium digital subscriptions for productivity.', date: 'May 28, 2026', readTime: '5 min read',
    content: `<h2>The Cost of Free</h2><p>Free tools are great, but they come with limitations that cost you time. Ads, restricted features, and slower performance add up.</p><h2>Premium = Productivity</h2><p>Premium subscriptions like ChatGPT Plus, Canva Pro, and Grammarly Premium remove barriers and let you focus on what matters.</p><h2>Calculate Your ROI</h2><p>If a ৳250/month Canva Pro subscription saves you 5 hours of design work, and your time is worth ৳500/hour, you're saving ৳2,250 per month.</p>` },
];

// ============================================================
// 4. FAQ DATABASE
// ============================================================
const FAQS = [
  { q: 'How do I pay?', a: 'We accept bKash, Nagad, Rocket, and Bank Transfer. Select your preferred method during checkout, send payment to our designated number, and enter the Transaction ID to verify.' },
  { q: 'How long does delivery take?', a: 'Most digital products are delivered within 5-30 minutes after payment verification. Gift card codes are instant. Web services like hosting and domains may take 1-24 hours.' },
  { q: 'Can I track my order?', a: 'Yes! After placing your order, you receive an Order ID (format: TGD-2026-XXXXXX). Use it on our Track Order page to check real-time status.' },
  { q: 'What happens if there is a delay?', a: 'If your order takes longer than expected, please contact our support team via WhatsApp or create a support ticket. We respond quickly and resolve issues promptly.' },
  { q: 'Do you provide support?', a: 'Absolutely! We offer 24/7 support via WhatsApp, email (support@tushergaming.com), and our in-app ticket system. Our team is always ready to help.' },
  { q: 'How do refunds work?', a: 'If we cannot deliver your product, you receive a full refund. Refund requests are processed within 24-48 hours. Contact us through the support ticket system.' },
  { q: 'How do subscriptions work?', a: 'For subscription services (ChatGPT, Canva, Spotify, etc.), you provide your account email. We activate the subscription on your existing account. You keep using your own account with premium features enabled.' },
  { q: 'Is it safe to provide my account details?', a: 'Yes. We only need your email address or Player ID for activation. We never ask for passwords. All transactions are verified and secure.' },
  { q: 'Can I use my own account?', a: 'Yes! For most products, we activate premium features on your existing account. You provide the email or player ID, and we handle the rest.' },
  { q: 'Do you offer discounts?', a: 'Yes! We offer promo codes, loyalty points discounts, bundle deals, and seasonal promotions. Check our announcements or ask about current offers.' },
];

// ============================================================
// 5. LEGAL POLICIES
// ============================================================
const LEGAL_PAGES = {
  privacy: { title: 'Privacy Policy', content: '<h2>Privacy Policy</h2><p>Last updated: June 2026</p><h3>Information We Collect</h3><p>We collect personal information such as your name, email address, phone number, and payment transaction details when you place an order. Game IDs and account emails are collected solely for product delivery purposes.</p><h3>How We Use Your Information</h3><p>Your information is used exclusively for order processing, delivery, customer support, and account management. We never sell, share, or trade your personal data with third parties.</p><h3>Data Security</h3><p>We implement industry-standard security measures to protect your personal information. All transaction data is encrypted and stored securely.</p><h3>Contact</h3><p>For privacy concerns, contact us at admin@tushergaming.com.</p>' },
  terms: { title: 'Terms & Conditions', content: '<h2>Terms & Conditions</h2><p>Last updated: June 2026</p><h3>Acceptance</h3><p>By using Tusher Gaming & Digital, you agree to these terms. If you do not agree, please do not use our services.</p><h3>Services</h3><p>We provide digital product delivery services including gaming top-ups, subscriptions, gift cards, software licenses, and web services. All products are digital and delivered electronically.</p><h3>Payment</h3><p>Payments are accepted via bKash, Nagad, Rocket, and Bank Transfer. All prices are listed in Bangladeshi Taka (BDT). Prices may change without prior notice.</p><h3>Delivery</h3><p>Delivery times vary by product. We strive to deliver within the estimated timeframe but are not liable for delays beyond our control.</p>' },
  refund: { title: 'Refund Policy', content: '<h2>Refund Policy</h2><p>Last updated: June 2026</p><h3>Eligibility</h3><p>Refunds are available if we are unable to deliver the purchased product. Refund requests must be made within 7 days of purchase.</p><h3>Process</h3><p>To request a refund, create a support ticket or contact us at billing@tushergaming.com with your Order ID. Refunds are processed within 24-48 hours.</p><h3>Non-Refundable</h3><p>Products that have been successfully delivered and activated are non-refundable. Gift card codes that have been revealed are non-refundable.</p>' },
  delivery: { title: 'Delivery Policy', content: '<h2>Delivery Policy</h2><p>Last updated: June 2026</p><h3>Delivery Methods</h3><p>We use three delivery methods: Instant Code Delivery (gift cards, license keys), Account Activation (subscriptions), and Manual Processing (web services).</p><h3>Timeframes</h3><p>Gift cards and codes: Instant to 5 minutes. Subscriptions: 10-30 minutes. Web services: 1-24 hours.</p><h3>Requirements</h3><p>Ensure you provide accurate Player IDs, email addresses, or domain names. Incorrect information may delay delivery.</p>' },
  cookie: { title: 'Cookie Policy', content: '<h2>Cookie Policy</h2><p>Last updated: June 2026</p><h3>What Are Cookies</h3><p>Cookies are small text files stored on your device when you visit our website. We use cookies to remember your preferences and improve your experience.</p><h3>How We Use Cookies</h3><p>We use essential cookies for cart functionality, login sessions, and site preferences. We may use analytics cookies to understand how visitors use our site.</p>' },
  disclaimer: { title: 'Disclaimer', content: '<h2>Disclaimer</h2><p>Last updated: June 2026</p><h3>General</h3><p>Tusher Gaming & Digital is a third-party digital product reseller. We are not officially affiliated with the brands or products we sell. All product names, logos, and brands are property of their respective owners.</p><h3>Availability</h3><p>Product availability and pricing are subject to change. We make every effort to keep our catalog updated but cannot guarantee availability at all times.</p>' },
  acceptable: { title: 'Acceptable Use Policy', content: '<h2>Acceptable Use Policy</h2><p>Last updated: June 2026</p><h3>Prohibited Activities</h3><p>Users must not use our services for fraudulent purposes, submit fake transaction IDs, attempt to exploit our systems, or resell products purchased through our platform without authorization.</p><h3>Account Suspension</h3><p>We reserve the right to suspend or terminate accounts that violate these policies.</p>' },
};

// ============================================================
// 6. STATE MANAGEMENT
// ============================================================
let state = {
  cart: [],
  orders: [],
  tickets: [],
  profile: { name: '', email: '', phone: '', gameId: '', payment: 'bkash' },
  loyalty: { points: 0, totalSpent: 0, orderCount: 0, tier: 'bronze' },
  referral: { code: '', invited: 0, successOrders: 0, earnings: 0 },
  wishlist: [],
  coupons: [],
  appliedPromo: null,
  appliedPoints: 0,
  selectedPayment: null,
  checkoutMode: 'guest',
  usedTrxIds: [],
  abandonedCart: false,
  currentProduct: null,
  currentBlogArticle: null,
  currentLegalTab: 'privacy',
  shopFilter: 'all',
  adminTab: 'orders',
  dashTab: 'orders',
  adminLoggedIn: false,
  adminOrderFilter: 'all',
  tempScreenshot: null,
};

// Load from localStorage
function loadState() {
  try {
    const saved = localStorage.getItem('tgd_state');
    if (saved) {
      const parsed = JSON.parse(saved);
      state = { ...state, ...parsed };
      state.adminLoggedIn = false; // Reset admin session on reload
      state.tempScreenshot = null; // Clean temp files
    }
    // Generate referral code if none
    if (!state.referral.code) {
      state.referral.code = 'TGD-' + Math.random().toString(36).substring(2, 8).toUpperCase();
    }
    // Load custom products
    const customProducts = localStorage.getItem('tgd_custom_products');
    if (customProducts) {
      const cp = JSON.parse(customProducts);
      cp.forEach(p => {
        if (!PRODUCTS.find(x => x.id === p.id)) PRODUCTS.push(p);
      });
    }
  } catch(e) { console.warn('State load error:', e); }
}

function saveState() {
  try {
    // Save state, omitting dynamic/temp properties
    const stateToSave = { ...state };
    delete stateToSave.adminLoggedIn;
    delete stateToSave.tempScreenshot;
    localStorage.setItem('tgd_state', JSON.stringify(stateToSave));
  } catch(e) { console.warn('State save error:', e); }
}

// ============================================================
// 7. TOAST NOTIFICATION SYSTEM
// ============================================================
function showToast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const icons = { success: '✅', error: '❌', info: 'ℹ️', warning: '⚠️' };
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<span class="toast-icon">${icons[type]}</span><span class="toast-msg">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => { toast.classList.add('removing'); setTimeout(() => toast.remove(), 300); }, 3500);
}

// ============================================================
// 8. ROUTER
// ============================================================
function navigateTo(view, data) {
  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  const target = document.getElementById('view-' + view);
  if (target) target.classList.add('active');

  // Update nav active states
  document.querySelectorAll('.desktop-nav a').forEach(a => a.classList.remove('active'));
  const navLink = document.querySelector(`.desktop-nav a[data-nav="${view}"]`);
  if (navLink) navLink.classList.add('active');

  // Mobile nav
  document.querySelectorAll('.mobile-bottom-nav .nav-item').forEach(n => n.classList.remove('active'));
  const mobNav = document.querySelector(`.mobile-bottom-nav .nav-item[data-mob="${view}"]`);
  if (mobNav) mobNav.classList.add('active');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Update SEO
  updateSEO(view);

  // View-specific rendering
  if (view === 'products') renderShop();
  if (view === 'checkout') renderCheckout();
  if (view === 'dashboard') renderDashboard();
  if (view === 'admin') renderAdmin();
  if (view === 'blog') renderBlogGrid();
}

function navigateToCategory(cat) {
  state.shopFilter = cat;
  navigateTo('products');
}

function navigateToLegal(tab) {
  state.currentLegalTab = tab;
  navigateTo('legal');
  renderLegal();
}

function updateSEO(view) {
  const titles = {
    home: 'Tusher Gaming & Digital | Premium Subscriptions, Gaming Top-Ups & Digital Services',
    products: 'Shop Digital Products | Tusher Gaming & Digital',
    'product-detail': state.currentProduct ? `${state.currentProduct.name} | Tusher Gaming & Digital` : 'Product | Tusher Gaming & Digital',
    checkout: 'Checkout | Tusher Gaming & Digital',
    track: 'Track Order | Tusher Gaming & Digital',
    dashboard: 'My Account | Tusher Gaming & Digital',
    admin: 'Admin Panel | Tusher Gaming & Digital',
    about: 'About Us | Tusher Gaming & Digital',
    contact: 'Contact Us | Tusher Gaming & Digital',
    faq: 'FAQ | Tusher Gaming & Digital',
    blog: 'Blog & Guides | Tusher Gaming & Digital',
    legal: 'Legal & Policies | Tusher Gaming & Digital',
  };
  document.title = titles[view] || titles.home;
}

// Hash router
window.addEventListener('hashchange', () => {
  const hash = location.hash.slice(1) || 'home';
  if (hash.startsWith('product/')) {
    const pid = hash.split('/')[1];
    openProductDetail(pid);
  } else if (hash.startsWith('blog/')) {
    const bid = hash.split('/')[1];
    openBlogArticle(bid);
  } else {
    navigateTo(hash);
  }
});

// ============================================================
// 9. PARTICLE ENGINE
// ============================================================
function initParticles() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let w, h, particles = [], mouse = { x: -1000, y: -1000 };

  function resize() { w = canvas.width = window.innerWidth; h = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener('resize', resize);
  document.addEventListener('mousemove', e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const count = Math.min(60, Math.floor(window.innerWidth / 20));
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.5, vy: (Math.random() - 0.5) * 0.5,
      r: Math.random() * 2 + 1,
      color: Math.random() > 0.5 ? 'rgba(139,92,246,0.4)' : 'rgba(6,182,212,0.3)',
    });
  }

  function animate() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p, i) => {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > w) p.vx *= -1;
      if (p.y < 0 || p.y > h) p.vy *= -1;

      // Mouse interaction
      const dx = mouse.x - p.x, dy = mouse.y - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        p.x -= dx * 0.01;
        p.y -= dy * 0.01;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Connect nearby
      for (let j = i + 1; j < particles.length; j++) {
        const p2 = particles[j];
        const d = Math.sqrt((p.x - p2.x) ** 2 + (p.y - p2.y) ** 2);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(139,92,246,${0.15 * (1 - d / 120)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });
    requestAnimationFrame(animate);
  }
  animate();
}

// ============================================================
// 10. RENDER HOME SECTIONS
// ============================================================
function renderHome() {
  // Categories grid
  const catGrid = document.getElementById('categories-grid');
  CATEGORIES.forEach(c => { c.count = PRODUCTS.filter(p => p.category === c.id).length; });
  catGrid.innerHTML = CATEGORIES.map(c => `
    <div class="category-card" onclick="navigateToCategory('${c.id}')">
      <div class="cat-icon">${c.icon}</div>
      <div class="cat-name">${c.name}</div>
      <div class="cat-count">${c.count} Products</div>
    </div>`).join('');

  // Best sellers
  const bestProducts = PRODUCTS.filter(p => p.badge === 'best-seller' || p.badge === 'popular').slice(0, 8);
  document.getElementById('home-products-grid').innerHTML = bestProducts.map(p => renderProductCard(p)).join('');

  // Featured services
  const featured = PRODUCTS.filter(p => ['chatgpt','canva','spotify','steam-wallet','google-play','vpn'].includes(p.id));
  document.getElementById('featured-products-grid').innerHTML = featured.map(p => renderProductCard(p)).join('');

  // Bundles
  document.getElementById('bundles-grid').innerHTML = BUNDLES.map(b => {
    const items = b.products.map(pid => PRODUCTS.find(p => p.id === pid)).filter(Boolean);
    return `
    <div class="bundle-card glass-card">
      <div class="bundle-icon">${b.icon}</div>
      <div class="bundle-name">${b.name}</div>
      <div class="bundle-desc">${b.desc}</div>
      <ul class="bundle-items">${items.map(i => `<li>${i.emoji} ${i.name}</li>`).join('')}</ul>
      <div class="bundle-price"><span class="original">৳${b.originalPrice}</span>৳${b.price}</div>
      <button class="btn btn-primary btn-block" onclick="addBundleToCart('${b.id}')">Add Bundle to Cart</button>
    </div>`;
  }).join('');

  // FAQs (homepage subset)
  renderFAQs('home-faq-list', FAQS.slice(0, 7));

  // Blog preview
  document.getElementById('home-blog-grid').innerHTML = BLOG_ARTICLES.slice(0, 3).map(a => renderBlogCard(a)).join('');

  // Trust number count-up animation
  animateTrustCounters();
}

function renderProductCard(p) {
  const badgeLabels = { 'best-seller': '🔥 Best Seller', 'popular': '⭐ Popular', 'fast-delivery': '🚀 Fast Delivery', 'new': '✨ New', 'best-value': '💎 Best Value' };
  return `
    <div class="product-card" onclick="openProductDetail('${p.id}')">
      ${p.badge ? `<span class="product-badge ${p.badge}">${badgeLabels[p.badge] || p.badge}</span>` : ''}
      <div class="product-image">${p.emoji}</div>
      <div class="product-info">
        <div class="product-category">${CATEGORIES.find(c=>c.id===p.category)?.name || p.category}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-meta">
          <span class="product-delivery">⚡ ${p.delivery}</span>
          <span class="product-rating">⭐ ${p.rating}</span>
        </div>
        <div class="product-footer">
          <div class="product-price">৳${p.price} <span>BDT</span></div>
          <button class="product-buy-btn" onclick="event.stopPropagation(); quickAddToCart('${p.id}')">Buy Now</button>
        </div>
      </div>
    </div>`;
}

function renderBlogCard(a) {
  return `
    <div class="blog-card" onclick="openBlogArticle('${a.id}')">
      <div class="blog-thumb">${a.icon}</div>
      <div class="blog-info">
        <div class="blog-cat">${a.category}</div>
        <div class="blog-title">${a.title}</div>
        <div class="blog-excerpt">${a.excerpt}</div>
        <div class="blog-meta">${a.date} • ${a.readTime}</div>
      </div>
    </div>`;
}

function renderFAQs(containerId, faqs) {
  const container = document.getElementById(containerId);
  container.innerHTML = faqs.map((f, i) => `
    <div class="faq-item" id="faq-${containerId}-${i}">
      <button class="faq-question" onclick="toggleFAQ('faq-${containerId}-${i}')">
        <span>${f.q}</span><span class="faq-toggle">+</span>
      </button>
      <div class="faq-answer"><div class="faq-answer-inner">${f.a}</div></div>
    </div>`).join('');
}

function toggleFAQ(id) {
  document.getElementById(id).classList.toggle('open');
}

function animateTrustCounters() {
  document.querySelectorAll('.trust-number[data-count]').forEach(el => {
    const target = parseInt(el.dataset.count);
    let current = 0;
    const step = Math.ceil(target / 60);
    const timer = setInterval(() => {
      current += step;
      if (current >= target) { current = target; clearInterval(timer); }
      el.textContent = current.toLocaleString() + (el.closest('.trust-badge').querySelector('.trust-label').textContent.includes('%') ? '%' : '+');
    }, 30);
  });
}

// ============================================================
// 11. SEARCH
// ============================================================
function initSearch() {
  const headerInput = document.getElementById('header-search-input');
  const homeInput = document.getElementById('home-search-input');

  [headerInput, homeInput].forEach(input => {
    if (!input) return;
    const resultsId = input.id === 'header-search-input' ? 'header-search-results' : 'home-search-results';
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      const resultsEl = document.getElementById(resultsId);
      if (q.length < 2) { resultsEl.classList.add('hidden'); return; }
      const matches = PRODUCTS.filter(p => p.name.toLowerCase().includes(q) || p.category.includes(q)).slice(0, 8);
      if (matches.length === 0) { resultsEl.innerHTML = '<div style="padding:16px;color:var(--color-text-muted);text-align:center;">No results found</div>'; }
      else {
        resultsEl.innerHTML = matches.map(p => `
          <div class="search-result-item" onclick="openProductDetail('${p.id}')">
            <span class="sr-emoji">${p.emoji}</span>
            <div class="sr-info"><div class="sr-name">${p.name}</div><div class="sr-cat">${CATEGORIES.find(c=>c.id===p.category)?.name||''}</div></div>
            <span class="sr-price">৳${p.price}</span>
          </div>`).join('');
      }
      resultsEl.classList.remove('hidden');
    });
    input.addEventListener('blur', () => { setTimeout(() => document.getElementById(resultsId).classList.add('hidden'), 200); });
  });
}

// ============================================================
// 12. SHOP / PRODUCTS PAGE
// ============================================================
function renderShop() {
  const filter = state.shopFilter;
  const sort = document.getElementById('shop-sort-select')?.value || 'popular';
  const search = document.getElementById('shop-search')?.value?.toLowerCase() || '';

  // Filter buttons
  const filterContainer = document.getElementById('shop-filter-cats');
  filterContainer.innerHTML = `<button class="filter-btn ${filter==='all'?'active':''}" onclick="state.shopFilter='all';renderShop();">All Products</button>` +
    CATEGORIES.map(c => `<button class="filter-btn ${filter===c.id?'active':''}" onclick="state.shopFilter='${c.id}';renderShop();">${c.icon} ${c.name}</button>`).join('');

  let filtered = filter === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.category === filter);
  if (search) filtered = filtered.filter(p => p.name.toLowerCase().includes(search));

  // Sort
  if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (sort === 'newest') filtered.reverse();

  document.getElementById('shop-title').textContent = filter === 'all' ? 'All Products' : (CATEGORIES.find(c => c.id === filter)?.name || 'Products');
  document.getElementById('shop-products-grid').innerHTML = filtered.length
    ? filtered.map(p => renderProductCard(p)).join('')
    : '<p style="color:var(--color-text-muted);grid-column:1/-1;text-align:center;padding:40px;">No products found.</p>';
}

// ============================================================
// 13. PRODUCT DETAIL
// ============================================================
function openProductDetail(productId) {
  const product = PRODUCTS.find(p => p.id === productId);
  if (!product) return;
  state.currentProduct = product;

  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  document.getElementById('view-product-detail').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  updateSEO('product-detail');
  location.hash = 'product/' + productId;

  // Breadcrumbs
  const catName = CATEGORIES.find(c => c.id === product.category)?.name || '';
  document.getElementById('pd-breadcrumbs').innerHTML = `<a href="#home" onclick="navigateTo('home')">Home</a><span class="bc-sep">›</span><a href="#products" onclick="navigateToCategory('${product.category}')">${catName}</a><span class="bc-sep">›</span><span>${product.name}</span>`;

  // Image
  document.getElementById('pd-image').textContent = product.emoji;

  // Info
  const isWishlisted = state.wishlist.includes(product.id);
  document.getElementById('pd-info').innerHTML = `
    <div class="pd-category">${catName}</div>
    <h1>${product.name}</h1>
    <div class="pd-meta">
      <div class="pd-meta-item">⚡ <strong>${product.delivery}</strong></div>
      <div class="pd-meta-item">⭐ <strong>${product.rating}/5</strong></div>
      <div class="pd-meta-item">✅ <strong>Available</strong></div>
    </div>
    <div class="pd-price">৳${product.price} <span class="price-label">BDT</span></div>
    <p class="pd-description">${product.description}</p>
    <div class="pd-benefits">${product.benefits.map(b => `<div class="pd-benefit"><span class="ben-icon">${b.split(' ')[0]}</span><span>${b.split(' ').slice(1).join(' ')}</span></div>`).join('')}</div>
    ${product.idLabel ? `
    <div class="pd-requirements">
      <h3>Requirements</h3>
      <label>${product.idLabel}</label>
      <input type="text" id="pd-user-input" placeholder="${product.idPlaceholder}">
    </div>` : ''}
    <div class="pd-delivery">
      <h3>📦 Delivery Information</h3>
      <p><strong>Method:</strong> ${product.category === 'giftcards' ? 'Instant Code Delivery' : product.category === 'webservices' ? 'Manual Processing' : 'Account Activation'}<br>
      <strong>Estimated Time:</strong> ${product.delivery}<br>
      <strong>Support:</strong> 24/7 via WhatsApp & Tickets</p>
    </div>
    <div class="pd-actions">
      <button class="btn btn-primary btn-lg" onclick="addCurrentToCart()">🛒 Add to Cart</button>
      <button class="btn btn-success btn-lg" onclick="addCurrentToCart(); proceedToCheckout();">⚡ Buy Now</button>
      <button class="btn btn-secondary" onclick="toggleWishlist('${product.id}')">${isWishlisted ? '❤️ Wishlisted' : '🤍 Wishlist'}</button>
    </div>`;

  // Tabs
  const tabsContainer = document.getElementById('pd-tabs-container');
  const productFaqs = product.faqs && product.faqs.length > 0 ? product.faqs : [{q:'Is this product available?',a:'Yes, this product is currently in stock and available for immediate purchase.'}];
  tabsContainer.innerHTML = `
    <div class="pd-tab-nav">
      <button class="pd-tab-btn active" onclick="switchPdTab('desc')">Description</button>
      <button class="pd-tab-btn" onclick="switchPdTab('faq')">FAQ</button>
      <button class="pd-tab-btn" onclick="switchPdTab('reviews')">Reviews</button>
    </div>
    <div class="pd-tab-content active" id="pdtab-desc"><p style="color:var(--color-text-secondary);line-height:1.7;">${product.description}</p></div>
    <div class="pd-tab-content" id="pdtab-faq">
      <div class="faq-list">${productFaqs.map((f, i) => `
        <div class="faq-item" id="pd-faq-${i}">
          <button class="faq-question" onclick="toggleFAQ('pd-faq-${i}')"><span>${f.q}</span><span class="faq-toggle">+</span></button>
          <div class="faq-answer"><div class="faq-answer-inner">${f.a}</div></div>
        </div>`).join('')}
      </div>
    </div>
    <div class="pd-tab-content" id="pdtab-reviews">
      <div class="testimonials-grid" style="grid-template-columns:1fr;">
        <div class="testimonial-card"><div class="test-stars">⭐⭐⭐⭐⭐</div><p class="test-text">"Excellent service! Received ${product.name} quickly."</p><div class="test-author">Verified Buyer</div></div>
      </div>
    </div>`;

  // Related products
  const related = (product.related || []).map(rid => PRODUCTS.find(p => p.id === rid)).filter(Boolean).slice(0, 4);
  document.getElementById('pd-related-grid').innerHTML = related.map(p => renderProductCard(p)).join('');
}

function switchPdTab(tab) {
  document.querySelectorAll('.pd-tab-btn').forEach(b => b.classList.remove('active'));
  document.querySelectorAll('.pd-tab-content').forEach(c => c.classList.remove('active'));
  event.target.classList.add('active');
  document.getElementById('pdtab-' + tab).classList.add('active');
}

// ============================================================
// 14. CART SYSTEM
// ============================================================
function toggleCart() {
  document.getElementById('cart-drawer').classList.toggle('open');
  document.getElementById('cart-overlay').classList.toggle('open');
  renderCartDrawer();
}

function addCurrentToCart() {
  const p = state.currentProduct;
  if (!p) return;
  const userInput = document.getElementById('pd-user-input')?.value || '';
  if (p.idLabel && !userInput) {
    showToast(`Please enter your ${p.idLabel}`, 'warning');
    return;
  }
  state.cart.push({ productId: p.id, name: p.name, emoji: p.emoji, price: p.price, qty: 1, userInput, option: p.idLabel ? `${p.idLabel}: ${userInput}` : '' });
  saveState();
  updateCartBadge();
  showToast(`${p.name} added to cart!`, 'success');
}

function quickAddToCart(productId) {
  const p = PRODUCTS.find(x => x.id === productId);
  if (!p) return;
  if (p.requiresId || p.idLabel) {
    openProductDetail(productId);
    return;
  }
  state.cart.push({ productId: p.id, name: p.name, emoji: p.emoji, price: p.price, qty: 1, userInput: '', option: '' });
  saveState();
  updateCartBadge();
  showToast(`${p.name} added to cart!`, 'success');
}

function addBundleToCart(bundleId) {
  const bundle = BUNDLES.find(b => b.id === bundleId);
  if (!bundle) return;
  bundle.products.forEach(pid => {
    const p = PRODUCTS.find(x => x.id === pid);
    if (p) state.cart.push({ productId: p.id, name: p.name, emoji: p.emoji, price: p.price, qty: 1, userInput: '', option: 'Bundle: ' + bundle.name });
  });
  saveState();
  updateCartBadge();
  showToast(`${bundle.name} added to cart!`, 'success');
}

function removeFromCart(index) {
  state.cart.splice(index, 1);
  saveState();
  updateCartBadge();
  renderCartDrawer();
}

function changeCartQty(index, delta) {
  state.cart[index].qty = Math.max(1, state.cart[index].qty + delta);
  saveState();
  renderCartDrawer();
}

function updateCartBadge() {
  const count = state.cart.reduce((sum, i) => sum + i.qty, 0);
  document.getElementById('cart-badge').textContent = count || '';
  document.getElementById('mob-cart-badge').textContent = count || '';
}

function getCartSubtotal() {
  return state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
}

function getDiscount() {
  if (!state.appliedPromo) return 0;
  const promo = state.appliedPromo;
  const subtotal = getCartSubtotal();
  if (promo.type === 'percent') return Math.round(subtotal * promo.value / 100);
  if (promo.type === 'fixed') return promo.value;
  return 0;
}

function renderCartDrawer() {
  const body = document.getElementById('cart-drawer-body');
  if (state.cart.length === 0) {
    body.innerHTML = '<div class="cart-empty"><div class="cart-empty-icon">🛒</div><p>Your cart is empty</p></div>';
    document.getElementById('cart-drawer-footer').style.display = 'none';
    return;
  }
  document.getElementById('cart-drawer-footer').style.display = 'block';
  body.innerHTML = state.cart.map((item, i) => `
    <div class="cart-item">
      <span class="cart-item-emoji">${item.emoji}</span>
      <div class="cart-item-info">
        <div class="cart-item-name">${item.name}</div>
        ${item.option ? `<div class="cart-item-option">${item.option}</div>` : ''}
        <div class="cart-item-price">৳${item.price * item.qty}</div>
        <div class="cart-item-qty">
          <button onclick="changeCartQty(${i}, -1)">−</button>
          <span>${item.qty}</span>
          <button onclick="changeCartQty(${i}, 1)">+</button>
        </div>
      </div>
      <button class="cart-item-remove" onclick="removeFromCart(${i})">🗑️</button>
    </div>`).join('');

  const subtotal = getCartSubtotal();
  const discount = getDiscount();
  const pointsDiscount = state.appliedPoints;
  const total = Math.max(0, subtotal - discount - pointsDiscount);
  document.getElementById('cart-subtotal-val').textContent = '৳' + subtotal;
  document.getElementById('cart-total-val').textContent = '৳' + total;
  const discRow = document.getElementById('cart-discount-row');
  if (discount > 0) { discRow.classList.remove('hidden'); document.getElementById('cart-discount-val').textContent = '-৳' + discount; }
  else discRow.classList.add('hidden');
}

// ============================================================
// 15. PROMO CODE ENGINE
// ============================================================
const PROMO_CODES = {
  'NEWUSER10': { type: 'percent', value: 10, desc: '10% off' },
  'RAMADAN20': { type: 'percent', value: 20, desc: '20% off' },
  'GAMER50': { type: 'fixed', value: 50, desc: '৳50 off' },
  'STUDENT15': { type: 'percent', value: 15, desc: '15% off' },
  'TUSHER10': { type: 'percent', value: 10, desc: '10% off' },
};

function applyPromoCode() {
  const input = document.getElementById('cart-promo-input');
  const msg = document.getElementById('cart-promo-msg');
  const code = input.value.trim().toUpperCase();
  if (PROMO_CODES[code]) {
    state.appliedPromo = { code, ...PROMO_CODES[code] };
    msg.textContent = `✅ Code "${code}" applied: ${PROMO_CODES[code].desc}`;
    msg.className = 'cart-promo-msg success';
    msg.classList.remove('hidden');
    saveState();
    renderCartDrawer();
    showToast(`Promo code ${code} applied!`, 'success');
  } else {
    msg.textContent = '❌ Invalid promo code';
    msg.className = 'cart-promo-msg error';
    msg.classList.remove('hidden');
  }
}

function applyCheckoutPromo() {
  const input = document.getElementById('checkout-promo-input');
  const msg = document.getElementById('checkout-promo-msg');
  const code = input.value.trim().toUpperCase();
  if (PROMO_CODES[code]) {
    state.appliedPromo = { code, ...PROMO_CODES[code] };
    msg.textContent = `✅ Code "${code}" applied: ${PROMO_CODES[code].desc}`;
    msg.className = 'cart-promo-msg success';
    msg.classList.remove('hidden');
    saveState();
    renderCheckout();
    showToast(`Promo code ${code} applied!`, 'success');
  } else {
    msg.textContent = '❌ Invalid promo code';
    msg.className = 'cart-promo-msg error';
    msg.classList.remove('hidden');
  }
}

// ============================================================
// 16. CHECKOUT
// ============================================================
function proceedToCheckout() {
  if (state.cart.length === 0) { showToast('Your cart is empty!', 'warning'); return; }
  toggleCart();
  navigateTo('checkout');
}

function setCheckoutMode(mode) {
  state.checkoutMode = mode;
  document.getElementById('checkout-guest-btn').classList.toggle('active', mode === 'guest');
  document.getElementById('checkout-reg-btn').classList.toggle('active', mode === 'registered');
  if (mode === 'registered' && state.profile.name) {
    document.getElementById('co-name').value = state.profile.name;
    document.getElementById('co-email').value = state.profile.email;
    document.getElementById('co-phone').value = state.profile.phone;
  }
}function selectPayment(method) {
  state.selectedPayment = method;
  document.querySelectorAll('.payment-method').forEach(m => m.classList.toggle('selected', m.dataset.method === method));
  const instr = document.getElementById('payment-instructions');
  instr.classList.remove('hidden');
  const numbers = { bkash: '+880 18843-76775 (Personal)', nagad: '+880 18843-76775 (Personal)', rocket: 'Not Available', bank: 'Not Available' };
  const names = { bkash: 'bKash', nagad: 'Nagad', rocket: 'Rocket', bank: 'Bank Transfer' };
  
  if (numbers[method] === 'Not Available') {
    instr.innerHTML = `<h4>📱 ${names[method]} Payment</h4><p style="color:var(--color-danger);font-weight:600;margin-top:8px;">This payment method is temporarily unavailable. Please pay using bKash or Nagad.</p>`;
    document.getElementById('checkout-trx-card').style.display = 'none';
    state.selectedPayment = null;
    return;
  }
  
  instr.innerHTML = `<h4>📱 ${names[method]} Payment Instructions</h4><p>Send the exact amount to:</p><div class="copy-number" onclick="navigator.clipboard.writeText('${numbers[method]}');showToast('Copied!','success');">${numbers[method]} 📋</div><p>After sending, note your <strong>Transaction ID</strong> and enter it below.</p>`;
  document.getElementById('checkout-trx-card').style.display = 'block';

  // Show points card if user has points
  if (state.loyalty.points > 0) {
    document.getElementById('checkout-points-card').style.display = 'block';
    document.getElementById('co-points-balance').textContent = state.loyalty.points;
    document.getElementById('co-points-value').textContent = '৳' + Math.floor(state.loyalty.points / 100 * 20);
  }
}
function redeemPoints() {
  const maxDiscount = Math.floor(state.loyalty.points / 100 * 20);
  state.appliedPoints = maxDiscount;
  saveState();
  renderCheckout();
  showToast(`Redeemed ${state.loyalty.points} points for ৳${maxDiscount} discount!`, 'success');
}

function renderCheckout() {
  const list = document.getElementById('checkout-items-list');
  list.innerHTML = state.cart.map(item => `<div class="os-item"><span class="os-name">${item.emoji} ${item.name} × ${item.qty}</span><span>৳${item.price * item.qty}</span></div>`).join('');

  const subtotal = getCartSubtotal();
  const discount = getDiscount();
  const pointsDiscount = state.appliedPoints || 0;
  const total = Math.max(0, subtotal - discount - pointsDiscount);

  document.getElementById('co-subtotal').textContent = '৳' + subtotal;
  document.getElementById('co-total').textContent = '৳' + total;

  const discRow = document.getElementById('co-discount-row');
  if (discount > 0) { discRow.classList.remove('hidden'); document.getElementById('co-discount').textContent = '-৳' + discount; }
  else discRow.classList.add('hidden');

  const ptsRow = document.getElementById('co-points-row');
  if (pointsDiscount > 0) { ptsRow.classList.remove('hidden'); document.getElementById('co-points-discount').textContent = '-৳' + pointsDiscount; }
  else ptsRow.classList.add('hidden');

  // Countdown timer
  startCheckoutCountdown();
}

function startCheckoutCountdown() {
  const el = document.getElementById('checkout-countdown');
  if (!el) return;
  let timeLeft = 3600;
  const tick = () => {
    const m = Math.floor(timeLeft / 60), s = timeLeft % 60;
    el.textContent = `${m}:${s.toString().padStart(2, '0')} left`;
    timeLeft--;
    if (timeLeft >= 0) setTimeout(tick, 1000);
  };
  tick();
}

function placeOrder() {
  const name = document.getElementById('co-name').value.trim();
  const email = document.getElementById('co-email').value.trim();
  const phone = document.getElementById('co-phone').value.trim();
  const trxId = document.getElementById('co-trxid')?.value.trim();

  if (!name || !email || !phone) { showToast('Please fill in all required fields.', 'warning'); return; }
  if (!state.selectedPayment) { showToast('Please select a payment method.', 'warning'); return; }
  if (!trxId) { showToast('Please enter your Transaction ID.', 'warning'); return; }

  // Fraud check: duplicate TrxID
  if (state.usedTrxIds.includes(trxId.toUpperCase())) {
    showToast('This Transaction ID has already been used. Please check your ID.', 'error');
    return;
  }
  // Fraud check: pattern
  if (trxId.length < 6) {
    showToast('Transaction ID seems invalid. Please enter a valid ID.', 'error');
    return;
  }

  const subtotal = getCartSubtotal();
  const discount = getDiscount();
  const pointsDiscount = state.appliedPoints || 0;
  const total = Math.max(0, subtotal - discount - pointsDiscount);

  // Generate order
  const orderId = 'TGD-2026-' + String(state.orders.length + 1).padStart(6, '0');
  const order = {
    id: orderId,
    items: [...state.cart],
    name, email, phone,
    payment: state.selectedPayment,
    trxId: trxId.toUpperCase(),
    subtotal, discount, pointsDiscount, total,
    status: 'pending',
    date: new Date().toISOString(),
    deliveryKey: null,
    notes: document.getElementById('co-notes')?.value || '',
    promo: state.appliedPromo?.code || null,
  };

  state.orders.push(order);
  state.usedTrxIds.push(trxId.toUpperCase());

  // Loyalty points
  const earnedPoints = Math.floor(total / 100) * 10;
  state.loyalty.points += earnedPoints;
  state.loyalty.totalSpent += total;
  state.loyalty.orderCount++;

  // Update tier
  if (state.loyalty.orderCount >= 25) state.loyalty.tier = 'vip';
  else if (state.loyalty.orderCount >= 10) state.loyalty.tier = 'gold';
  else if (state.loyalty.orderCount >= 3) state.loyalty.tier = 'silver';

  // If points were redeemed, subtract
  if (pointsDiscount > 0) {
    state.loyalty.points = Math.max(0, state.loyalty.points - Math.ceil(pointsDiscount / 20 * 100));
  }

  // Clear cart
  state.cart = [];
  state.appliedPromo = null;
  state.appliedPoints = 0;
  state.selectedPayment = null;
  state.abandonedCart = false;

  saveState();
  updateCartBadge();

  showToast(`Order placed successfully! Order ID: ${orderId}`, 'success');
  showToast(`You earned ${earnedPoints} loyalty points!`, 'info');

  // Show success and redirect
  setTimeout(() => {
    navigateTo('track');
    document.getElementById('track-id').value = orderId;
    document.getElementById('track-email').value = email;
  }, 500);
}

// ============================================================
// 17. ORDER TRACKING
// ============================================================
function trackOrder() {
  const orderId = document.getElementById('track-id').value.trim().toUpperCase();
  const email = document.getElementById('track-email').value.trim();

  if (!orderId) { showToast('Please enter an Order ID.', 'warning'); return; }

  const order = state.orders.find(o => o.id.toUpperCase() === orderId);
  if (!order) {
    document.getElementById('track-result').classList.remove('hidden');
    document.getElementById('track-result').innerHTML = `<div class="track-timeline" style="text-align:center;"><p style="font-size:16px;color:var(--color-danger);">❌ Order not found.</p><p style="color:var(--color-text-muted);margin-top:8px;">Please check your Order ID and try again.</p></div>`;
    return;
  }

  const statuses = ['pending', 'processing', 'completed'];
  const statusIndex = statuses.indexOf(order.status);
  const labels = { pending: 'Order Placed', processing: 'Processing', completed: 'Completed', cancelled: 'Cancelled', refunded: 'Refunded' };
  const descs = { pending: 'Your order has been received and is awaiting payment verification.', processing: 'Payment verified. Your order is being processed.', completed: 'Order completed! Your product has been delivered.', cancelled: 'This order has been cancelled.', refunded: 'This order has been refunded.' };

  const timeline = ['pending', 'processing', 'completed'].map((s, i) => {
    let cls = '';
    if (i < statusIndex) cls = 'completed';
    else if (i === statusIndex) cls = 'active';
    return `<div class="timeline-step ${cls}">
      <div class="timeline-dot">${cls === 'completed' ? '✓' : i + 1}</div>
      <div class="timeline-info">
        <div class="tl-title">${labels[s]}</div>
        <div class="tl-desc">${descs[s]}</div>
      </div>
    </div>`;
  }).join('');

  const keySection = order.status === 'completed' && order.deliveryKey
    ? `<div style="margin-top:20px;padding:16px;background:rgba(34,197,94,0.1);border:1px solid rgba(34,197,94,0.2);border-radius:var(--radius-md);"><h4 style="color:var(--color-success);margin-bottom:8px;">🔑 Your Product Key / Credential</h4><p style="font-size:16px;font-weight:700;letter-spacing:1px;">${order.deliveryKey}</p></div>` : '';

  document.getElementById('track-result').classList.remove('hidden');
  document.getElementById('track-result').innerHTML = `
    <div class="track-timeline">
      <div style="margin-bottom:20px;">
        <p style="font-size:13px;color:var(--color-text-muted);">Order ID</p>
        <p style="font-size:18px;font-weight:800;">${order.id}</p>
        <p style="font-size:13px;color:var(--color-text-muted);margin-top:4px;">${new Date(order.date).toLocaleString()}</p>
      </div>
      ${timeline}
      ${keySection}
    </div>`;
}

// ============================================================
// 18. DASHBOARD
// ============================================================
function renderDashboard() {
  // Check abandoned checkout
  if (state.cart.length > 0) {
    document.getElementById('abandoned-banner').classList.remove('hidden');
    state.abandonedCart = true;
  } else {
    document.getElementById('abandoned-banner').classList.add('hidden');
  }

  // Orders
  const ordersList = document.getElementById('dash-orders-list');
  if (state.orders.length === 0) {
    ordersList.innerHTML = '<p style="color:var(--color-text-muted);">No orders yet.</p>';
  } else {
    ordersList.innerHTML = state.orders.slice().reverse().map(o => `
      <div class="order-item">
        <div><div class="oi-id">${o.id}</div><div style="font-size:12px;color:var(--color-text-muted);">${new Date(o.date).toLocaleDateString()}</div></div>
        <div class="oi-product">${o.items.map(i => i.name).join(', ')}</div>
        <span class="oi-status ${o.status}">${o.status.charAt(0).toUpperCase() + o.status.slice(1)}</span>
        <div style="text-align:right;">
          <div style="font-weight:700;">৳${o.total}</div>
          <button class="btn btn-outline btn-sm" style="margin-top:4px;" onclick="document.getElementById('track-id').value='${o.id}';navigateTo('track');trackOrder();">Track</button>
        </div>
      </div>`).join('');
  }

  // Downloads
  const downloads = state.orders.filter(o => o.status === 'completed' && o.deliveryKey);
  document.getElementById('dash-downloads-list').innerHTML = downloads.length
    ? downloads.map(o => `<div class="order-item"><div class="oi-id">${o.id}</div><div>${o.items.map(i=>i.name).join(', ')}</div><div style="color:var(--color-success);font-weight:700;">${o.deliveryKey}</div><div></div></div>`).join('')
    : '<p style="color:var(--color-text-muted);">Completed orders with digital keys will appear here.</p>';

  // Tickets
  renderDashTickets();

  // Referral
  document.getElementById('ref-code-display').textContent = state.referral.code;
  document.getElementById('ref-invited').textContent = state.referral.invited;
  document.getElementById('ref-orders').textContent = state.referral.successOrders;
  document.getElementById('ref-earnings').textContent = '৳' + state.referral.earnings;

  // Points
  document.getElementById('points-display').textContent = state.loyalty.points;
  const tierBadge = document.getElementById('tier-badge-display');
  const tiers = { bronze: '🥉 Bronze Member', silver: '🥈 Silver Member', gold: '🥇 Gold Member', vip: '💎 VIP Member' };
  tierBadge.textContent = tiers[state.loyalty.tier] || tiers.bronze;
  tierBadge.className = 'tier-badge ' + state.loyalty.tier;

  // Profile
  if (state.profile.name) {
    document.getElementById('profile-name').value = state.profile.name;
    document.getElementById('profile-email').value = state.profile.email;
    document.getElementById('profile-phone').value = state.profile.phone;
    document.getElementById('profile-gameid').value = state.profile.gameId;
    document.getElementById('profile-payment').value = state.profile.payment;
  }

  // Wishlist
  const wishlistGrid = document.getElementById('dash-wishlist-grid');
  if (state.wishlist.length === 0) {
    wishlistGrid.innerHTML = '<p style="color:var(--color-text-muted);">Your wishlist is empty.</p>';
  } else {
    const wishProducts = state.wishlist.map(wid => PRODUCTS.find(p => p.id === wid)).filter(Boolean);
    wishlistGrid.innerHTML = wishProducts.map(p => renderProductCard(p)).join('');
  }
}

function switchDashTab(tab) {
  state.dashTab = tab;
  document.querySelectorAll('.dash-nav-item').forEach(n => n.classList.toggle('active', n.dataset.dash === tab));
  document.querySelectorAll('.dash-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('dash-' + tab).classList.add('active');
}

function saveProfile() {
  state.profile.name = document.getElementById('profile-name').value;
  state.profile.email = document.getElementById('profile-email').value;
  state.profile.phone = document.getElementById('profile-phone').value;
  state.profile.gameId = document.getElementById('profile-gameid').value;
  state.profile.payment = document.getElementById('profile-payment').value;
  saveState();
  showToast('Profile saved!', 'success');
}

function toggleWishlist(productId) {
  const idx = state.wishlist.indexOf(productId);
  if (idx >= 0) { state.wishlist.splice(idx, 1); showToast('Removed from wishlist', 'info'); }
  else { state.wishlist.push(productId); showToast('Added to wishlist!', 'success'); }
  saveState();
}

function copyReferralCode() {
  navigator.clipboard.writeText(state.referral.code);
  showToast('Referral code copied!', 'success');
}

// ============================================================
// 19. SUPPORT TICKETS
// ============================================================
function createTicket() {
  const subject = document.getElementById('ticket-subject').value.trim();
  const category = document.getElementById('ticket-category').value;
  const priority = document.getElementById('ticket-priority').value;
  const message = document.getElementById('ticket-message').value.trim();

  if (!subject || !message) { showToast('Please fill in subject and message.', 'warning'); return; }

  const ticket = {
    id: 'TKT-' + String(state.tickets.length + 1).padStart(4, '0'),
    subject, category, priority,
    status: 'open',
    messages: [{ sender: 'user', text: message, time: new Date().toISOString() }],
    date: new Date().toISOString(),
  };
  state.tickets.push(ticket);
  saveState();

  // Clear form
  document.getElementById('ticket-subject').value = '';
  document.getElementById('ticket-message').value = '';

  showToast(`Ticket ${ticket.id} created!`, 'success');
  renderDashTickets();

  // Auto-reply simulation after 10 seconds
  setTimeout(() => {
    const t = state.tickets.find(x => x.id === ticket.id);
    if (t) {
      t.messages.push({ sender: 'support', text: `Thank you for contacting us. Your ticket regarding "${t.subject}" has been received. Our team will review your issue and respond as soon as possible. Ticket ID: ${t.id}`, time: new Date().toISOString() });
      t.status = 'pending';
      saveState();
      renderDashTickets();
      showToast('Support team has replied to your ticket!', 'info');
    }
  }, 10000);
}

function renderDashTickets() {
  const list = document.getElementById('dash-tickets-list');
  if (state.tickets.length === 0) {
    list.innerHTML = '<p style="color:var(--color-text-muted);margin-top:16px;">No tickets yet.</p>';
    return;
  }
  list.innerHTML = state.tickets.slice().reverse().map(t => `
    <div class="ticket-item" onclick="viewTicket('${t.id}')">
      <div class="ti-header">
        <span class="ti-id">${t.id}</span>
        <span class="ti-status ${t.status}">${t.status}</span>
      </div>
      <div class="ti-subject">${t.subject}</div>
      <div class="ti-preview">${t.category} • ${t.priority} priority • ${new Date(t.date).toLocaleDateString()}</div>
    </div>`).join('');
}

function viewTicket(ticketId) {
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;

  const list = document.getElementById('dash-tickets-list');
  list.innerHTML = `
    <div class="ticket-chat">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
        <div><h3>${ticket.subject}</h3><p style="font-size:12px;color:var(--color-text-muted);">${ticket.id} • ${ticket.category} • ${ticket.priority}</p></div>
        <button class="btn btn-secondary btn-sm" onclick="renderDashTickets()">← Back</button>
      </div>
      <div class="tc-messages">${ticket.messages.map(m => `
        <div class="tc-message ${m.sender}">
          <div class="tc-sender">${m.sender === 'user' ? 'You' : '🎧 Support'}</div>
          <div class="tc-bubble">${m.text}</div>
          <div class="tc-time">${new Date(m.time).toLocaleString()}</div>
        </div>`).join('')}
      </div>
      <div class="tc-input">
        <input type="text" id="tc-reply-input" placeholder="Type a reply..." class="form-group" style="margin:0;">
        <button class="btn btn-primary" onclick="replyToTicket('${ticketId}')">Send</button>
      </div>
    </div>`;
}

function replyToTicket(ticketId) {
  const input = document.getElementById('tc-reply-input');
  const text = input.value.trim();
  if (!text) return;
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;
  ticket.messages.push({ sender: 'user', text, time: new Date().toISOString() });
  ticket.status = 'open';
  saveState();
  input.value = '';
  viewTicket(ticketId);
}

// ============================================================
// 20. ADMIN PANEL
// ============================================================
function renderAdmin() {
  // Stats
  const totalOrders = state.orders.length;
  const revenue = state.orders.filter(o => o.status === 'completed').reduce((s, o) => s + o.total, 0);
  const pending = state.orders.filter(o => o.status === 'pending').length;
  const completed = state.orders.filter(o => o.status === 'completed').length;
  const tickets = state.tickets.filter(t => t.status !== 'closed').length;

  document.getElementById('admin-stats-grid').innerHTML = `
    <div class="admin-stat"><div class="as-icon">📦</div><div class="as-value">${totalOrders}</div><div class="as-label">Total Orders</div></div>
    <div class="admin-stat"><div class="as-icon">💰</div><div class="as-value">৳${revenue}</div><div class="as-label">Revenue</div></div>
    <div class="admin-stat"><div class="as-icon">⏳</div><div class="as-value">${pending}</div><div class="as-label">Pending</div></div>
    <div class="admin-stat"><div class="as-icon">✅</div><div class="as-value">${completed}</div><div class="as-label">Completed</div></div>
    <div class="admin-stat"><div class="as-icon">🎫</div><div class="as-value">${tickets}</div><div class="as-label">Open Tickets</div></div>`;

  // Orders
  document.getElementById('admin-orders-list').innerHTML = state.orders.length === 0
    ? '<p style="color:var(--color-text-muted);">No orders yet.</p>'
    : state.orders.slice().reverse().map(o => `
      <div class="admin-order-row">
        <span style="font-weight:700;">${o.id}</span>
        <span>${o.items.map(i => i.name).join(', ')} — ${o.name}</span>
        <span>৳${o.total} (${o.payment})</span>
        <span class="oi-status ${o.status}">${o.status}</span>
        <div class="aor-actions">
          ${o.status === 'pending' ? `<button class="btn btn-success btn-sm" onclick="adminApprove('${o.id}')">✅ Approve</button><button class="btn btn-danger btn-sm" onclick="adminReject('${o.id}')">❌ Reject</button>` : ''}
          ${o.status === 'completed' ? `<button class="btn btn-outline btn-sm" onclick="adminRefund('${o.id}')">💸 Refund</button>` : ''}
        </div>
      </div>`).join('');

  // Products list
  document.getElementById('admin-products-list').innerHTML = PRODUCTS.map(p => `
    <div class="admin-order-row">
      <span>${p.emoji}</span>
      <span style="font-weight:600;">${p.name}</span>
      <span>৳${p.price}</span>
      <span>${CATEGORIES.find(c=>c.id===p.category)?.name || p.category}</span>
      <div class="aor-actions">
        <button class="btn btn-outline btn-sm" onclick="adminDeleteProduct('${p.id}')">🗑️ Delete</button>
      </div>
    </div>`).join('');

  // Tickets
  document.getElementById('admin-tickets-list').innerHTML = state.tickets.length === 0
    ? '<p style="color:var(--color-text-muted);">No tickets.</p>'
    : state.tickets.slice().reverse().map(t => `
      <div class="ticket-item">
        <div class="ti-header"><span class="ti-id">${t.id}</span><span class="ti-status ${t.status}">${t.status}</span></div>
        <div class="ti-subject">${t.subject}</div>
        <div class="ti-preview">${t.category} • ${t.priority} • ${t.messages.length} messages</div>
        <div style="margin-top:8px;display:flex;gap:6px;">
          <input type="text" id="admin-reply-${t.id}" placeholder="Reply..." style="flex:1;padding:8px 12px;background:rgba(255,255,255,0.04);border:var(--glass-border);border-radius:var(--radius-sm);color:var(--color-text);font-size:13px;">
          <button class="btn btn-primary btn-sm" onclick="adminReplyTicket('${t.id}')">Send</button>
          <button class="btn btn-secondary btn-sm" onclick="adminCloseTicket('${t.id}')">Close</button>
        </div>
      </div>`).join('');

  // Metrics
  const aov = totalOrders > 0 ? Math.round(state.orders.reduce((s, o) => s + o.total, 0) / totalOrders) : 0;
  const returning = state.loyalty.orderCount > 1 ? 'Yes' : 'No';
  const abandoned = state.abandonedCart ? 1 : 0;
  document.getElementById('admin-metrics-content').innerHTML = `
    <div class="admin-stats-grid" style="grid-template-columns:repeat(3,1fr);">
      <div class="admin-stat"><div class="as-icon">💵</div><div class="as-value">৳${aov}</div><div class="as-label">Avg Order Value</div></div>
      <div class="admin-stat"><div class="as-icon">🔄</div><div class="as-value">${returning}</div><div class="as-label">Returning Customer</div></div>
      <div class="admin-stat"><div class="as-icon">🛒</div><div class="as-value">${abandoned}</div><div class="as-label">Abandoned Carts</div></div>
      <div class="admin-stat"><div class="as-icon">🏆</div><div class="as-value">${state.loyalty.points}</div><div class="as-label">Loyalty Points Issued</div></div>
      <div class="admin-stat"><div class="as-icon">🤝</div><div class="as-value">${state.referral.successOrders}</div><div class="as-label">Referral Orders</div></div>
      <div class="admin-stat"><div class="as-icon">🎟️</div><div class="as-value">${state.appliedPromo?.code || 'None'}</div><div class="as-label">Last Coupon Used</div></div>
    </div>`;
}

function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab').forEach(t => t.classList.toggle('active', t.dataset.atab === tab));
  document.querySelectorAll('.admin-panel').forEach(p => p.classList.remove('active'));
  document.getElementById('admin-' + tab).classList.add('active');
}

function adminApprove(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  order.status = 'completed';
  // Generate delivery key
  order.deliveryKey = 'KEY-' + Math.random().toString(36).substring(2, 10).toUpperCase() + '-' + Math.random().toString(36).substring(2, 6).toUpperCase();
  saveState();
  renderAdmin();
  showToast(`Order ${orderId} approved and delivered!`, 'success');
}

function adminReject(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  order.status = 'cancelled';
  saveState();
  renderAdmin();
  showToast(`Order ${orderId} rejected.`, 'warning');
}

function adminRefund(orderId) {
  const order = state.orders.find(o => o.id === orderId);
  if (!order) return;
  order.status = 'refunded';
  saveState();
  renderAdmin();
  showToast(`Order ${orderId} refunded.`, 'info');
}

function adminAddProduct() {
  const name = document.getElementById('ap-name').value.trim();
  const category = document.getElementById('ap-category').value;
  const price = parseInt(document.getElementById('ap-price').value);
  const emoji = document.getElementById('ap-emoji').value || '📦';
  const delivery = document.getElementById('ap-delivery').value || '10-30 Min';
  const desc = document.getElementById('ap-desc').value || '';

  if (!name || !price) { showToast('Product name and price are required.', 'warning'); return; }

  const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const product = { id, name, category, emoji, price, delivery, rating: 4.5, badge: 'new', requiresId: false, idLabel: 'Email', idPlaceholder: 'your@email.com', description: desc || name, benefits: ['⚡ Fast Delivery','🎯 Premium Quality','🔒 Secure','🌍 Available'], faqs: [], related: [] };

  PRODUCTS.push(product);
  // Save custom products
  const existing = JSON.parse(localStorage.getItem('tgd_custom_products') || '[]');
  existing.push(product);
  localStorage.setItem('tgd_custom_products', JSON.stringify(existing));

  // Clear form
  ['ap-name','ap-price','ap-emoji','ap-delivery','ap-desc'].forEach(id => document.getElementById(id).value = '');

  renderAdmin();
  showToast(`Product "${name}" added!`, 'success');
}

function adminDeleteProduct(productId) {
  PRODUCTS = PRODUCTS.filter(p => p.id !== productId);
  const custom = JSON.parse(localStorage.getItem('tgd_custom_products') || '[]');
  localStorage.setItem('tgd_custom_products', JSON.stringify(custom.filter(p => p.id !== productId)));
  renderAdmin();
  showToast('Product deleted.', 'info');
}

function adminReplyTicket(ticketId) {
  const input = document.getElementById('admin-reply-' + ticketId);
  const text = input.value.trim();
  if (!text) return;
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;
  ticket.messages.push({ sender: 'support', text, time: new Date().toISOString() });
  ticket.status = 'pending';
  saveState();
  input.value = '';
  renderAdmin();
  showToast(`Reply sent to ${ticketId}`, 'success');
}

function adminCloseTicket(ticketId) {
  const ticket = state.tickets.find(t => t.id === ticketId);
  if (!ticket) return;
  ticket.status = 'closed';
  saveState();
  renderAdmin();
  showToast(`Ticket ${ticketId} closed.`, 'info');
}

// ============================================================
// 21. BLOG
// ============================================================
function renderBlogGrid() {
  document.getElementById('blog-full-grid').innerHTML = BLOG_ARTICLES.map(a => renderBlogCard(a)).join('');
}

function openBlogArticle(articleId) {
  const article = BLOG_ARTICLES.find(a => a.id === articleId);
  if (!article) return;
  state.currentBlogArticle = article;

  document.querySelectorAll('.view-section').forEach(s => s.classList.remove('active'));
  document.getElementById('view-blog-article').classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  location.hash = 'blog/' + articleId;
  document.title = `${article.title} | Tusher Gaming & Digital Blog`;

  document.getElementById('ba-breadcrumbs').innerHTML = `<a href="#home" onclick="navigateTo('home')">Home</a><span class="bc-sep">›</span><a href="#blog" onclick="navigateTo('blog')">Blog</a><span class="bc-sep">›</span><span>${article.title}</span>`;

  document.getElementById('blog-article-content').innerHTML = `
    <h1>${article.title}</h1>
    <div class="blog-article-meta">${article.date} • ${article.readTime} • ${article.category}</div>
    <div class="article-body">${article.content}</div>`;

  // Sidebar
  const cats = [...new Set(BLOG_ARTICLES.map(a => a.category))];
  document.getElementById('blog-sidebar-cats').innerHTML = cats.map(c => `<a href="#blog" style="display:block;padding:6px 0;font-size:13px;color:var(--color-text-secondary);">${c}</a>`).join('');
  document.getElementById('blog-sidebar-popular').innerHTML = BLOG_ARTICLES.slice(0, 4).map(a => `<a href="#blog/${a.id}" onclick="openBlogArticle('${a.id}')" style="display:block;padding:6px 0;font-size:13px;color:var(--color-text-secondary);">${a.title}</a>`).join('');
}

// ============================================================
// 22. LEGAL
// ============================================================
function renderLegal() {
  const tab = state.currentLegalTab;
  document.querySelectorAll('.legal-tab').forEach(t => t.classList.remove('active'));
  const page = LEGAL_PAGES[tab];
  if (page) {
    document.getElementById('legal-content').innerHTML = page.content;
  }
}

function switchLegalTab(tab) {
  state.currentLegalTab = tab;
  document.querySelectorAll('.legal-tab').forEach(t => {
    t.classList.toggle('active', t.textContent.toLowerCase().includes(tab.replace('acceptable', 'acceptable')));
  });
  renderLegal();
}

// ============================================================
// 23. NEWSLETTER & CONTACT
// ============================================================
function subscribeNewsletter() {
  const email = document.getElementById('newsletter-email').value.trim();
  if (!email) { showToast('Please enter your email.', 'warning'); return; }
  showToast('Subscribed successfully! 🎉', 'success');
  document.getElementById('newsletter-email').value = '';
}

function submitContact() {
  const name = document.getElementById('contact-name').value.trim();
  const email = document.getElementById('contact-email').value.trim();
  const message = document.getElementById('contact-message').value.trim();
  if (!name || !email || !message) { showToast('Please fill in all fields.', 'warning'); return; }
  showToast('Message sent! We\'ll get back to you soon.', 'success');
  ['contact-name','contact-email','contact-subject','contact-message'].forEach(id => document.getElementById(id).value = '');
}

// ============================================================
// 24. MISC HELPERS
// ============================================================
function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function toggleMobileMenu() {
  // Simple: navigate to products as a quick mobile menu
  const nav = document.getElementById('desktop-nav');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  nav.style.position = 'absolute';
  nav.style.top = '100%';
  nav.style.left = '0';
  nav.style.right = '0';
  nav.style.flexDirection = 'column';
  nav.style.background = 'rgba(11,17,32,0.98)';
  nav.style.padding = '16px';
  nav.style.borderBottom = 'var(--glass-border)';
  nav.style.zIndex = '999';
}

// ============================================================
// 25. INITIALIZATION
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
  loadState();
  initParticles();
  renderHome();
  initSearch();
  updateCartBadge();
  renderLegal();

  // Full FAQ page
  renderFAQs('faq-full-list', FAQS);

  // Handle initial hash
  const hash = location.hash.slice(1) || 'home';
  if (hash !== 'home') {
    if (hash.startsWith('product/')) openProductDetail(hash.split('/')[1]);
    else if (hash.startsWith('blog/')) openBlogArticle(hash.split('/')[1]);
    else navigateTo(hash);
  }
});

// Storage sync listener for admin updates in multi-tab simulation
window.addEventListener('storage', (e) => {
  if (e.key === 'tgd_state') {
    loadState();
    updateCartBadge();
    const activeView = document.querySelector('.view-section.active')?.id.replace('view-', '');
    if (activeView === 'dashboard') renderDashboard();
    if (activeView === 'track') trackOrder();
  }
  if (e.key === 'tgd_custom_products') {
    const cpStr = localStorage.getItem('tgd_custom_products');
    if (cpStr) {
      const cp = JSON.parse(cpStr);
      cp.forEach(p => {
        const idx = PRODUCTS.findIndex(x => x.id === p.id);
        if (idx >= 0) {
          PRODUCTS[idx] = p;
        } else {
          PRODUCTS.push(p);
        }
      });
      // Filter out deleted custom products
      const originalIds = ['pubg-uc','freefire','mlbb','valorant','steam-wallet','genshin','hok','coc','chatgpt','canva','spotify','youtube-premium','netflix','grammarly','notion','ms365','google-play','apple-gc','steam-gc','ps-giftcard','xbox-gc','amazon-gc','windows-key','office-key','antivirus','vpn','domain','hosting','vps','ssl','ai-tools','productivity','design-tools','business-tools'];
      PRODUCTS = PRODUCTS.filter(p => {
        if (originalIds.includes(p.id)) return true;
        return cp.find(c => c.id === p.id);
      });
    }
  }
});
