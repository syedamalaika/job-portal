document.addEventListener('DOMContentLoaded', () => {
    // 1. Mock Data
    const jobs = [
        {
            id: 1,
            title: "Senior Frontend Developer",
            company: "TechFlow Solutions",
            location: "New York, USA",
            type: "Full-time",
            experience: "Senior",
            salary: 150000,
            posted: "2 hours ago",
            logo: "TF",
            color: "#4f46e5"
        },
        {
            id: 2,
            title: "Product Designer UI/UX",
            company: "Creative Studio",
            location: "Remote",
            type: "Remote",
            experience: "Mid",
            salary: 110000,
            posted: "1 day ago",
            logo: "CS",
            color: "#ec4899"
        },
        {
            id: 3,
            title: "Backend Engineer (Node.js)",
            company: "DataSync Inc",
            location: "Austin, TX",
            type: "Contract",
            experience: "Mid",
            salary: 95000,
            posted: "5 hours ago",
            logo: "DS",
            color: "#10b981"
        },
        {
            id: 4,
            title: "Junior React Developer",
            company: "Bright Minds",
            location: "San Francisco",
            type: "Full-time",
            experience: "Entry",
            salary: 85000,
            posted: "3 days ago",
            logo: "BM",
            color: "#f59e0b"
        },
        {
            id: 5,
            title: "Technical Content Writer",
            company: "CodePedia",
            location: "London, UK",
            type: "Full-time",
            experience: "Mid",
            salary: 65000,
            posted: "12 hours ago",
            logo: "CP",
            color: "#6366f1"
        },
        {
            id: 6,
            title: "Mobile App Developer",
            company: "AppLabs",
            location: "Remote",
            type: "Remote",
            experience: "Senior",
            salary: 165000,
            posted: "4 days ago",
            logo: "AL",
            color: "#ef4444"
        }
    ];

    // 2. DOM Elements
    const jobList = document.getElementById('jobList');
    const resultsCount = document.getElementById('resultsCount');
    const salaryRange = document.getElementById('salaryRange');
    const salaryVal = document.getElementById('salaryVal');
    const expLevel = document.getElementById('expLevel');
    const setSearch = document.getElementById('jobSearch');
    const setLoc = document.getElementById('locationSearch');
    const resetBtn = document.getElementById('resetFilters');

    // 3. Render Jobs
    const renderJobs = (filteredJobs) => {
        jobList.innerHTML = '';
        resultsCount.textContent = `${filteredJobs.length} Jobs Found`;

        if (filteredJobs.length === 0) {
            jobList.innerHTML = `
                <div class="col-12 text-center py-5">
                    <i class="bi bi-search fs-1 text-muted mb-3 d-block"></i>
                    <h5 class="text-muted">No jobs match your search criteria.</h5>
                </div>
            `;
            return;
        }

        filteredJobs.forEach(job => {
            const badgeClass = `badge-${job.type.toLowerCase()}`;
            const col = document.createElement('div');
            col.className = 'col-12';
            col.innerHTML = `
                <div class="job-card p-4">
                    <div class="row align-items-center">
                        <div class="col-auto">
                            <div class="company-logo" style="background-color: ${job.color}15; color: ${job.color}">
                                ${job.logo}
                            </div>
                        </div>
                        <div class="col">
                            <h5 class="fw-bold mb-1">${job.title}</h5>
                            <p class="text-muted small mb-2">${job.company} &bull; ${job.location}</p>
                            <div class="d-flex gap-2 flex-wrap">
                                <span class="job-badge ${badgeClass}">${job.type}</span>
                                <span class="job-badge bg-light text-dark">${job.experience} Level</span>
                                <span class="job-badge bg-light text-dark">$${(job.salary / 1000)}k/year</span>
                            </div>
                        </div>
                        <div class="col-md-auto text-md-end mt-3 mt-md-0">
                            <p class="small text-muted mb-3">Posted ${job.posted}</p>
                            <button class="btn btn-primary rounded-pill px-4 apply-btn" data-title="${job.title}" onclick="openApplyModal('${job.title}')">
                                Apply Now
                            </button>
                        </div>
                    </div>
                </div>
            `;
            jobList.appendChild(col);
        });
    };

    // 4. Filtering Logic
    const filterJobs = () => {
        const searchTerm = setSearch.value.toLowerCase();
        const locTerm = setLoc.value.toLowerCase();
        const maxSalary = parseInt(salaryRange.value);
        const level = expLevel.value;
        const selectedTypes = Array.from(document.querySelectorAll('.filter-check:checked')).map(c => c.value);

        const filtered = jobs.filter(job => {
            const matchSearch = job.title.toLowerCase().includes(searchTerm) || job.company.toLowerCase().includes(searchTerm);
            const matchLoc = job.location.toLowerCase().includes(locTerm);
            const matchSalary = job.salary <= maxSalary;
            const matchLevel = level === 'all' || job.experience === level;
            const matchType = selectedTypes.length === 0 || selectedTypes.includes(job.type);

            return matchSearch && matchLoc && matchSalary && matchLevel && matchType;
        });

        renderJobs(filtered);
    };

    // 5. Global Modal Event (Workaround for dynamic scope)
    window.openApplyModal = (title) => {
        document.getElementById('modalJobTitle').textContent = `Applying for: ${title}`;
        const modal = new bootstrap.Modal(document.getElementById('applyModal'));
        modal.show();
    };

    // 6. Event Listeners
    salaryRange.addEventListener('input', (e) => {
        salaryVal.textContent = `$${(e.target.value / 1000)}k`;
        filterJobs();
    });

    [expLevel, setSearch, setLoc].forEach(el => el.addEventListener('input', filterJobs));
    document.querySelectorAll('.filter-check').forEach(el => el.addEventListener('change', filterJobs));
    document.getElementById('mainSearchBtn').addEventListener('click', filterJobs);

    resetBtn.addEventListener('click', () => {
        setSearch.value = '';
        setLoc.value = '';
        expLevel.value = 'all';
        salaryRange.value = 200000;
        salaryVal.textContent = '$200k';
        document.querySelectorAll('.filter-check').forEach(c => c.checked = false);
        filterJobs();
    });

    // 7. Form Handling
    document.getElementById('applyForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = e.target.querySelector('button');
        btn.disabled = true;
        btn.innerHTML = '<span class="spinner-border spinner-border-sm me-2"></span>Submitting...';

        setTimeout(() => {
            alert('Application submitted successfully!');
            bootstrap.Modal.getInstance(document.getElementById('applyModal')).hide();
            btn.innerHTML = 'Submit Application';
            btn.disabled = false;
            e.target.reset();
        }, 1500);
    });

    // Initial Render
    renderJobs(jobs);
});
