// Global Variables and State Management
let currentTheme = 'light';
let currentPage = 'home';
let currentEditingId = null;
let searchQuery = '';
let selectedCategory = '';
let subscriberCount = 324;

// Mock Data
const blogPosts = [
    {
        id: 1,
        title: "Manchester United's Record-Breaking Transfer Shakes Premier League",
        excerpt: "The Red Devils' £100M acquisition promises to revolutionize their attack as they prepare for a title challenge...",
        content: `<p>In a move that has sent shockwaves through the football world, Manchester United have completed the signing of one of Europe's most coveted forwards in a deal worth £100 million.</p>
        
        <p>The transfer represents the club's commitment to returning to the summit of English football, with manager Erik ten Hag expressing his delight at securing a player he describes as "generational talent."</p>
        
        <p>Initial reports suggest the player has already impressed in training, showcasing the pace, skill, and finishing ability that made him one of the most sought-after players in world football.</p>
        
        <p>This signing is expected to be the catalyst for United's title challenge, with bookmakers already shortening their odds for the Premier League crown.</p>`,
        author: "John Smith",
        date: "2 hours ago",
        category: "Transfer News",
        image: "⚽",
        views: 1847,
        readTime: 4
    },
    {
        id: 2,
        title: "Arsenal's Perfect Start: Analyzing Their Championship Credentials",
        excerpt: "The Gunners' flawless beginning to the season has fans dreaming of their first title in decades...",
        content: `<p>Arsenal's remarkable start to the Premier League season has captured the imagination of football fans worldwide, with many beginning to believe this could finally be their year.</p>
        
        <p>Mikel Arteta's tactical evolution has been evident in every match, with the team displaying a maturity and consistency that was lacking in previous campaigns.</p>
        
        <p>The combination of experienced leadership and emerging young talent has created a perfect storm of success that has propelled them to the top of the table.</p>
        
        <p>Statistical analysis reveals that Arsenal's current form represents their best start to a season since their legendary Invincibles campaign.</p>`,
        author: "Emma Wilson",
        date: "4 hours ago",
        category: "League News",
        image: "🏆",
        views: 2156,
        readTime: 6
    },
    {
        id: 3,
        title: "Tactical Revolution: How Modern Pressing Changed the Game",
        excerpt: "An in-depth analysis of how high-intensity pressing has transformed Premier League football...",
        content: `<p>The modern Premier League has undergone a tactical revolution, with high-intensity pressing becoming the defining characteristic of successful teams.</p>
        
        <p>This evolution began with the arrival of managers like Jürgen Klopp and Pep Guardiola, who introduced sophisticated pressing systems that maximized both defensive solidity and attacking opportunity.</p>
        
        <p>The data reveals that teams employing coordinated pressing win possession in the final third 40% more often than those using traditional defensive approaches.</p>
        
        <p>As the season progresses, the ability to maintain pressing intensity throughout matches has become a crucial differentiator between title contenders and mid-table teams.</p>`,
        author: "David Rodriguez",
        date: "1 day ago",
        category: "Tactical Analysis",
        image: "🎯",
        views: 987,
        readTime: 8
    },
    {
        id: 4,
        title: "Rising Stars: Premier League's Next Generation",
        excerpt: "Meet the young talents who are taking the Premier League by storm this season...",
        content: `<p>The current Premier League season has been a showcase for emerging talent, with several teenagers making significant impacts for their respective clubs.</p>
        
        <p>These young players represent the future of English football, combining technical ability with mental resilience that belies their years.</p>
        
        <p>Academy systems across the country are producing players capable of competing at the highest level, with many already earning international recognition.</p>
        
        <p>The success of these young stars provides hope for the future and demonstrates the strength of youth development in English football.</p>`,
        author: "Lisa Thompson",
        date: "2 days ago",
        category: "Player Analysis",
        image: "🌟",
        views: 1432,
        readTime: 5
    },
    {
        id: 5,
        title: "Manchester City vs Liverpool: Tactical Masterclass Preview",
        excerpt: "Breaking down the key battles and tactical nuances ahead of this weekend's blockbuster clash...",
        content: `<p>This weekend's encounter between Manchester City and Liverpool promises to be a tactical masterclass between two of the Premier League's finest coaches.</p>
        
        <p>Pep Guardiola's possession-based approach will face the ultimate test against Jürgen Klopp's high-intensity pressing system in what could be a title-defining encounter.</p>
        
        <p>Key individual battles across the pitch will likely determine the outcome, with both teams possessing world-class talent in every position.</p>
        
        <p>Historical data suggests these fixtures often produce moments of brilliance that can shift the entire trajectory of a season.</p>`,
        author: "Michael Brown",
        date: "3 days ago",
        category: "Match Reports",
        image: "⚡",
        views: 3241,
        readTime: 7
    },
    {
        id: 6,
        title: "January Transfer Window: Premier League Shopping List",
        excerpt: "Which clubs are set to be the biggest movers in the upcoming transfer window...",
        content: `<p>As January approaches, Premier League clubs are finalizing their transfer strategies with several high-profile moves expected.</p>
        
        <p>Financial constraints and squad registration rules will play crucial roles in determining which deals come to fruition during the winter window.</p>
        
        <p>Several clubs have already indicated their intention to strengthen specific positions, with attacking reinforcements being the most common priority.</p>
        
        <p>The global transfer market continues to evolve, with clubs increasingly looking at data-driven recruitment to identify value opportunities.</p>`,
        author: "Sarah Davis",
        date: "1 week ago",
        category: "Transfer News",
        image: "💼",
        views: 856,
        readTime: 6
    }
];

// Sidebar Data
const topScorers = [
    { name: "Erling Haaland", team: "MCI", goals: 18, avatar: "EH" },
    { name: "Harry Kane", team: "TOT", goals: 15, avatar: "HK" },
    { name: "Mohamed Salah", team: "LIV", goals: 14, avatar: "MS" },
    { name: "Ivan Toney", team: "BRE", goals: 12, avatar: "IT" },
    { name: "Marcus Rashford", team: "MUN", goals: 11, avatar: "MR" }
];

const topAssists = [
    { name: "Kevin De Bruyne", team: "MCI", assists: 12, avatar: "KD" },
    { name: "Bruno Fernandes", team: "MUN", assists: 9, avatar: "BF" },
    { name: "Martin Ødegaard", team: "ARS", assists: 8, avatar: "MO" },
    { name: "Bukayo Saka", team: "ARS", assists: 7, avatar: "BS" },
    { name: "Trent Alexander-Arnold", team: "LIV", assists: 6, avatar: "TA" }
];

const leagueTable = [
    { position: 1, team: "Arsenal", badge: "ARS", points: 47, played: 19 },
    { position: 2, team: "Manchester City", badge: "MCI", points: 45, played: 18 },
    { position: 3, team: "Newcastle", badge: "NEW", points: 39, played: 19 },
    { position: 4, team: "Manchester United", badge: "MUN", points: 38, played: 18 },
    { position: 5, team: "Tottenham", badge: "TOT", points: 36, played: 19 }
];

const faqData = [
    {
        question: "How often is the website updated with new content?",
        answer: "We publish new content daily, including breaking news, match reports, and analysis pieces. Our team works around the clock to ensure you never miss the latest Premier League developments."
    },
    {
        question: "Can I contribute articles or analysis to the website?",
        answer: "We welcome contributions from passionate football fans! Please contact us through our submission form with your article ideas and writing samples for consideration."
    },
    {
        question: "How accurate are the transfer rumors and news?",
        answer: "We maintain strict editorial standards and only publish transfer news from verified sources. All rumors are clearly labeled, and we provide transparency about source reliability."
    },
    {
        question: "Do you cover all Premier League teams equally?",
        answer: "Absolutely! Our coverage philosophy ensures every Premier League club receives fair and comprehensive reporting, regardless of their current league position or fanbase size."
    },
    {
        question: "What makes your tactical analysis different?",
        answer: "Our analysis team includes former professional players and certified coaches who provide insights that go beyond surface-level observations, backed by detailed statistical analysis."
    },
    {
        question: "How can I stay updated with breaking news?",
        answer: "Subscribe to our newsletter for instant notifications, follow us on social media, or enable browser notifications for breaking news alerts delivered directly to your device."
    }
];

const categories = [
    { name: "All", count: blogPosts.length, icon: "📰" },
    { name: "Match Reports", count: blogPosts.filter(p => p.category === "Match Reports").length, icon: "⚽" },
    { name: "Transfer News", count: blogPosts.filter(p => p.category === "Transfer News").length, icon: "💼" },
    { name: "Player Analysis", count: blogPosts.filter(p => p.category === "Player Analysis").length, icon: "🌟" },
    { name: "Tactical Analysis", count: blogPosts.filter(p => p.category === "Tactical Analysis").length, icon: "🎯" },
    { name: "League News", count: blogPosts.filter(p => p.category === "League News").length, icon: "🏆" }
];

// DOM Content Loaded - Initialize the app
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

// Initialize Application
function initializeApp() {
    setupEventListeners();
    loadSidebarData();
    loadHomePage();
    loadFAQData();
    loadAdminData();
    setupScrollEffect();
    setupMobileOptimizations();

    // Initialize theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

// Mobile Optimizations
function setupMobileOptimizations() {
    // Close mobile menu when clicking outside
    document.addEventListener('click', function (e) {
        const navMenu = document.querySelector('.nav-menu');
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');

        if (navMenu && navMenu.classList.contains('active') &&
            !navMenu.contains(e.target) &&
            !mobileMenuBtn.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // Handle screen orientation change
    window.addEventListener('orientationchange', function () {
        setTimeout(function () {
            window.scrollTo(0, window.scrollY);
        }, 100);
    });

    // Optimize touch interactions
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }

    // Handle categories filter scroll on mobile
    const categoriesFilter = document.getElementById('categoriesFilter');
    if (categoriesFilter && window.innerWidth <= 768) {
        categoriesFilter.style.justifyContent = 'flex-start';
        categoriesFilter.style.overflowX = 'auto';
    }
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', toggleMobileMenu);
    }

    // FAQ toggles
    document.addEventListener('click', function (e) {
        if (e.target.closest('.faq-question')) {
            toggleFAQ(e.target.closest('.faq-item'));
        }
    });

    // Form submissions
    const subscriptionForm = document.getElementById('subscriptionForm');
    const postForm = document.getElementById('postForm');

    if (subscriptionForm) {
        subscriptionForm.addEventListener('submit', handleSubscription);
    }

    if (postForm) {
        postForm.addEventListener('submit', handlePostSubmission);
    }

    // Search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keyup', handleSearch);
    }
}

// Theme Management
function toggleTheme() {
    currentTheme = currentTheme === 'light' ? 'dark' : 'light';
    setTheme(currentTheme);
}

function setTheme(theme) {
    currentTheme = theme;
    document.documentElement.setAttribute('data-theme', theme);

    const themeIcon = document.getElementById('themeIcon');
    if (themeIcon) {
        themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
    }

    localStorage.setItem('theme', theme);
}

// Mobile Menu
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}

// Page Navigation
function showPage(pageId) {
    // Hide all pages
    document.querySelectorAll('.page-view').forEach(page => {
        page.classList.remove('active');
    });

    // Show selected page
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        targetPage.classList.add('active');
        currentPage = pageId;
    }

    // Update URL without refreshing
    window.history.pushState({ page: pageId }, '', `#${pageId}`);

    // Close mobile menu if open
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }

    // Load page-specific data
    switch (pageId) {
        case 'home':
            loadHomePage();
            break;
        case 'blog':
            loadBlogPage();
            break;
        case 'categories':
            loadCategoriesPage();
            break;
        case 'admin':
            loadAdminData();
            break;
    }

    // Scroll to top
    window.scrollTo(0, 0);
}

// Load Homepage Data
function loadHomePage() {
    loadFeaturedPosts();
    loadLatestNews();
}

// Load Featured Posts
function loadFeaturedPosts() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;

    const featuredPosts = blogPosts.slice(0, 4);

    featuredGrid.innerHTML = featuredPosts.map(post => `
        <div class="featured-card" onclick="showPost(${post.id})">
            <div class="card-image">${post.image}</div>
            <div class="card-content">
                <h3 class="card-title">${post.title}</h3>
                <p class="card-excerpt">${post.excerpt}</p>
                <div class="card-meta">
                    <div class="author-info">
                        <span>👤 ${post.author}</span>
                        <span>📅 ${post.date}</span>
                        <span>🕒 ${post.readTime} min read</span>
                    </div>
                    <span class="category-tag">${post.category}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Latest News
function loadLatestNews() {
    const latestNews = document.getElementById('latestNews');
    if (!latestNews) return;

    const recentPosts = blogPosts.slice(0, 6);

    latestNews.innerHTML = recentPosts.map(post => `
        <div class="news-card" onclick="showPost(${post.id})">
            <div class="card-image" style="height: 200px;">${post.image}</div>
            <div class="card-content" style="padding: 1.5rem;">
                <h3 class="card-title" style="font-size: 1.2rem;">${post.title}</h3>
                <p class="card-excerpt" style="font-size: 0.9rem;">${post.excerpt.substring(0, 100)}...</p>
                <div class="card-meta">
                    <span class="author-info">${post.author} • ${post.date}</span>
                    <span class="category-tag">${post.category}</span>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Blog Page
function loadBlogPage() {
    loadCategoryFilter();
    loadBlogGrid();
    loadSidebarData(['topScorers2', 'topAssists2']);
}

// Load Category Filter
function loadCategoryFilter() {
    const categoriesFilter = document.getElementById('categoriesFilter');
    if (!categoriesFilter) return;

    categoriesFilter.innerHTML = categories.map(category => `
        <button class="category-btn ${selectedCategory === category.name || (selectedCategory === '' && category.name === 'All') ? 'active' : ''}" 
                onclick="filterByCategory('${category.name}')">
            ${category.icon} ${category.name} (${category.count})
        </button>
    `).join('');
}

// Filter by Category
function filterByCategory(categoryName) {
    selectedCategory = categoryName === 'All' ? '' : categoryName;
    loadCategoryFilter();
    loadBlogGrid();
}

// Load Blog Grid
function loadBlogGrid() {
    const blogGrid = document.getElementById('blogGrid');
    if (!blogGrid) return;

    let filteredPosts = blogPosts;

    // Apply category filter
    if (selectedCategory) {
        filteredPosts = filteredPosts.filter(post => post.category === selectedCategory);
    }

    // Apply search filter
    if (searchQuery) {
        filteredPosts = filteredPosts.filter(post =>
            post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
            post.category.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    blogGrid.innerHTML = filteredPosts.map(post => `
        <div class="news-card" onclick="showPost(${post.id})">
            <div class="card-image" style="height: 200px;">${post.image}</div>
            <div class="card-content" style="padding: 1.5rem;">
                <h3 class="card-title" style="font-size: 1.2rem;">${post.title}</h3>
                <p class="card-excerpt" style="font-size: 0.9rem;">${post.excerpt.substring(0, 120)}...</p>
                <div class="card-meta">
                    <div class="author-info">
                        <span>👤 ${post.author}</span>
                        <span>📅 ${post.date}</span>
                        <span>👁️ ${post.views}</span>
                    </div>
                    <span class="category-tag">${post.category}</span>
                </div>
            </div>
        </div>
    `).join('');

    if (filteredPosts.length === 0) {
        blogGrid.innerHTML = `
            <div class="text-center" style="grid-column: 1 / -1; padding: 4rem;">
                <h3>No posts found</h3>
                <p>Try adjusting your search or category filter.</p>
            </div>
        `;
    }
}

// Load Sidebar Data
function loadSidebarData(specific = null) {
    const sidebarElements = specific || ['topScorers', 'topAssists', 'leagueTable'];

    sidebarElements.forEach(elementId => {
        const element = document.getElementById(elementId);
        if (!element) return;

        if (elementId.includes('topScorers')) {
            element.innerHTML = topScorers.map(player => `
                <li class="stats-item">
                    <div class="player-info">
                        <div class="player-avatar">${player.avatar}</div>
                        <div>
                            <div style="font-weight: 600;">${player.name}</div>
                            <div style="font-size: 0.8rem; color: var(--text-secondary);">${player.team}</div>
                        </div>
                    </div>
                    <div class="stat-value">${player.goals}</div>
                </li>
            `).join('');
        } else if (elementId.includes('topAssists')) {
            element.innerHTML = topAssists.map(player => `
                <li class="stats-item">
                    <div class="player-info">
                        <div class="player-avatar">${player.avatar}</div>
                        <div>
                            <div style="font-weight: 600;">${player.name}</div>
                            <div style="font-size: 0.8rem; color: var(--text-secondary);">${player.team}</div>
                        </div>
                    </div>
                    <div class="stat-value">${player.assists}</div>
                </li>
            `).join('');
        } else if (elementId.includes('leagueTable')) {
            element.innerHTML = leagueTable.map(team => `
                <li class="stats-item">
                    <div class="player-info">
                        <div class="team-badge">${team.badge}</div>
                        <div>
                            <div style="font-weight: 600;">${team.position}. ${team.team}</div>
                            <div style="font-size: 0.8rem; color: var(--text-secondary);">Played: ${team.played}</div>
                        </div>
                    </div>
                    <div class="stat-value">${team.points}</div>
                </li>
            `).join('');
        }
    });
}

// Show Individual Post
function showPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    // Increment view count
    post.views++;

    const postContent = document.getElementById('postContent');
    if (postContent) {
        postContent.innerHTML = `
            <div class="post-header">
                <h1 class="post-title">${post.title}</h1>
                <div class="post-meta">
                    <span>👤 ${post.author}</span>
                    <span>📅 ${post.date}</span>
                    <span>🕒 ${post.readTime} min read</span>
                    <span>👁️ ${post.views} views</span>
                    <span class="category-tag">${post.category}</span>
                </div>
            </div>
            <div class="post-image">${post.image}</div>
            <div class="post-content-wrapper">
                <div class="post-content">${post.content}</div>
            </div>
            <div class="comments-section">
                <h3 style="margin-bottom: 2rem;">Comments</h3>
                <div class="comment-form">
                    <h4 style="margin-bottom: 1rem;">Leave a Comment</h4>
                    <form onsubmit="return false;">
                        <div class="form-row">
                            <div class="form-group">
                                <label class="form-label">Name</label>
                                <input type="text" class="form-input" required>
                            </div>
                            <div class="form-group">
                                <label class="form-label">Email</label>
                                <input type="email" class="form-input" required>
                            </div>
                        </div>
                        <div class="form-group">
                            <label class="form-label">Comment</label>
                            <textarea class="form-textarea" placeholder="Share your thoughts..." required></textarea>
                        </div>
                        <button type="submit" class="btn" onclick="showNotification('Comment submitted successfully!', 'success')">Post Comment</button>
                    </form>
                </div>
                <div class="comment">
                    <div class="comment-header">
                        <span class="comment-author">Alex Johnson</span>
                        <span class="comment-date">2 hours ago</span>
                    </div>
                    <p>Great analysis! This really puts the transfer into perspective.</p>
                </div>
                <div class="comment">
                    <div class="comment-header">
                        <span class="comment-author">Sarah Mitchell</span>
                        <span class="comment-date">4 hours ago</span>
                    </div>
                    <p>I've been following this story closely. Excited to see how this impacts the team's performance.</p>
                </div>
            </div>
        `;
    }

    // Load related posts
    loadRelatedPosts(post);
    loadSidebarData(['leagueTable2']);

    showPage('post');
}

// Load Related Posts
function loadRelatedPosts(currentPost) {
    const relatedPosts = document.getElementById('relatedPosts');
    if (!relatedPosts) return;

    const related = blogPosts
        .filter(p => p.id !== currentPost.id && p.category === currentPost.category)
        .slice(0, 3);

    relatedPosts.innerHTML = related.map(post => `
        <div class="news-card" onclick="showPost(${post.id})" style="margin-bottom: 1rem;">
            <div class="card-content" style="padding: 1rem;">
                <h4 style="font-size: 1rem; margin-bottom: 0.5rem;">${post.title.substring(0, 60)}...</h4>
                <p style="font-size: 0.8rem; color: var(--text-secondary); margin-bottom: 0.5rem;">${post.excerpt.substring(0, 80)}...</p>
                <div style="font-size: 0.7rem; color: var(--text-secondary);">${post.date}</div>
            </div>
        </div>
    `).join('');
}

// Search Functionality
function handleSearch() {
    const searchInput = document.getElementById('searchInput');
    if (!searchInput) return;

    searchQuery = searchInput.value.trim();

    if (currentPage === 'blog') {
        loadBlogGrid();
    }
}

// FAQ Functionality
function loadFAQData() {
    const faqList = document.getElementById('faqList');
    if (!faqList) return;

    faqList.innerHTML = faqData.map((faq, index) => `
        <div class="faq-item" data-index="${index}">
            <div class="faq-question">
                <span>${faq.question}</span>
                <span class="faq-icon">+</span>
            </div>
            <div class="faq-answer">
                <p>${faq.answer}</p>
            </div>
        </div>
    `).join('');
}

function toggleFAQ(faqItem) {
    faqItem.classList.toggle('active');
}

// Subscription Handling
function handleSubscription(e) {
    e.preventDefault();
    const emailInput = document.getElementById('emailSubscription');

    if (emailInput && emailInput.value) {
        subscriberCount++;
        document.getElementById('subscribers').textContent = subscriberCount.toLocaleString();
        emailInput.value = '';
        showNotification('Successfully subscribed to newsletter!', 'success');
    }
}

// Admin Functions
function loadAdminData() {
    loadPostsTable();
    updateAdminStats();
}

function updateAdminStats() {
    const totalViews = blogPosts.reduce((sum, post) => sum + post.views, 0);

    document.getElementById('totalPosts').textContent = blogPosts.length;
    document.getElementById('totalComments').textContent = '48'; // Mock data
    document.getElementById('totalViews').textContent = totalViews.toLocaleString();
    document.getElementById('subscribers').textContent = subscriberCount.toLocaleString();
}

function loadPostsTable() {
    const tableBody = document.getElementById('postsTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = blogPosts.map(post => `
        <tr>
            <td>${post.title.substring(0, 40)}...</td>
            <td>${post.category}</td>
            <td>${post.author}</td>
            <td>${post.date}</td>
            <td>${post.views}</td>
            <td>
                <div class="action-buttons">
                    <button class="btn btn-small" onclick="editPost(${post.id})">Edit</button>
                    <button class="btn btn-small btn-danger" onclick="deletePost(${post.id})">Delete</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function showAddPostForm() {
    document.getElementById('adminForm').classList.remove('hidden');
    document.getElementById('formTitle').textContent = 'Add New Post';
    clearPostForm();
    currentEditingId = null;
}

function hideAddPostForm() {
    document.getElementById('adminForm').classList.add('hidden');
    clearPostForm();
    currentEditingId = null;
}

function clearPostForm() {
    document.getElementById('postTitle').value = '';
    document.getElementById('postCategory').value = '';
    document.getElementById('postAuthor').value = '';
    document.getElementById('postReadTime').value = '5';
    document.getElementById('postExcerpt').value = '';
    document.getElementById('postContent').value = '';
}

function editPost(postId) {
    const post = blogPosts.find(p => p.id === postId);
    if (!post) return;

    currentEditingId = postId;
    document.getElementById('formTitle').textContent = 'Edit Post';
    document.getElementById('postTitle').value = post.title;
    document.getElementById('postCategory').value = post.category;
    document.getElementById('postAuthor').value = post.author;
    document.getElementById('postReadTime').value = post.readTime;
    document.getElementById('postExcerpt').value = post.excerpt;
    document.getElementById('postContent').value = post.content;
    document.getElementById('adminForm').classList.remove('hidden');
}

function deletePost(postId) {
    if (confirm('Are you sure you want to delete this post?')) {
        const index = blogPosts.findIndex(p => p.id === postId);
        if (index > -1) {
            blogPosts.splice(index, 1);
            loadPostsTable();
            updateAdminStats();
            showNotification('Post deleted successfully!', 'success');
        }
    }
}

function handlePostSubmission(e) {
    e.preventDefault();

    const formData = {
        title: document.getElementById('postTitle').value,
        category: document.getElementById('postCategory').value,
        author: document.getElementById('postAuthor').value,
        readTime: parseInt(document.getElementById('postReadTime').value),
        excerpt: document.getElementById('postExcerpt').value,
        content: document.getElementById('postContent').value,
        date: 'Just now',
        views: 0,
        image: getRandomIcon()
    };

    if (currentEditingId) {
        // Edit existing post
        const postIndex = blogPosts.findIndex(p => p.id === currentEditingId);
        if (postIndex > -1) {
            blogPosts[postIndex] = { ...blogPosts[postIndex], ...formData };
            showNotification('Post updated successfully!', 'success');
        }
    } else {
        // Add new post
        const newPost = {
            id: Math.max(...blogPosts.map(p => p.id)) + 1,
            ...formData
        };
        blogPosts.unshift(newPost);
        showNotification('Post created successfully!', 'success');
    }

    hideAddPostForm();
    loadPostsTable();
    updateAdminStats();
}

function getRandomIcon() {
    const icons = ['⚽', '🏆', '🎯', '⚡', '🌟', '💼', '🔥', '⭐'];
    return icons[Math.floor(Math.random() * icons.length)];
}

// Categories Page
function loadCategoriesPage() {
    const categoriesGrid = document.getElementById('categoriesGrid');
    const categoryStats = document.getElementById('categoryStats');

    if (categoriesGrid) {
        categoriesGrid.innerHTML = categories.slice(1).map(category => `
            <div class="featured-card" onclick="filterByCategory('${category.name}'); showPage('blog');">
                <div class="card-image" style="font-size: 4rem;">${category.icon}</div>
                <div class="card-content">
                    <h3 class="card-title">${category.name}</h3>
                    <p class="card-excerpt">Explore ${category.count} articles in ${category.name.toLowerCase()}</p>
                    <div class="card-meta">
                        <span class="category-tag">${category.count} Posts</span>
                    </div>
                </div>
            </div>
        `).join('');
    }

    if (categoryStats) {
        categoryStats.innerHTML = categories.slice(1).map(category => `
            <li class="stats-item">
                <div class="player-info">
                    <div class="team-badge">${category.icon}</div>
                    <div>
                        <div style="font-weight: 600;">${category.name}</div>
                        <div style="font-size: 0.8rem; color: var(--text-secondary);">Articles</div>
                    </div>
                </div>
                <div class="stat-value">${category.count}</div>
            </li>
        `).join('');
    }
}

// Scroll Effects
function setupScrollEffect() {
    const header = document.getElementById('header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

// Notification System
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.remove();
    }, 4000);
}

// Handle browser back/forward
window.addEventListener('popstate', function (e) {
    if (e.state && e.state.page) {
        showPage(e.state.page);
    }
});