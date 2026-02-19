document.addEventListener('DOMContentLoaded', () => {
    const viewContainer = document.getElementById('view-container');
    const navLinks = document.querySelectorAll('.nav-link');

    // Simple Router
    const routes = {
        'home': renderHome,
        'jobs': renderJobs,
        'prep': renderPrep,
        'companies': renderCompanies,
        'dsa': renderDSA
    };

    function handleRoute() {
        const hash = window.location.hash.slice(1) || 'home';
        const view = routes[hash] || renderHome;

        // Update active link
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${hash}`);
        });

        // Trigger view rendering
        view();
        window.scrollTo(0, 0);
    }

    window.addEventListener('hashchange', handleRoute);
    handleRoute();

    // Rendering Functions
    function renderHome() {
        viewContainer.innerHTML = `
            <section class="hero">
                <div class="hero-bg">
                    <div class="hero-blob blob-1"></div>
                    <div class="hero-blob blob-2"></div>
                </div>
                <div class="hero-content">
                    <h1 class="floating">Launch Your Career To The Next Level</h1>
                    <p>Comprehensive job portal and interview preparation platform for the modern engineer.</p>
                    <div class="hero-actions">
                        <a href="#jobs" class="btn btn-primary">Find Jobs</a>
                        <a href="#dsa" class="btn btn-secondary">Start Preparing</a>
                    </div>
                </div>
            </section>
        `;
    }

    function renderJobs() {
        viewContainer.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2>Latest Opportunities</h2>
                    <div class="search-bar">
                        <input type="text" id="job-search" placeholder="Search roles, companies, or skills..." onkeyup="filterJobs()">
                    </div>
                </div>
                <div id="job-grid" class="card-grid">
                    ${renderJobCards(appData.jobs)}
                </div>
            </div>
        `;
    }

    function renderJobCards(jobs) {
        return jobs.map(job => `
            <div class="card job-card">
                <div class="job-header">
                    <h3>${job.title}</h3>
                    <span class="job-type">${job.type}</span>
                </div>
                <p class="company">${job.company}</p>
                <div class="job-details">
                    <span>📍 ${job.location}</span>
                    <span>💰 ${job.salary}</span>
                </div>
                <div class="tags">
                    ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
                <button class="btn btn-primary" style="width: 100%; margin-top: 1rem;">Apply Now</button>
            </div>
        `).join('');
    }

    window.filterJobs = () => {
        const query = document.getElementById('job-search').value.toLowerCase();
        const filtered = appData.jobs.filter(job =>
            job.title.toLowerCase().includes(query) ||
            job.company.toLowerCase().includes(query) ||
            job.tags.some(t => t.toLowerCase().includes(query))
        );
        document.getElementById('job-grid').innerHTML = renderJobCards(filtered);
    };

    function renderPrep() {
        const prepCards = appData.prepSubjects.map(sub => `
            <div class="card prep-card">
                <div class="icon-box">${sub.icon}</div>
                <h3>${sub.title}</h3>
                <div class="topic-list">
                    ${sub.topics.map(topic => `
                        <div class="topic-item">
                            <span class="topic-name">${topic.name}</span>
                            <div class="topic-actions">
                                <span class="practice-count">${topic.practice}</span>
                                <button class="btn-text">Notes</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                <button class="btn btn-primary" style="margin-top: 1.5rem; width: 100%;">View Full Course</button>
            </div>
        `).join('');

        viewContainer.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2>Preparation Hub</h2>
                    <p>Master every aspect of the interview process</p>
                </div>
                <div class="card-grid">${prepCards}</div>
            </div>
        `;
    }

    function renderCompanies() {
        const companyCards = appData.companies.map(comp => `
            <div class="card company-card">
                <div class="company-logo-box">${comp.logo}</div>
                <h3>${comp.name}</h3>
                <p class="pattern"><strong>Pattern:</strong> ${comp.pattern}</p>
                <div class="process-steps">
                    ${comp.process.map((step, i) => `<span class="step">${i + 1}. ${step}</span>`).join('')}
                </div>
                <div class="eligibility-box">
                    <strong>Eligibility:</strong> ${comp.eligibility}
                </div>
                <button class="btn btn-primary" style="margin-top: 1.5rem; width: 100%;">View Syllabus</button>
            </div>
        `).join('');

        viewContainer.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2>Company Insights</h2>
                    <p>In-depth patterns and syllabus for top recruiters</p>
                </div>
                <div class="card-grid">${companyCards}</div>
            </div>
        `;
    }

    function renderDSA() {
        viewContainer.innerHTML = `
            <div class="container">
                <div class="section-header">
                    <h2>DSA Prep Sheet</h2>
                    <div class="search-bar">
                        <input type="text" id="dsa-search" placeholder="Search problems or categories..." onkeyup="filterDSA()">
                    </div>
                </div>
                <div id="dsa-content" class="dsa-sheet-container">
                    ${renderDSACategories(appData.dsaSheet)}
                </div>
            </div>
        `;
    }

    function renderDSACategories(data) {
        return data.map(cat => `
            <div class="dsa-category">
                <h3 class="category-title">${cat.category}</h3>
                <table class="dsa-table">
                    <thead>
                        <tr>
                            <th>Problem</th>
                            <th>Difficulty</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${cat.problems.map(prob => `
                            <tr>
                                <td>${prob.name}</td>
                                <td><span class="difficulty ${prob.difficulty.toLowerCase()}">${prob.difficulty}</span></td>
                                <td><a href="#" class="solve-btn">Solve</a></td>
                            </tr>
                        `).join('')}
                    </tbody>
                </table>
            </div>
        `).join('');
    }

    window.filterDSA = () => {
        const query = document.getElementById('dsa-search').value.toLowerCase();
        const filtered = appData.dsaSheet.map(cat => ({
            ...cat,
            problems: cat.problems.filter(p => p.name.toLowerCase().includes(query))
        })).filter(cat => cat.problems.length > 0 || cat.category.toLowerCase().includes(query));
        document.getElementById('dsa-content').innerHTML = renderDSACategories(filtered);
    };

    // Theme Toggle
    document.getElementById('theme-toggle').addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
    });
});
