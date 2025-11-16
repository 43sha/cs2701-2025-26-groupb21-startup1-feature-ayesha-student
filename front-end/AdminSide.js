// Navigation link handlers
document.querySelectorAll('.sidebar ul li a').forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        const section = this.getAttribute('href').substring(1);
        handleNavigation(section);
    });
});

// Handle navigation between sections
function handleNavigation(section) {
    console.log('Navigating to:', section);
    
    switch(section) {
        case 'dashboard':
            showDashboard();
            break;
        case 'users':
            showUsers();
            break;
        case 'settings':
            showSettings();
            break;
        case 'reports':
            showReports();
            break;
        case 'logout':
            handleLogout();
            break;
        default:
            showDashboard();
    }
}

// Display dashboard content
function showDashboard() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="header">
            <h2>Dashboard</h2>
        </div>
        <div class="dashboard-grid">
            <div class="card">
                <h3>Total Users</h3>
                <p>1,234</p>
            </div>
            <div class="card">
                <h3>Active Sessions</h3>
                <p>567</p>
            </div>
            <div class="card">
                <h3>System Status</h3>
                <p>Online</p>
            </div>
            <div class="card">
                <h3>Last Updated</h3>
                <p>Today at 10:45 AM</p>
            </div>
        </div>
    `;
}

// Display users section
function showUsers() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="header">
            <h2>User Management</h2>
        </div>
        <div class="card">
            <p>User management features coming soon...</p>
        </div>
    `;
}

// Display settings section
function showSettings() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="header">
            <h2>Settings</h2>
        </div>
        <div class="card">
            <p>System settings coming soon...</p>
        </div>
    `;
}

// Display reports section
function showReports() {
    const mainContent = document.querySelector('.main-content');
    mainContent.innerHTML = `
        <div class="header">
            <h2>Reports</h2>
        </div>
        <div class="card">
            <p>Reports and analytics coming soon...</p>
        </div>
    `;
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to logout?')) {
        console.log('Logging out...');
        alert('Logged out successfully!');
    }
}
