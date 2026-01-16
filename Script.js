let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let jobs = JSON.parse(localStorage.getItem('jobs')) || [];
let users = JSON.parse(localStorage.getItem('users')) || [];
let bookings = JSON.parse(localStorage.getItem('bookings')) || [];
let applications = JSON.parse(localStorage.getItem('applications')) || [];
let currentJobPage = 1;
const jobsPerPage = 6;

const villages = [
    "Suhagi Village, Madhya Pradesh",
    "Rampur Village, Uttar Pradesh",
    "Devli Village, Rajasthan",
    "Chandanpur Village, Bihar",
    "Kharadi Village, Maharashtra",
    "Jalgaon Village, Gujarat"
];

const jobCategories = [
    "Construction", "Carpentry", "Tailoring", "Farming", 
    "Electronics", "Plumbing", "Painting", "Driver", 
    "Teaching", "Healthcare", "Cooking", "Cleaning"
];

const governmentSchemes = [
    {
        id: 1,
        name: "MGNREGA",
        icon: "fas fa-hands-helping",
        description: "Mahatma Gandhi National Rural Employment Guarantee Act - Guarantees 100 days of wage employment per year",
        benefits: ["₹200-300 per day", "100 days guaranteed work", "Local employment"],
        eligibility: "Adult members of rural households",
        applicationProcess: "Through Gram Panchayat"
    },
    {
        id: 2,
        name: "PM-KISAN",
        icon: "fas fa-rupee-sign",
        description: "Pradhan Mantri Kisan Samman Nidhi - Income support for farmers",
        benefits: ["₹6,000 per year", "Direct bank transfer", "Three equal installments"],
        eligibility: "All landholding farmer families",
        applicationProcess: "Online through PM-KISAN portal"
    },
    {
        id: 3,
        name: "PM-Kaushal Vikas Yojana",
        icon: "fas fa-graduation-cap",
        description: "Skill development and certification program",
        benefits: ["Free training", "Certification", "Placement assistance"],
        eligibility: "Indian youth (15-45 years)",
        applicationProcess: "Through training centers"
    },
    {
        id: 4,
        name: "Deen Dayal Upadhyaya Grameen Kaushalya Yojana",
        icon: "fas fa-user-graduate",
        description: "Skill training for rural youth",
        benefits: ["Free residential training", "Job placement", "Stipend during training"],
        eligibility: "Rural youth (15-35 years)",
        applicationProcess: "Through training partners"
    },
    {
        id: 5,
        name: "Stand-Up India",
        icon: "fas fa-industry",
        description: "Promotes entrepreneurship among women and SC/ST",
        benefits: ["Bank loan ₹10 lakh to ₹1 crore", "Interest subsidy", "Handholding support"],
        eligibility: "SC/ST and women entrepreneurs",
        applicationProcess: "Through scheduled banks"
    }
];

function initApp() {
    if (jobs.length === 0) {
        jobs = [
            {
                id: 1,
                title: "Need Carpenter for Furniture Repair",
                category: "Carpentry",
                description: "Repair of wooden chairs and tables. Need experienced carpenter with own tools.",
                location: "Suhagi Village",
                budget: "₹1500-₹2000",
                duration: "2 days",
                postedBy: "Rajesh Kumar",
                postedDate: "2024-01-15",
                skills: ["Woodwork", "Furniture Repair"],
                type: "parttime",
                status: "open"
            },
            {
                id: 2,
                title: "Driver Needed for Daily Commute",
                category: "Driver",
                description: "Need driver for daily school pick-up and drop. Must have valid license and experience.",
                location: "Rampur Village",
                budget: "₹8000/month",
                duration: "1 month",
                postedBy: "School Management",
                postedDate: "2024-01-14",
                skills: ["Driving", "Valid License"],
                type: "fulltime",
                status: "open"
            },
            {
                id: 3,
                title: "House Painting Work",
                category: "Painting",
                description: "Complete house painting for 2BHK house. Need quality work with modern paints.",
                location: "Devli Village",
                budget: "₹8000-₹10000",
                duration: "5 days",
                postedBy: "Suresh Patel",
                postedDate: "2024-01-13",
                skills: ["Wall Painting", "Color Mixing"],
                type: "contract",
                status: "open"
            },
            {
                id: 4,
                title: "Plumbing Work for New Construction",
                category: "Plumbing",
                description: "Complete plumbing work for new house construction. Need experienced plumber.",
                location: "Chandanpur Village",
                budget: "₹15000-₹20000",
                duration: "10 days",
                postedBy: "Construction Company",
                postedDate: "2024-01-12",
                skills: ["Pipeline", "Fitting", "Sanitary"],
                type: "contract",
                status: "open"
            },
            {
                id: 5,
                title: "Tailoring Work - Wedding Dress",
                category: "Tailoring",
                description: "Stitching and embroidery work for wedding dress. Need skilled tailor.",
                location: "Kharadi Village",
                budget: "₹3000-₹5000",
                duration: "7 days",
                postedBy: "Priya Sharma",
                postedDate: "2024-01-11",
                skills: ["Stitching", "Embroidery", "Design"],
                type: "parttime",
                status: "open"
            },
            {
                id: 6,
                title: "Tractor Driver for Farm Work",
                category: "Driver",
                description: "Need tractor driver for farm operations. Must have experience with agricultural machinery.",
                location: "Jalgaon Village",
                budget: "₹500/day",
                duration: "15 days",
                postedBy: "Farm Owner",
                postedDate: "2024-01-10",
                skills: ["Tractor Driving", "Farm Operations"],
                type: "contract",
                status: "open"
            }
        ];
        localStorage.setItem('jobs', JSON.stringify(jobs));
    }

    if (users.length === 0) {
        users = [
            {
                id: 1,
                phone: "9876543210",
                password: "password123",
                name: "Test User",
                type: "seeker",
                village: "Suhagi Village",
                skills: ["Carpentry", "Painting"],
                hasJobCard: "yes",
                applications: []
            },
            {
                id: 2,
                phone: "9876543211",
                password: "password123",
                name: "Test Provider",
                type: "provider",
                village: "Rampur Village",
                serviceCategory: "Construction",
                skills: ["Plumbing", "Electrical"],
                experience: "5",
                postedJobs: []
            }
        ];
        localStorage.setItem('users', JSON.stringify(users));
    }

    updateUI();
    renderJobs();
    renderSchemes();
    setupEventListeners();
    updateStats();
}

function updateUI() {
    const userInfo = document.getElementById('userInfo');
    const authButtons = document.getElementById('authButtons');
    const dashboardContent = document.getElementById('dashboardContent');
    
    if (currentUser) {
        userInfo.style.display = 'flex';
        document.getElementById('userName').textContent = currentUser.name;
        authButtons.style.display = 'none';
        
        if (dashboardContent) {
            renderDashboard();
        }
    } else {
        userInfo.style.display = 'none';
        authButtons.style.display = 'flex';
        
        if (dashboardContent) {
            dashboardContent.innerHTML = `
                <div class="login-prompt">
                    <i class="fas fa-user-circle"></i>
                    <h3>Please Login to View Dashboard</h3>
                    <p>Login to see your job applications, posted jobs, and bookings</p>
                    <button class="btn btn-primary" onclick="showLoginModal()">
                        <i class="fas fa-sign-in-alt"></i> Login Now
                    </button>
                </div>
            `;
        }
    }
    
    populateSelects();
}

function populateSelects() {
    const selects = [
        { id: 'jobCategory', data: jobCategories, allOption: true },
        { id: 'jobLocation', data: villages, allOption: true },
        { id: 'postJobCategory', data: jobCategories, allOption: false },
        { id: 'postJobLocation', data: villages, allOption: false },
        { id: 'village', data: villages, allOption: false },
        { id: 'seekerVillage', data: villages, allOption: false },
        { id: 'providerVillage', data: villages, allOption: false },
        { id: 'applicantVillage', data: villages, allOption: false },
        { id: 'serviceCategory', data: jobCategories, allOption: false }
    ];
    
    selects.forEach(({ id, data, allOption }) => {
        const select = document.getElementById(id);
        if (select) {
            select.innerHTML = allOption ? '<option value="">All Categories</option>' : '<option value="">Select Option</option>';
            data.forEach(item => {
                select.innerHTML += `<option value="${item}">${item}</option>`;
            });
        }
    });
    
    const schemeSelect = document.getElementById('selectedScheme');
    if (schemeSelect) {
        schemeSelect.innerHTML = '<option value="">Select Scheme</option>';
        governmentSchemes.forEach(scheme => {
            schemeSelect.innerHTML += `<option value="${scheme.id}">${scheme.name}</option>`;
        });
    }
}

function renderJobs() {
    const grid = document.getElementById('jobsGrid');
    if (!grid) return;
    
    const category = document.getElementById('jobCategory')?.value || '';
    const location = document.getElementById('jobLocation')?.value || '';
    const type = document.getElementById('jobType')?.value || '';
    
    let filteredJobs = jobs.filter(job => job.status === 'open');
    
    if (category) {
        filteredJobs = filteredJobs.filter(job => job.category === category);
    }
    
    if (location) {
        filteredJobs = filteredJobs.filter(job => job.location === location);
    }
    
    if (type) {
        filteredJobs = filteredJobs.filter(job => job.type === type);
    }
    
    const startIndex = (currentJobPage - 1) * jobsPerPage;
    const paginatedJobs = filteredJobs.slice(startIndex, startIndex + jobsPerPage);
    
    if (paginatedJobs.length === 0 && currentJobPage === 1) {
        grid.innerHTML = `
            <div class="no-jobs" style="grid-column:1/-1;text-align:center;padding:40px">
                <i class="fas fa-search" style="font-size:3rem;color:var(--gray);margin-bottom:20px"></i>
                <h3>No jobs found</h3>
                <p>Try changing your filters or check back later</p>
                ${currentUser ? `
                    <button class="btn btn-primary" style="margin-top:20px" onclick="scrollToSection('post-job')">
                        <i class="fas fa-plus"></i> Post a Job
                    </button>
                ` : ''}
            </div>
        `;
        return;
    }
    
    grid.innerHTML = paginatedJobs.map(job => `
        <div class="job-card">
            <span class="job-category">${job.category}</span>
            <h3 class="job-title">${job.title}</h3>
            <p class="job-description">${job.description}</p>
            <div class="job-details">
                <div class="job-detail">
                    <i class="fas fa-map-marker-alt"></i>
                    <span>${job.location}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-clock"></i>
                    <span>${job.duration}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-user"></i>
                    <span>${job.postedBy}</span>
                </div>
                <div class="job-detail">
                    <i class="fas fa-calendar"></i>
                    <span>${job.postedDate}</span>
                </div>
            </div>
            <div class="job-price">${job.budget}</div>
            ${job.skills ? `
                <div class="skills-tags" style="margin:15px 0">
                    ${job.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>
            ` : ''}
            <div class="job-actions">
                ${currentUser && currentUser.type === 'seeker' ? `
                    <button class="btn btn-primary" onclick="applyForJob(${job.id})">
                        <i class="fas fa-paper-plane"></i> Apply Now
                    </button>
                ` : currentUser && currentUser.type === 'provider' ? `
                    <button class="btn btn-primary" onclick="viewJobDetails(${job.id})">
                        <i class="fas fa-eye"></i> View Details
                    </button>
                ` : `
                    <button class="btn btn-primary" onclick="showLoginModal()">
                        <i class="fas fa-sign-in-alt"></i> Login to Apply
                    </button>
                `}
                <button class="btn btn-outline" onclick="saveJob(${job.id})">
                    <i class="fas fa-bookmark"></i> Save
                </button>
            </div>
        </div>
    `).join('');
}

function filterJobs() {
    currentJobPage = 1;
    renderJobs();
}

function loadMoreJobs() {
    currentJobPage++;
    renderJobs();
}

function renderSchemes() {
    const grid = document.getElementById('schemesGrid');
    if (!grid) return;
    
    grid.innerHTML = governmentSchemes.map(scheme => `
        <div class="scheme-card">
            <div class="scheme-header">
                <div class="scheme-icon">
                    <i class="${scheme.icon}"></i>
                </div>
                <div>
                    <h3>${scheme.name}</h3>
                </div>
            </div>
            <p class="scheme-description">${scheme.description}</p>
            <div class="scheme-details">
                <div class="scheme-detail">
                    <div class="detail-label">Benefits</div>
                    <div class="detail-value">${scheme.benefits.join(', ')}</div>
                </div>
                <div class="scheme-detail">
                    <div class="detail-label">Eligibility</div>
                    <div class="detail-value">${scheme.eligibility}</div>
                </div>
            </div>
            <button class="btn btn-primary" style="margin-top:20px;width:100%" onclick="applyForScheme(${scheme.id})">
                <i class="fas fa-file-alt"></i> Apply Now
            </button>
        </div>
    `).join('');
}

function applyForScheme(schemeId) {
    const scheme = governmentSchemes.find(s => s.id === schemeId);
    if (!scheme) return;
    
    if (!currentUser) {
        showLoginModal();
        return;
    }
    
    document.getElementById('schemeApplication').style.display = 'block';
    document.getElementById('selectedScheme').value = schemeId;
    
    if (currentUser.type === 'seeker') {
        document.getElementById('applicantName').value = currentUser.name;
        document.getElementById('applicantPhone').value = currentUser.phone;
        document.getElementById('applicantVillage').value = currentUser.village;
        document.getElementById('applicantSkills').value = currentUser.skills?.join(', ') || '';
    }
    
    scrollToElement('schemeApplication');
}

function submitSchemeApplication(e) {
    e.preventDefault();
    
    const schemeId = document.getElementById('selectedScheme').value;
    const scheme = governmentSchemes.find(s => s.id == schemeId);
    
    if (!scheme) return;
    
    const application = {
        id: Date.now(),
        schemeId: schemeId,
        schemeName: scheme.name,
        applicantName: document.getElementById('applicantName').value,
        aadhaarNumber: document.getElementById('aadhaarNumber').value,
        phone: document.getElementById('applicantPhone').value,
        village: document.getElementById('applicantVillage').value,
        skills: document.getElementById('applicantSkills').value,
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'pending'
    };
    
    applications.push(application);
    localStorage.setItem('applications', JSON.stringify(applications));
    
    showNotification('Application submitted successfully! Your reference ID: GR' + application.id);
    
    document.getElementById('schemeApplication').style.display = 'none';
    document.getElementById('schemeForm').reset();
    
    if (currentUser) {
        if (!currentUser.schemeApplications) currentUser.schemeApplications = [];
        currentUser.schemeApplications.push(application.id);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
}

function cancelSchemeApplication() {
    document.getElementById('schemeApplication').style.display = 'none';
    document.getElementById('schemeForm').reset();
}

function showLoginModal() {
    document.getElementById('loginModal').style.display = 'flex';
}

function showRegisterModal(defaultTab = 'seeker') {
    document.getElementById('registerModal').style.display = 'flex';
    switchRegisterTab(defaultTab);
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function switchRegisterTab(tab) {
    const seekerForm = document.getElementById('seekerForm');
    const providerForm = document.getElementById('providerForm');
    const tabs = document.querySelectorAll('.tab-btn');
    
    tabs.forEach(t => t.classList.remove('active'));
    
    if (tab === 'seeker') {
        document.querySelector('.tab-btn:nth-child(1)').classList.add('active');
        seekerForm.style.display = 'block';
        providerForm.style.display = 'none';
    } else {
        document.querySelector('.tab-btn:nth-child(2)').classList.add('active');
        seekerForm.style.display = 'none';
        providerForm.style.display = 'block';
    }
}

function addSeekerSkill() {
    const input = document.getElementById('seekerSkills');
    const tags = document.getElementById('seekerSkillsTags');
    addSkill(input, tags);
}

function addProviderSkill() {
    const input = document.getElementById('providerSkills');
    const tags = document.getElementById('providerSkillsTags');
    addSkill(input, tags);
}

function addRequiredSkills() {
    const input = document.getElementById('requiredSkills');
    const tags = document.getElementById('requiredSkillsTags');
    addSkill(input, tags);
}

function addSkill(input, container) {
    const skill = input.value.trim();
    if (skill) {
        const tag = document.createElement('span');
        tag.className = 'skill-tag';
        tag.innerHTML = `${skill} <i class="fas fa-times" onclick="this.parentElement.remove()"></i>`;
        container.appendChild(tag);
        input.value = '';
    }
}

function handleLogin(e) {
    e.preventDefault();
    
    const phone = document.getElementById('loginPhone').value;
    const password = document.getElementById('loginPassword').value;
    
    const user = users.find(u => u.phone === phone && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        closeModal('loginModal');
        updateUI();
        showNotification('Login successful! Welcome back, ' + user.name);
    } else {
        showNotification('Invalid phone number or password', 'error');
    }
}

function handleSeekerRegistration(e) {
    e.preventDefault();
    
    const name = document.getElementById('seekerName').value;
    const phone = document.getElementById('seekerPhone').value;
    const password = document.getElementById('seekerPassword').value;
    const village = document.getElementById('seekerVillage').value;
    const hasJobCard = document.querySelector('input[name="hasJobCard"]:checked')?.value;
    
    if (users.some(u => u.phone === phone)) {
        showNotification('Phone number already registered', 'error');
        return;
    }
    
    const skills = Array.from(document.querySelectorAll('#seekerSkillsTags .skill-tag'))
        .map(tag => tag.textContent.trim().replace('×', ''));
    
    const newUser = {
        id: users.length + 1,
        name: name,
        phone: phone,
        password: password,
        type: 'seeker',
        village: village,
        skills: skills,
        hasJobCard: hasJobCard,
        applications: [],
        schemeApplications: [],
        bookings: [],
        joinedDate: new Date().toISOString().split('T')[0]
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    closeModal('registerModal');
    updateUI();
    showNotification('Registration successful! Welcome to GraminRozgar');
}

function handleProviderRegistration(e) {
    e.preventDefault();
    
    const name = document.getElementById('providerName').value;
    const phone = document.getElementById('providerPhone').value;
    const password = document.getElementById('providerPassword').value;
    const village = document.getElementById('providerVillage').value;
    const serviceCategory = document.getElementById('serviceCategory').value;
    const experience = document.getElementById('experience').value;
    
    if (users.some(u => u.phone === phone)) {
        showNotification('Phone number already registered', 'error');
        return;
    }
    
    const skills = Array.from(document.querySelectorAll('#providerSkillsTags .skill-tag'))
        .map(tag => tag.textContent.trim().replace('×', ''));
    
    const newUser = {
        id: users.length + 1,
        name: name,
        phone: phone,
        password: password,
        type: 'provider',
        village: village,
        serviceCategory: serviceCategory,
        skills: skills,
        experience: experience,
        postedJobs: [],
        rating: 0,
        jobsCompleted: 0,
        joinedDate: new Date().toISOString().split('T')[0]
    };
    
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    currentUser = newUser;
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    
    closeModal('registerModal');
    updateUI();
    showNotification('Registration successful! Welcome to GraminRozgar');
}

function applyForJob(jobId) {
    if (!currentUser || currentUser.type !== 'seeker') {
        showNotification('Please login as job seeker to apply for jobs', 'error');
        return;
    }
    
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;
    
    if (currentUser.applications && currentUser.applications.some(app => app.jobId === jobId)) {
        showNotification('You have already applied for this job', 'error');
        return;
    }
    
    const application = {
        id: Date.now(),
        jobId: jobId,
        jobTitle: job.title,
        applicantId: currentUser.id,
        applicantName: currentUser.name,
        applicantPhone: currentUser.phone,
        skills: currentUser.skills || [],
        appliedDate: new Date().toISOString().split('T')[0],
        status: 'pending'
    };
    
    if (!currentUser.applications) currentUser.applications = [];
    currentUser.applications.push(application);
    
    if (!job.applications) job.applications = [];
    job.applications.push(application.id);
    
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('jobs', JSON.stringify(jobs));
    
    showNotification('Application submitted successfully!');
}

function showPostJobModal() {
    if (!currentUser) {
        showLoginModal();
        return;
    }
    
    if (currentUser.type !== 'provider') {
        showNotification('Only service providers can post jobs', 'error');
        return;
    }
    
    scrollToSection('post-job');
}

function submitJobPost(e) {
    e.preventDefault();
    
    if (!currentUser || currentUser.type !== 'provider') {
        showNotification('Please login as service provider to post jobs', 'error');
        return;
    }
    
    const skills = Array.from(document.querySelectorAll('#requiredSkillsTags .skill-tag'))
        .map(tag => tag.textContent.trim().replace('×', ''));
    
    const newJob = {
        id: jobs.length + 1,
        title: document.getElementById('jobTitle').value,
        category: document.getElementById('postJobCategory').value,
        location: document.getElementById('postJobLocation').value,
        budget: document.getElementById('jobBudget').value,
        duration: document.getElementById('jobDuration').value,
        description: document.getElementById('jobDescription').value,
        skills: skills,
        postedBy: currentUser.name,
        contactPerson: document.getElementById('contactPerson').value,
        contactPhone: document.getElementById('contactPhone').value,
        postedDate: new Date().toISOString().split('T')[0],
        type: 'contract',
        status: 'open',
        applications: []
    };
    
    jobs.push(newJob);
    localStorage.setItem('jobs', JSON.stringify(jobs));
    
    if (!currentUser.postedJobs) currentUser.postedJobs = [];
    currentUser.postedJobs.push(newJob.id);
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    
    showNotification('Job posted successfully!');
    document.getElementById('postJobForm').reset();
    document.getElementById('requiredSkillsTags').innerHTML = '';
    
    currentJobPage = 1;
    renderJobs();
}

function bookTransport(type) {
    if (!currentUser) {
        showLoginModal();
        return;
    }
    
    document.getElementById('transportForm').style.display = 'block';
    document.getElementById('serviceType').value = type;
    scrollToElement('transportForm');
}

function submitBooking(e) {
    e.preventDefault();
    
    const booking = {
        id: Date.now(),
        serviceType: document.getElementById('serviceType').value,
        pickupLocation: document.getElementById('pickupLocation').value,
        destination: document.getElementById('destination').value,
        date: document.getElementById('bookingDate').value,
        time: document.getElementById('bookingTime').value,
        contactNumber: document.getElementById('contactNumber').value,
        userId: currentUser?.id,
        userName: currentUser?.name,
        bookingDate: new Date().toISOString().split('T')[0],
        status: 'confirmed'
    };
    
    bookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(bookings));
    
    if (currentUser) {
        if (!currentUser.bookings) currentUser.bookings = [];
        currentUser.bookings.push(booking.id);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }
    
    showNotification('Transport booking confirmed! Booking ID: TB' + booking.id);
    
    document.getElementById('transportForm').style.display = 'none';
    document.getElementById('bookingForm').reset();
}

function cancelBooking() {
    document.getElementById('transportForm').style.display = 'none';
    document.getElementById('bookingForm').reset();
}

function renderDashboard() {
    const content = document.getElementById('dashboardContent');
    if (!content || !currentUser) return;
    
    let html = '';
    
    if (currentUser.type === 'seeker') {
        const userApplications = applications.filter(app => 
            app.applicantId === currentUser.id
        );
        
        const userBookings = bookings.filter(booking => 
            booking.userId === currentUser.id
        );
        
        const schemeApps = applications.filter(app => 
            currentUser.schemeApplications?.includes(app.id)
        );
        
        html = `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <i class="fas fa-paper-plane"></i>
                    <div class="stat-number">${userApplications.length}</div>
                    <div class="stat-label">Job Applications</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-car"></i>
                    <div class="stat-number">${userBookings.length}</div>
                    <div class="stat-label">Transport Bookings</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-landmark"></i>
                    <div class="stat-number">${schemeApps.length}</div>
                    <div class="stat-label">Scheme Applications</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-tools"></i>
                    <div class="stat-number">${currentUser.skills?.length || 0}</div>
                    <div class="stat-label">Registered Skills</div>
                </div>
            </div>
            
            <div class="dashboard-section">
                <h3>Your Job Applications</h3>
                ${userApplications.length > 0 ? userApplications.map(app => `
                    <div class="application-card">
                        <div class="application-header">
                            <h4>${app.jobTitle}</h4>
                            <span class="status-badge ${app.status}">${app.status}</span>
                        </div>
                        <div class="application-details">
                            <p>Applied on: ${app.appliedDate}</p>
                        </div>
                    </div>
                `).join('') : '<p>No applications yet</p>'}
            </div>
        `;
    } else {
        const postedJobs = jobs.filter(job => 
            currentUser.postedJobs?.includes(job.id)
        );
        
        html = `
            <div class="dashboard-stats">
                <div class="stat-card">
                    <i class="fas fa-briefcase"></i>
                    <div class="stat-number">${postedJobs.length}</div>
                    <div class="stat-label">Jobs Posted</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-users"></i>
                    <div class="stat-number">${postedJobs.reduce((sum, job) => sum + (job.applications?.length || 0), 0)}</div>
                    <div class="stat-label">Total Applications</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-star"></i>
                    <div class="stat-number">${currentUser.rating || '0.0'}</div>
                    <div class="stat-label">Your Rating</div>
                </div>
                <div class="stat-card">
                    <i class="fas fa-check-circle"></i>
                    <div class="stat-number">${currentUser.jobsCompleted || 0}</div>
                    <div class="stat-label">Jobs Completed</div>
                </div>
            </div>
            
            <div class="dashboard-section">
                <h3>Your Posted Jobs</h3>
                ${postedJobs.length > 0 ? postedJobs.map(job => `
                    <div class="job-card">
                        <h4>${job.title}</h4>
                        <p>${job.description}</p>
                        <div class="job-details">
                            <span><i class="fas fa-map-marker-alt"></i> ${job.location}</span>
                            <span><i class="fas fa-rupee-sign"></i> ${job.budget}</span>
                            <span><i class="fas fa-clock"></i> ${job.duration}</span>
                        </div>
                        <div class="job-actions">
                            <span class="applicants-count">
                                <i class="fas fa-users"></i> ${job.applications?.length || 0} Applicants
                            </span>
                            <button class="btn btn-primary" onclick="viewJobApplications(${job.id})">
                                View Applications
                            </button>
                        </div>
                    </div>
                `).join('') : '<p>No jobs posted yet</p>'}
            </div>
        `;
    }
    
    content.innerHTML = html;
}

function viewJobApplications(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (!job || !job.applications || job.applications.length === 0) return;
    
    const applicationIds = job.applications;
    const jobApplications = applications.filter(app => applicationIds.includes(app.id));
    
    let html = `
        <h3>Applications for: ${job.title}</h3>
        <div class="applications-list">
    `;
    
    jobApplications.forEach(app => {
        html += `
            <div class="application-item">
                <div class="application-header">
                    <h4>${app.applicantName}</h4>
                    <span class="status-badge ${app.status}">${app.status}</span>
                </div>
                <p>Phone: ${app.applicantPhone}</p>
                <p>Skills: ${app.skills.join(', ')}</p>
                <p>Applied on: ${app.appliedDate}</p>
                <div class="application-actions">
                    <button class="btn btn-sm btn-primary" onclick="updateApplicationStatus(${app.id}, 'approved')">
                        Approve
                    </button>
                    <button class="btn btn-sm btn-outline" onclick="updateApplicationStatus(${app.id}, 'rejected')">
                        Reject
                    </button>
                </div>
            </div>
        `;
    });
    
    html += '</div><button class="btn btn-outline" onclick="renderDashboard()">Back to Dashboard</button>';
    
    document.getElementById('dashboardContent').innerHTML = html;
}

function updateApplicationStatus(applicationId, status) {
    const application = applications.find(app => app.id === applicationId);
    if (application) {
        application.status = status;
        localStorage.setItem('applications', JSON.stringify(applications));
        showNotification(`Application ${status} successfully`);
        
        const jobId = application.jobId;
        viewJobApplications(jobId);
    }
}

function saveJob(jobId) {
    if (!currentUser) {
        showLoginModal();
        return;
    }
    
    if (!currentUser.savedJobs) currentUser.savedJobs = [];
    
    if (!currentUser.savedJobs.includes(jobId)) {
        currentUser.savedJobs.push(jobId);
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        showNotification('Job saved to your profile');
    } else {
        showNotification('Job already saved', 'info');
    }
}

function updateStats() {
    const counters = {
        jobsCount: jobs.filter(j => j.status === 'open').length,
        providersCount: users.filter(u => u.type === 'provider').length,
        villagesCount: new Set(jobs.map(j => j.location)).size,
        schemesCount: governmentSchemes.length
    };
    
    Object.entries(counters).forEach(([id, value]) => {
        const element = document.getElementById(id);
        if (element) {
            animateCounter(element, value);
        }
    });
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type} show`;
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

function scrollToSection(sectionId) {
    document.getElementById(sectionId).scrollIntoView({ behavior: 'smooth' });
}

function scrollToElement(elementId) {
    const element = document.getElementById(elementId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
}

function toggleMenu() {
    const menu = document.getElementById('navMenu');
    menu.classList.toggle('active');
}

function logout() {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateUI();
    showNotification('Logged out successfully');
    scrollToSection('home');
}

function setupEventListeners() {
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.style.display = 'none';
        }
        
        if (e.target.classList.contains('nav-link')) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active');
            });
            e.target.classList.add('active');
            
            if (window.innerWidth <= 992) {
                toggleMenu();
            }
        }
    });
    
    window.addEventListener('scroll', () => {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 100) {
            navbar.style.boxShadow = 'var(--shadow-lg)';
        } else {
            navbar.style.boxShadow = 'var(--shadow)';
        }
    });
    
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.min = today;
    });
}

window.onload = initApp;