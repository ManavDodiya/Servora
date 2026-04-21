// Servora Prototype - Main App Logic
const app = document.getElementById('app');

// --- Mock Data ---
const currentUser = {
  name: 'Alex Thompson',
  avatar: '/assets/workers/profile.png',
  location: 'Ahmedabad'
};

const workers = [
  {
    id: 'w1',
    name: 'Rajesh Kumar',
    category: 'Plumber',
    rating: 4.9,
    reviews: 1240,
    experience: '8 Years',
    response_time: '< 1hr',
    distance: '1.2 KM',
    title: 'Senior Plumbing Specialist',
    price: 199,
    avatar: '/assets/workers/rajesh.png',
    services: [
      { name: 'Pipe Leak Repair', price: 499, description: 'Includes material inspection' },
      { name: 'Tap Installation', price: 299, description: 'Standard & Designer fittings' },
      { name: 'Full Bathroom Check', price: 899, description: 'Complete audit of all outlets' }
    ],
    verified: true
  },
  {
    id: 'w2',
    name: 'Amit Sharma',
    category: 'Plumber',
    rating: 4.7,
    reviews: 840,
    experience: '5 Years',
    response_time: '< 2hr',
    distance: '2.5 KM',
    title: 'Pipe Specialist & New Installations',
    price: 249,
    avatar: '/assets/workers/amit.png',
    services: [
      { name: 'AC Maintenance', price: 599, description: 'Deep cleaning and gas refill' }
    ],
    verified: true
  },
  {
    id: 'w3',
    name: 'Suresh Varma',
    category: 'Plumber',
    rating: 4.8,
    reviews: 950,
    experience: '15 Years',
    response_time: '< 1hr',
    distance: '0.8 KM',
    title: 'Clog Removal & Drainage Expert',
    price: 299,
    avatar: '/assets/workers/suresh.png',
    services: [
      { name: 'Deep Cleaning', price: 1499, description: 'Complete home deep cleaning' }
    ],
    verified: true
  }
];

const bookings = [
  {
    id: 'b1',
    worker: workers[0],
    service: 'Deep Home Cleaning',
    date: 'Oct 24, 2023',
    time: '10:00 AM',
    price: 1499,
    status: 'Upcoming'
  },
  {
    id: 'b2',
    worker: workers[1],
    service: 'AC Maintenance',
    date: 'Oct 26, 2023',
    time: '02:30 PM',
    price: 599,
    status: 'Upcoming'
  }
];

// --- Application State ---
const state = {
  selectedCategory: 'Plumber',
  selectedWorkerId: null,
  selectedService: null,
  bookingDetails: {
    date: '24',
    time: '09:00 AM'
  },
  bookingsTab: 'Upcoming'
};

// --- Router ---
function navigateTo(hash) {
  window.location.hash = hash;
}
window.navigateTo = navigateTo;

window.addEventListener('hashchange', renderApp);

function renderApp() {
  const hash = window.location.hash || '#login';
  app.innerHTML = '';
  window.scrollTo(0, 0);
  
  // Extract path and params
  const pathParts = hash.replace('#', '').split('/');
  const route = pathParts[0];
  const param = pathParts[1];

  switch (route) {
    case 'login': renderLogin(); break;
    case 'signup': renderSignup(); break;
    case 'home': renderHome(); break;
    case 'services': 
      state.selectedCategory = param || 'Plumber';
      renderServices(); 
      break;
    case 'worker':
      state.selectedWorkerId = param;
      renderWorkerProfile();
      break;
    case 'book':
      renderBooking();
      break;
    case 'confirmation': renderConfirmation(); break;
    case 'bookings': renderBookings(); break;
    case 'profile': renderProfile(); break;
    default: renderLogin();
  }
  
  // Initialize lucide icons for the newly rendered HTML
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// --- Renderers ---

function bottomNav(activeTab) {
  return `
    <div class="bottom-nav">
      <a href="#home" class="nav-item ${activeTab === 'home' ? 'active' : ''}">
        <i data-lucide="home" class="nav-icon mb-1"></i>
        HOME
      </a>
      <a href="#bookings" class="nav-item ${activeTab === 'bookings' ? 'active' : ''}">
        <i data-lucide="calendar" class="nav-icon mb-1"></i>
        BOOKINGS
      </a>
      <a href="#profile" class="nav-item ${activeTab === 'profile' ? 'active' : ''}">
        <i data-lucide="user" class="nav-icon mb-1"></i>
        PROFILE
      </a>
    </div>
  `;
}

function renderLogin() {
  app.innerHTML = `
    <div class="screen-container p-lg flex-col justify-center" style="padding-bottom: 24px;">
      <div class="auth-header text-center">
        <i data-lucide="building" size="28"></i>
        <span>Servora</span>
      </div>
      
      <h1 class="text-center font-bold mb-sm">Welcome Back!</h1>
      <p class="text-center mb-lg">Please enter your details to access your account.</p>
      
      <div class="input-group">
        <label class="input-label">Email/Phone</label>
        <div class="input-wrapper">
          <i data-lucide="user" class="input-icon"></i>
          <input type="text" class="input-field" placeholder="Enter your email or phone" value="alex@example.com">
        </div>
      </div>
      
      <div class="input-group">
        <div class="flex justify-between items-center w-full">
          <label class="input-label">Password</label>
          <a href="#" class="text-primary text-xs font-bold text-decoration-none">Forgot Password?</a>
        </div>
        <div class="input-wrapper">
          <i data-lucide="lock" class="input-icon"></i>
          <input type="password" class="input-field" placeholder="••••••••" value="password123">
          <i data-lucide="eye" class="input-icon" style="left: auto; right: 14px; cursor: pointer;"></i>
        </div>
      </div>
      
      <div class="flex items-center gap-sm mb-lg mt-md">
        <input type="checkbox" id="remember" checked style="width: 16px; height: 16px; accent-color: var(--primary);">
        <label for="remember" class="text-sm text-secondary">Remember me for 30 days</label>
      </div>
      
      <button class="btn btn-primary" onclick="navigateTo('#home')">Login</button>
      
      <div class="divider">OR LOGIN WITH</div>
      
      <div class="social-btns">
        <button class="btn btn-outline" style="flex: 1; padding: 12px; font-size: 14px;"><img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" style="width: 20px; height: 20px; margin-right: 8px;"> Google</button>
        <button class="btn btn-outline" style="flex: 1; padding: 12px; font-size: 14px;"><img src="https://upload.wikimedia.org/wikipedia/commons/b/b8/2021_Facebook_icon.svg" style="width: 20px; height: 20px; margin-right: 8px;"> Facebook</button>
      </div>
      
      <p class="text-center mt-xl font-medium" style="margin-top: 40px;">
        Don't have an account? <a href="#signup" class="text-primary font-bold text-decoration-none">Sign Up</a>
      </p>
    </div>
  `;
}

function renderSignup() {
  app.innerHTML = `
    <div class="screen-container p-lg flex-col justify-center" style="padding-bottom: 24px;">
      <div class="flex items-center gap-sm mb-lg mt-md" style="color: var(--primary);">
        <div style="background: var(--primary); padding: 8px; border-radius: 8px; filter: drop-shadow(0 4px 6px rgba(26,35,126,0.3));">
          <i data-lucide="briefcase" size="24" color="white"></i>
        </div>
        <span class="font-bold" style="font-size: 20px;">Servora</span>
      </div>
      
      <h1 class="font-bold text-2xl mb-xs" style="font-size: 28px;">Create Account</h1>
      <p class="text-secondary mb-xl">Join our community of modern homeowners.</p>
      
      <div class="input-group">
        <label class="input-label" style="text-transform: uppercase;">Full Name</label>
        <div class="input-wrapper">
          <i data-lucide="user" class="input-icon"></i>
          <input type="text" class="input-field" placeholder="Enter your full name">
        </div>
      </div>
      
      <div class="input-group">
        <label class="input-label" style="text-transform: uppercase;">Email or Phone Number</label>
        <div class="input-wrapper">
          <i data-lucide="at-sign" class="input-icon"></i>
          <input type="text" class="input-field" placeholder="example@mail.com">
        </div>
      </div>
      
      <div class="input-group">
        <label class="input-label" style="text-transform: uppercase;">Password</label>
        <div class="input-wrapper">
          <i data-lucide="lock" class="input-icon"></i>
          <input type="password" class="input-field" placeholder="••••••••">
        </div>
      </div>

      <div class="input-group mb-md">
         <label class="input-label" style="text-transform: uppercase;">Confirm</label>
        <div class="input-wrapper">
          <i data-lucide="shield" class="input-icon"></i>
          <input type="password" class="input-field" placeholder="••••••••">
        </div>
      </div>
      
      <div class="flex items-start gap-sm mb-lg mt-sm">
        <input type="checkbox" id="terms" style="width: 18px; height: 18px; accent-color: var(--primary); margin-top: 2px;">
        <label for="terms" class="text-xs text-secondary" style="line-height: 1.4;">By signing up, you agree to the <span class="text-primary font-bold">Terms & Conditions</span> and <span class="text-primary font-bold">Privacy Policy</span>.</label>
      </div>
      
      <button class="btn btn-primary" onclick="navigateTo('#home')">Sign Up</button>
      
      <div class="divider">OR CONTINUE WITH</div>
      
      <div class="social-btns">
        <button class="btn btn-outline" style="flex: 1; padding: 12px; font-size: 14px;"><img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" style="width: 20px; height: 20px; margin-right: 8px;"> Google</button>
        <button class="btn btn-outline" style="flex: 1; padding: 12px; font-size: 14px;"><img src="https://upload.wikimedia.org/wikipedia/commons/c/ca/LinkedIn_logo_initials.png" style="width: 20px; height: 20px; margin-right: 8px;"> LinkedIn</button>
      </div>
      
      <p class="text-center mt-xl font-medium" style="margin-top: 32px;">
        Already have an account? <a href="#login" class="text-primary font-bold text-decoration-none">Login</a>
      </p>
    </div>
  `;
}

function renderHome() {
  app.innerHTML = `
    <div class="screen-container">
      <div class="header" style="padding-bottom: 24px;">
        <div class="flex items-center gap-sm">
          <div style="background: var(--primary); padding: 8px; border-radius: 8px;">
            <i data-lucide="map-pin" color="white" size="20"></i>
          </div>
          <div class="location-header">
            <span class="location-label">Your Location</span>
            <div class="location-value">${currentUser.location} <i data-lucide="chevron-down" size="16"></i></div>
          </div>
        </div>
        <div style="position: relative;">
          <i data-lucide="bell" color="var(--primary)"></i>
          <span style="position: absolute; top: -2px; right: 0; width: 8px; height: 8px; background-color: var(--danger); border-radius: 50%; border: 2px solid white;"></span>
        </div>
      </div>
      
      <div class="search-bar" style="margin-top: -16px; margin-bottom: 16px; position: relative; z-index: 2; box-shadow: var(--shadow-sm);">
        <i data-lucide="search"></i>
        <input type="text" placeholder="Search for services..." style="border: none; background: transparent; width: 100%; outline: none; font-size: 15px;">
      </div>
      
      <div class="promo-banner">
        <div class="promo-content">
          <div class="promo-title">Summer Home Makeover</div>
          <div class="promo-desc">Get up to 30% off on professional deep cleaning services.</div>
          <button class="promo-btn">Book Now</button>
        </div>
      </div>
      
      <div class="flex justify-between items-center px-lg mb-md">
        <h2>Main Categories</h2>
        <a href="#services" class="text-primary text-sm font-bold text-decoration-none">See All</a>
      </div>
      
      <div class="categories-grid">
        ${['Plumber', 'Electrician', 'Carpenter', 'Cleaning', 'Maid', 'Pest Control', 'Painting', 'Others'].map((cat, i) => `
          <a href="#services/${cat}" class="category-item">
            <div class="category-icon" style="background-color: ${i%2===0?'#e8eaf6':'#e0f2f1'};">
              <i data-lucide="${getIconForCategory(cat)}"></i>
            </div>
            ${cat}
          </a>
        `).join('')}
      </div>
      
      <h2 class="px-lg mb-md mt-lg">Popular Near You</h2>
      
      <div class="horizontal-scroll">
        <div class="popular-card">
          <div class="popular-img" style="background: #006064;">
            <div class="badge badge-rating" style="position: absolute; top: 12px; left: 12px; padding: 4px 8px; background: white;"><i data-lucide="star" style="fill: var(--star); color: var(--star);" size="12"></i> 4.8</div>
            <div style="height: 100%; display: flex; align-items: center; justify-content: center; color: white; flex-direction: column;">
              <i data-lucide="fan" size="48" style="opacity: 0.8; margin-bottom:8px;"></i>
            </div>
          </div>
          <div class="popular-content">
            <h3 class="mb-xs" style="font-size: 15px; margin-bottom: 8px;">Full AC Servicing & Gas Refill <i data-lucide="check-circle-2" class="text-accent" size="14" style="fill: #10b981; color: white;"></i></h3>
            <div class="popular-price mb-md">₹599 <span class="popular-price-old">₹899</span></div>
             <button class="btn btn-outline" style="padding: 10px; font-size: 14px; background: #f8fafc; border: none; font-weight: 600;">Add to Cart</button>
          </div>
        </div>
        
        <div class="popular-card" style="opacity: 0.7;">
          <div class="popular-img" style="background: #ffb300;"></div>
          <div class="popular-content">
            <h3 style="font-size: 15px; margin-bottom: 8px;">Premium Detail Cleaning</h3>
            <div class="popular-price mb-md">₹1,299</div>
             <button class="btn btn-outline" style="padding: 10px; font-size: 14px; background: #f8fafc; border: none;">Add to Cart</button>
          </div>
        </div>
      </div>
      
      <div style="margin: 24px; padding: 16px; background: #f3f4f6; border-radius: var(--radius-lg); display: flex; align-items: center; gap: 16px;">
        <div style="background: #e8eaf6; padding: 12px; border-radius: 50%;">
          <i data-lucide="shield-check" color="var(--primary)"></i>
        </div>
        <div>
          <h4 style="font-size: 13px; font-weight: 700; margin-bottom: 2px;">Safe & Verified Professionals</h4>
          <p style="font-size: 11px; line-height: 1.3;">Background checks and safety protocols followed for every service.</p>
        </div>
      </div>
      
      ${bottomNav('home')}
    </div>
  `;
}

function renderServices() {
  const filteredWorkers = workers; // In prototype, just show all for the category
  
  app.innerHTML = `
    <div class="screen-container">
      <div class="header">
        <button class="back-btn" onclick="history.back()"><i data-lucide="arrow-left"></i></button>
        <div class="flex-col" style="flex:1; margin-left: 12px;">
          <h2 style="font-size: 20px; color: var(--primary); margin: 0;">${state.selectedCategory}s</h2>
          <span style="font-size: 10px; color: var(--text-hint); text-transform: uppercase; font-weight: 600; letter-spacing: 0.5px;">AHMEDABAD • 14 AVAILABLE</span>
        </div>
        <button class="back-btn" style="background: var(--primary); color: white;"><i data-lucide="sliders-horizontal" size="20"></i></button>
      </div>
      
      <div class="filter-chips mt-md">
        <div class="chip active"><i data-lucide="shield-check" size="14" style="margin-right: 4px; display: inline-block; vertical-align: text-bottom;"></i> Verified Only</div>
        <div class="chip">Top Rated</div>
        <div class="chip">Under ₹500</div>
      </div>
      
      <div class="worker-list">
        ${filteredWorkers.map(w => `
          <div class="worker-card" onclick="navigateTo('#worker/${w.id}')" style="cursor: pointer; position: relative;">
            <div class="worker-header">
               <div style="position: relative;">
                  <img src="${w.avatar}" class="worker-avatar">
                  ${w.verified ? `<div class="verified-icon"><i data-lucide="check-circle-2" style="fill: var(--accent); color: white;" size="20"></i></div>` : ''}
               </div>
              <div class="worker-info">
                <div class="flex justify-between items-start">
                  <h3 style="font-size: 18px; margin-bottom: 4px; color: var(--text-primary); font-weight: 700;">${w.name}</h3>
                  <div class="badge badge-rating-solid"><i data-lucide="star" style="fill: currentColor;" size="12"></i> ${w.rating}</div>
                </div>
                <div style="font-size: 13px; color: var(--text-secondary); line-height: 1.4; margin-top:2px;">${w.title}</div>
                <div class="worker-stats">
                  <span class="flex items-center gap-xs"><i data-lucide="clock" size="12"></i> ${w.experience} EXP.</span>
                  <span class="flex items-center gap-xs"><i data-lucide="navigation" size="12"></i> ${w.distance}</span>
                </div>
              </div>
            </div>
            
            <div class="worker-footer mt-md pt-sm">
              <div class="flex-col">
                <span style="font-size: 10px; color: var(--text-hint); font-weight: 700; letter-spacing: 0.5px;">STARTING FROM</span>
                <span style="font-size: 18px; font-weight: 700; color: var(--primary);">₹${w.price}</span>
              </div>
              <button class="btn btn-primary" style="padding: 10px 24px; font-size: 14px; width: auto; border-radius: 8px;">View Details <i data-lucide="chevron-right" size="16" style="margin-left: 8px;"></i></button>
            </div>
          </div>
        `).join('')}
        
        <div style="background: linear-gradient(135deg, var(--primary) 0%, #0d1245 100%); border-radius: var(--radius-lg); padding: 24px; color: white; position: relative; overflow: hidden; margin-top: 8px;">
           <div class="badge" style="background: rgba(121, 85, 72, 0.4); color: #ffeb3b; border-radius: 4px; padding: 4px 8px; font-size: 10px; letter-spacing: 1px; margin-bottom: 12px; display: inline-block;">NEW SAFETY<br>PROTOCOL</div>
           <h3 style="font-size: 24px; font-weight: 800; line-height: 1.2; margin-bottom: 0; max-width: 70%;">Every service is now Insured up to ₹10,000</h3>
           <i data-lucide="shield-check" size="120" style="position: absolute; right: -20px; bottom: -20px; opacity: 0.1; color: white;"></i>
        </div>
      </div>
    </div>
  `;
}

function renderWorkerProfile() {
  const worker = workers.find(w => w.id === state.selectedWorkerId) || workers[0];
  
  app.innerHTML = `
    <div class="screen-container white-bg" style="padding-bottom: 100px;">
      <div class="header header-transparent" style="position: absolute; width: 100%; top: 0; background: transparent;">
        <button class="back-btn" onclick="history.back()"><i data-lucide="arrow-left"></i></button>
        <span class="font-bold text-primary" style="flex:1; text-align:center; font-size: 16px;">Worker Profile</span>
        <button class="back-btn"><i data-lucide="share-2"></i></button>
      </div>
      
      <div class="profile-cover">
        <img src="${worker.avatar}" class="profile-cover-img" style="background: #fed7aa;">
        <div class="badge badge-verified" style="position: absolute; bottom: -12px; padding: 6px 12px; font-size: 12px; box-shadow: var(--shadow-md); display: flex; align-items: center; gap: 4px; z-index: 2;">
          <i data-lucide="check-circle-2" size="14" style="fill: var(--accent); color: white;"></i> VERIFIED
        </div>
      </div>
      
      <div class="text-center mt-xl px-lg" style="margin-top: 48px;">
        <h1 style="margin-bottom: 8px; font-size: 26px;">${worker.name}</h1>
        <p class="mb-md" style="font-size: 14px; line-height: 1.6; color: var(--text-secondary);">${worker.title} with expertise in modern residential water systems and luxury bathroom fittings.</p>
        <div class="flex justify-center items-center gap-sm">
          <div class="badge badge-rating-solid" style="padding: 6px 12px; font-size: 13px;"><i data-lucide="star" style="fill: currentColor;" size="14"></i> ${worker.rating}</div>
          <span style="font-size: 13px; font-weight: 600; color: var(--primary);">${worker.reviews}+ Reviews</span>
        </div>
      </div>
      
      <div class="profile-stats-grid">
        <div class="stat-card">
          <i data-lucide="history" size="20" class="text-primary mb-sm"></i>
          <h3 style="font-size: 16px; margin-bottom: 2px;">${worker.experience}</h3>
          <p style="font-size: 9px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">EXPERIENCE</p>
        </div>
        <div class="stat-card">
          <i data-lucide="check-square" size="20" class="text-primary mb-sm"></i>
          <h3 style="font-size: 16px; margin-bottom: 2px;">${worker.reviews}+</h3>
          <p style="font-size: 9px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">JOBS DONE</p>
        </div>
        <div class="stat-card">
          <i data-lucide="zap" size="20" class="text-primary mb-sm"></i>
          <h3 style="font-size: 16px; margin-bottom: 2px;">${worker.response_time}</h3>
          <p style="font-size: 9px; text-transform: uppercase; font-weight: 700; letter-spacing: 0.5px;">RESPONSE</p>
        </div>
      </div>
      
      <div class="px-lg">
        <h2 style="font-size: 18px; margin-bottom: 16px; border-left: 4px solid #ffcc80; padding-left: 12px; color: var(--primary);">Services & Pricing</h2>
        <div class="flex justify-between" style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 1px; margin-bottom: 8px;">
           <span>SERVICE TYPE</span>
           <span>STARTING FROM</span>
        </div>
        
        ${worker.services.map(s => `
          <div class="service-item">
            <div class="service-icon"><i data-lucide="wrench"></i></div>
            <div style="flex: 1;">
              <h4 style="font-size: 15px; font-weight: 600; color: var(--text-primary); margin-bottom: 4px;">${s.name}</h4>
              <p style="font-size: 12px;">${s.description}</p>
            </div>
            <div class="text-right">
              <div style="font-size: 16px; font-weight: 700; color: var(--primary); margin-bottom: 4px;">₹${s.price}</div>
              <div style="font-size: 9px; color: #b45309; font-weight: 700; text-transform: uppercase;">BEST SELLER</div>
            </div>
          </div>
        `).join('')}
      </div>
      
      <div class="px-lg mt-lg" style="margin-bottom: 40px;">
        <div class="flex justify-between items-center mb-md" style="border-left: 4px solid #ffcc80; padding-left: 12px;">
           <h2 style="font-size: 18px; color: var(--primary); margin: 0;">Customer Reviews</h2>
           <span class="text-primary font-bold text-sm">View All</span>
        </div>
        
        <div class="review-item" style="border: 1px solid var(--border); box-shadow: none;">
          <div class="flex items-center justify-between mb-sm">
            <div class="flex items-center gap-sm">
              <div style="width: 32px; height: 32px; border-radius: 50%; background: #e8eaf6; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: var(--primary);">AM</div>
              <div>
                <div style="font-size: 14px; font-weight: 600;">Amit Mishra</div>
                <div style="font-size: 10px; color: var(--text-secondary);">2 days ago</div>
              </div>
            </div>
            <div class="flex">
               ${[1,2,3,4,5].map(() => `<i data-lucide="star" size="10" style="fill: var(--star); color: var(--star); margin-left:2px;"></i>`).join('')}
            </div>
          </div>
          <p style="font-size: 13px; font-style: italic; color: #4b5563;">"Extremely professional. He diagnosed the leak in 5 minutes and fixed it within an hour. Highly recommended for premium home fittings."</p>
        </div>
        
         <div class="review-item" style="border: 1px solid var(--border); box-shadow: none;">
          <div class="flex items-center justify-between mb-sm">
            <div class="flex items-center gap-sm">
              <div style="width: 32px; height: 32px; border-radius: 50%; background: #e2e8f0; display: flex; align-items: center; justify-content: center; font-size: 12px; font-weight: 700; color: #334155;">VP</div>
              <div>
                <div style="font-size: 14px; font-weight: 600;">Vikas Patel</div>
                <div style="font-size: 10px; color: var(--text-secondary);">1 week ago</div>
              </div>
            </div>
            <div class="flex">
               ${[1,2,3,4,5].map(() => `<i data-lucide="star" size="10" style="fill: var(--star); color: var(--star); margin-left:2px;"></i>`).join('')}
            </div>
          </div>
          <p style="font-size: 13px; font-style: italic; color: #4b5563;">"Arrived on time. Very clean work, didn't leave a mess in the kitchen. A bit pricier than local handymen but worth every Rupee."</p>
        </div>
      </div>
      
      <div class="bottom-action-bar">
        <button class="btn btn-primary lg" onclick="navigateTo('#book')" style="border-radius: 12px; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px;">Book Now <i data-lucide="calendar"></i></button>
      </div>
    </div>
  `;
}

function renderBooking() {
  const worker = workers.find(w => w.id === state.selectedWorkerId) || workers[0];
  const servicePrice = worker.services[0].price;
  const platformFee = 99;
  const taxes = 300;
  const total = servicePrice + platformFee + taxes;

  const dates = ['23', '24', '25', '26', '27'];
  const days = ['MON', 'TUE', 'WED', 'THU', 'FRI'];
  const times = ['09:00 AM', '02:00 PM', '05:00 PM'];

  app.innerHTML = `
    <div class="screen-container white-bg" style="padding-bottom: 100px;">
      <div class="header header-transparent">
        <button class="back-btn" onclick="history.back()"><i data-lucide="arrow-left"></i></button>
        <span class="font-bold text-primary" style="flex:1; text-align:center;">Ahmedabad</span>
        <button class="back-btn" style="background: transparent;"><i data-lucide="bell"></i></button>
      </div>
      
      <div class="px-lg pt-sm">
        <h1 style="font-size: 26px; margin-bottom: 4px;">Review & Book</h1>
        <p class="mb-lg">Almost there! Complete your details below.</p>
        
        <div class="card flex gap-md items-center mb-lg" style="border: 1px solid var(--border); box-shadow: none;">
          <div style="position: relative;">
              <img src="${worker.avatar}" style="width: 72px; height: 72px; border-radius: 12px; background: #000; object-fit: cover;">
              <div class="verified-icon" style="padding: 0; bottom: -4px; right: -4px;"><i data-lucide="check-circle-2" style="fill: var(--accent); color: white;" size="20"></i></div>
          </div>
          <div>
            <h3 style="font-size: 16px; margin-bottom: 4px; color: var(--primary);">${worker.services[0].name}</h3>
            <p style="font-size: 12px; margin-bottom: 6px;">Professional Deep Clean • 4-5 Hours</p>
            <div style="font-size: 13px; font-weight: 600;"><i data-lucide="star" style="fill: var(--star); color: var(--star); display: inline-block; vertical-align: middle;" size="14"></i> 4.9 (120+ reviews)</div>
          </div>
        </div>
        
        <div style="background: #e8eaf6; border-radius: var(--radius-lg); padding: var(--spacing-lg); text-align: center; margin-bottom: var(--spacing-lg);">
          <div style="font-size: 10px; font-weight: 700; color: var(--primary); letter-spacing: 1px; margin-bottom: 4px; text-transform: uppercase;">ESTIMATED</div>
          <div style="font-size: 32px; font-weight: 800; color: var(--primary);">₹${total}</div>
        </div>
        
        <div class="flex justify-between items-center mb-sm">
          <h2 style="font-size: 16px;">Select Date</h2>
          <span style="font-size: 13px; font-weight: 600; color: var(--primary);">October 2023</span>
        </div>
        
        <div class="date-selector">
          ${dates.map((d, i) => `
            <div class="date-card ${d === state.bookingDetails.date ? 'active' : ''}" onclick="state.bookingDetails.date='${d}'; renderApp();">
              <div style="font-size: 10px; font-weight: 600; opacity: 0.8; margin-bottom: 4px;">${days[i]}</div>
              <div style="font-size: 18px; font-weight: 700;">${d}</div>
            </div>
          `).join('')}
        </div>
        
        <h2 style="font-size: 16px; margin-bottom: 12px;">Preferred Time</h2>
        <div class="time-grid">
           ${times.map(t => `
             <div class="time-btn ${t === state.bookingDetails.time ? 'active' : ''}" onclick="state.bookingDetails.time='${t}'; renderApp();">${t}</div>
           `).join('')}
        </div>
        
        <h2 style="font-size: 16px; margin-bottom: 12px; margin-top: 24px;">Service Address</h2>
        <div class="input-wrapper mb-lg">
          <i data-lucide="map-pin" class="input-icon"></i>
          <input type="text" class="input-field" value="102, Silver Heights, Bodakdev" style="background: var(--bg); font-weight: 500;">
        </div>
        
        <div style="background: var(--bg); border-radius: var(--radius-lg); padding: 20px; margin-bottom: 24px;">
           <div class="bill-row"><span>Subtotal</span><span>₹${servicePrice}</span></div>
           <div class="bill-row"><span>Platform Fee</span><span>₹${platformFee}</span></div>
           <div class="bill-row"><span>Taxes & GST (18%)</span><span>₹${taxes}</span></div>
           <div class="bill-total"><span>Total Amount</span><span>₹${total}</span></div>
        </div>
        
        <div style="display: flex; align-items: center; justify-content: center; gap: 8px; font-size: 10px; font-weight: 600; margin-bottom: 24px; padding: 12px; background: rgba(16, 185, 129, 0.05); border-radius: 8px;">
           <i data-lucide="shield" size="14" class="text-accent" style="fill: var(--accent);"></i>
           100% SECURE CHECKOUT & SATISFACTION GUARANTEE
        </div>
      </div>
      
      <div class="bottom-action-bar">
        <button class="btn btn-primary lg" onclick="navigateTo('#confirmation')" style="border-radius: 12px; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px;">Confirm Booking <i data-lucide="arrow-right"></i></button>
      </div>
    </div>
  `;
}

function renderConfirmation() {
  const worker = workers.find(w => w.id === state.selectedWorkerId) || workers[0];
  
  app.innerHTML = `
    <div class="screen-container p-lg flex-col items-center" style="background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);">
       <button class="back-btn" onclick="navigateTo('#home')" style="align-self: flex-start; margin-bottom: 40px;"><i data-lucide="x"></i></button>
       
       <div class="badge badge-verified" style="background: #e0e7ff; color: var(--primary); margin-bottom: 40px; border-radius: var(--radius-full); padding: 8px 16px; padding-left: 12px;">
         <i data-lucide="shield-check" size="14" style="fill: var(--primary); color: white;"></i> SECURE BOOKING
       </div>
       
       <div class="success-checkmark">
         <i data-lucide="check" size="48" stroke-width="3"></i>
       </div>
       
       <h1 class="text-center" style="font-size: 28px; line-height: 1.2;">Booking Confirmed</h1>
       <p class="text-center mb-xl" style="font-size: 16px; margin-top: 8px;">Your service pro is on the way!</p>
       
       <div class="card w-full mb-md" style="display: flex; align-items: center; gap: 16px;">
         <div style="position: relative;">
             <img src="${worker.avatar}" style="width: 56px; height: 56px; border-radius: 50%; object-fit: cover;">
             <div class="verified-icon" style="padding: 0; bottom: -2px; right: 0px;"><i data-lucide="check-circle-2" style="fill: var(--accent); color: white;" size="16"></i></div>
         </div>
         <div style="flex: 1;">
           <h3 style="font-size: 16px; margin-bottom: 4px;">${worker.name}</h3>
           <div style="font-size: 12px; color: var(--text-secondary);"><i data-lucide="star" size="10" style="fill: var(--star); color: var(--star); display:inline-block; vertical-align:middle;"></i> <span style="font-weight:600; color:var(--star);">${worker.rating}</span> • 120+ Jobs Done</div>
         </div>
         <a href="tel:+" style="width: 40px; height: 40px; background: var(--bg); border-radius: 12px; display: flex; justify-content: center; align-items: center; color: var(--primary); text-decoration: none;">
           <i data-lucide="phone" size="18" style="fill: currentColor;"></i>
         </a>
       </div>
       
       <div class="flex gap-md w-full mb-md">
         <div class="card" style="flex: 1;">
           <i data-lucide="calendar" class="text-primary mb-sm"></i>
           <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px;">DATE</div>
           <div style="font-size: 14px; font-weight: 600;">Oct 24, 2023</div>
         </div>
         <div class="card" style="flex: 1;">
            <i data-lucide="clock" class="text-primary mb-sm"></i>
            <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px;">TIME</div>
            <div style="font-size: 14px; font-weight: 600;">10:00 AM</div>
         </div>
       </div>
       
       <div class="card w-full mb-xl" style="position: relative; overflow: hidden;">
         <div style="position: absolute; top: 0; left: 0; width: 4px; height: 100%; background: var(--primary);"></div>
         
         <div class="flex items-start gap-md mb-md border-b pb-md" style="border-bottom: 1px dashed var(--border); padding-bottom: 16px; margin-bottom: 16px;">
           <div style="width: 32px; height: 32px; background: #e0e7ff; color: var(--primary); border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;"><i data-lucide="map-pin" size="16"></i></div>
           <div>
             <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px; text-transform: uppercase;">Service Address</div>
             <div style="font-size: 14px; font-weight: 500; line-height: 1.4;">402, Sunshine Residency,<br>Vastrapur, Ahmedabad</div>
           </div>
         </div>
         
         <div class="flex justify-between items-center">
            <span style="font-weight: 500;">Total Paid</span>
            <span style="font-size: 20px; font-weight: 800; color: var(--primary);">₹849</span>
         </div>
       </div>
       
       <div class="text-center mb-xl" style="font-size: 13px;">
         Need to make changes? <a href="#" class="text-primary font-bold text-decoration-none">Manage Booking</a>
       </div>
       
       <div class="bottom-action-bar" style="background: transparent; box-shadow: none;">
         <button class="btn btn-primary lg" onclick="navigateTo('#bookings')" style="border-radius: 16px; padding: 16px; font-size: 16px; display: flex; align-items: center; justify-content: center; gap: 8px;">Go to Bookings <i data-lucide="arrow-right"></i></button>
       </div>
    </div>
  `;
}

function renderBookings() {
  app.innerHTML = `
    <div class="screen-container">
      <div class="header header-transparent pb-sm">
        <div class="flex items-center gap-sm">
          <i data-lucide="map-pin" class="text-primary" size="20"></i>
           <span class="font-bold text-primary" style="font-size: 16px;">Ahmedabad</span>
        </div>
        <i data-lucide="bell" class="text-primary"></i>
      </div>
      
      <div class="px-lg pt-sm mb-lg">
         <h1 style="font-size: 28px; margin-bottom: 8px;">My Bookings</h1>
         <p>Manage your scheduled home concierge services.</p>
      </div>
      
      <div class="tabs">
        <div class="tab ${state.bookingsTab === 'Upcoming' ? 'active' : ''}" onclick="state.bookingsTab='Upcoming'; renderApp();">Upcoming</div>
        <div class="tab ${state.bookingsTab === 'Completed' ? 'active' : ''}" onclick="state.bookingsTab='Completed'; renderApp();">Completed</div>
      </div>
      
      <div class="bookings-list mt-md">
        ${bookings.filter(b => b.status === state.bookingsTab).map(b => `
          <div class="booking-card" style="border: 1px solid var(--border); box-shadow: var(--shadow-sm);">
             <div class="flex justify-between items-start mb-md">
                <div class="flex gap-md">
                   <img src="${b.worker.avatar}" style="width: 56px; height: 56px; border-radius: 12px; object-fit: cover; background: #eee;">
                   <div>
                     <h3 style="font-size: 18px; margin-bottom: 2px; color: var(--primary);">${b.worker.name}</h3>
                     <div style="font-size: 13px; color: var(--text-secondary); display: flex; align-items: center; gap: 4px;"><i data-lucide="settings" size="12"></i> ${b.service}</div>
                   </div>
                </div>
                <div class="badge" style="background: #e0e7ff; color: var(--primary); font-size: 10px; font-weight: 700;">SCHEDULED</div>
             </div>
             
             <div style="background: var(--bg); border-radius: var(--radius-md); padding: 12px 16px; display: flex; justify-content: space-between; align-items: center;">
                <div>
                   <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px; text-transform: uppercase;">Date & Time</div>
                   <div style="font-size: 14px; font-weight: 600; display: flex; align-items: center; gap: 6px;"><i data-lucide="calendar" size="14"></i> ${b.date} • ${b.time}</div>
                </div>
                <div class="text-right">
                   <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px; text-transform: uppercase;">Total Pay</div>
                   <div style="font-size: 16px; font-weight: 800; color: var(--primary);">₹${b.price}</div>
                </div>
             </div>
             
             <div class="booking-actions">
                <button class="btn btn-primary" style="padding: 10px; font-size: 13px;" onclick="navigateTo('#worker/${b.worker.id}')">View Details</button>
                <button class="btn btn-outline" style="padding: 10px; font-size: 13px; color: var(--danger); border-color: #fca5a5;">Cancel</button>
             </div>
          </div>
        `).join('')}
      </div>
      
       <div style="margin: 24px; padding: 16px; background: rgba(16, 185, 129, 0.05); border-radius: var(--radius-lg); display: flex; align-items: center; gap: 12px;">
         <i data-lucide="shield-check" class="text-accent" style="fill: var(--accent); color: white;" size="24"></i>
         <div style="font-size: 13px; font-weight: 600;">All professionals are verified & insured</div>
      </div>
      
      ${bottomNav('bookings')}
    </div>
  `;
}

function renderProfile() {
  app.innerHTML = `
    <div class="screen-container">
      <div class="header header-transparent pb-sm">
        <div class="flex items-center gap-sm">
          <i data-lucide="map-pin" class="text-primary" size="20"></i>
           <span class="font-bold text-primary" style="font-size: 16px;">Ahmedabad</span>
        </div>
        <i data-lucide="bell" class="text-primary"></i>
      </div>
      
      <div class="profile-header text-center mt-md mb-lg">
         <div style="position: relative; display: inline-block; margin-bottom: 16px;">
            <div style="padding: 4px; background: white; border-radius: 50%; box-shadow: 0 4px 12px rgba(26,35,126,0.15); border: 2px solid var(--primary);">
               <img src="${currentUser.avatar}" style="width: 100px; height: 100px; border-radius: 50%; object-fit: cover;">
            </div>
            <div style="position: absolute; bottom: 4px; right: 4px; background: white; border-radius: 50%; padding: 2px;">
               <i data-lucide="check-circle-2" size="24" style="fill: var(--accent); color: white;"></i>
            </div>
         </div>
         <h1 style="font-size: 24px; margin-bottom: 6px;">${currentUser.name}</h1>
         <div class="badge" style="background: #e0e7ff; color: var(--primary);"><i data-lucide="shield-check" size="12" style="fill: currentColor; color: white;"></i> VERIFIED MEMBER</div>
      </div>
      
      <div class="flex gap-md px-lg mb-xl">
         <div class="card text-center" style="flex: 1; border: 1px solid var(--border); box-shadow: none;">
            <div style="width: 40px; height: 40px; margin: 0 auto 12px; background: #e0e7ff; color: var(--primary); border-radius: 12px; display: flex; align-items: center; justify-content: center;">
               <i data-lucide="check-square"></i>
            </div>
            <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px; text-transform: uppercase;">BOOKINGS</div>
            <div style="font-size: 24px; font-weight: 800; color: var(--primary); margin-bottom: 2px;">24</div>
            <div style="font-size: 11px; color: var(--text-secondary);">Completed this year</div>
         </div>
         <div class="card text-center" style="flex: 1; border: 1px solid var(--border); box-shadow: none;">
            <div style="width: 40px; height: 40px; margin: 0 auto 12px; background: #ffedd5; color: #ea580c; border-radius: 12px; display: flex; align-items: center; justify-content: center;">
               <i data-lucide="star" style="fill: currentColor;"></i>
            </div>
            <div style="font-size: 10px; font-weight: 700; color: var(--text-hint); letter-spacing: 0.5px; margin-bottom: 4px; text-transform: uppercase;">RATING</div>
            <div style="font-size: 24px; font-weight: 800; color: var(--primary); display: flex; align-items: baseline; justify-content: center; gap: 2px;">4.9<span style="font-size: 14px; font-weight: 600; color: var(--text-secondary);">/5</span></div>
            <div style="font-size: 11px; color: var(--text-secondary);">From 12 providers</div>
         </div>
      </div>
      
      <div class="px-lg">
         <div style="font-size: 12px; font-weight: 700; color: var(--text-hint); letter-spacing: 1px; margin-bottom: 12px; text-transform: uppercase;">Account Settings</div>
         
         <div class="setting-item" onclick="navigateTo('#bookings')">
            <div class="setting-left">
               <div class="setting-icon"><i data-lucide="calendar" size="20"></i></div>
               My Bookings
            </div>
            <i data-lucide="chevron-right" class="text-hint" size="20"></i>
         </div>
         
         <div class="setting-item" style="flex-direction: column; align-items: stretch;">
            <div class="flex justify-between items-center mb-md w-full">
               <div class="setting-left">
                  <div class="setting-icon" style="background: var(--bg);"><i data-lucide="languages" size="20"></i></div>
                  Language Settings
               </div>
            </div>
            <div style="background: var(--bg); padding: 4px; border-radius: 8px; display: flex;">
               <div style="flex: 1; text-align: center; padding: 8px; background: white; border-radius: 6px; font-size: 13px; font-weight: 700; color: var(--primary); box-shadow: 0 1px 2px rgba(0,0,0,0.05);">English</div>
               <div style="flex: 1; text-align: center; padding: 8px; font-size: 13px; color: var(--text-secondary); font-weight: 500;">Hindi</div>
               <div style="flex: 1; text-align: center; padding: 8px; font-size: 13px; color: var(--text-secondary); font-weight: 500;">Gujarati</div>
            </div>
         </div>
         
         <div class="setting-item">
            <div class="setting-left">
               <div class="setting-icon" style="background: #f1f5f9; color: #334155;"><i data-lucide="help-circle" size="20" style="fill: currentColor; color: white;"></i></div>
               Help & Support
            </div>
            <i data-lucide="chevron-right" class="text-hint" size="20"></i>
         </div>
         
         <div class="setting-item" onclick="navigateTo('#login')" style="background: #fef2f2; margin-top: 16px;">
            <div class="setting-left" style="color: var(--danger);">
               <div class="setting-icon" style="background: transparent;; color: var(--danger);"><i data-lucide="log-out" size="20"></i></div>
               <span style="font-weight: 700;">Logout</span>
            </div>
         </div>
         
         <div class="text-center" style="margin-top: 32px; margin-bottom: 40px;">
           <div style="font-size: 10px; font-weight: 700; letter-spacing: 2px; color: var(--text-hint); text-transform: uppercase;">Digital Concierge v2.4.0</div>
         </div>
      </div>
      
      ${bottomNav('profile')}
    </div>
  `;
}

// --- Init ---
renderApp();

// Define a helper for missing categories 
function getIconForCategory(cat) {
  const map = {
    'Plumber': 'wrench',
    'Electrician': 'zap',
    'Carpenter': 'hammer',
    'Cleaning': 'spray-can',
    'Maid': 'user',
    'Pest Control': 'bug',
    'Painting': 'paint-roller',
    'Others': 'more-horizontal'
  };
  return map[cat] || 'grid';
}
