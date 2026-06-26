document.addEventListener('DOMContentLoaded', () => {
    // Farm Data Sources
    const cropData = {
        'Maize': {
            image: 'https://images.unsplash.com/photo-1599940824399-b87987ceb72a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            status: '<span style="color: #388e3c; font-weight: bold;">Healthy</span>',
            yieldExpected: '250 Tons',
            harvestDate: 'Oct 15, 2026',
            moistureLevel: '14%',
            notes: 'Irrigation scheduled for next week. Growth is optimal.'
        },
        'Wheat': {
            image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            status: '<span style="color: #f57c00; font-weight: bold;">Monitoring</span>',
            yieldExpected: '180 Tons',
            harvestDate: 'Nov 02, 2026',
            moistureLevel: '12%',
            notes: 'Pest control applied recently. Checking daily.'
        },
        'Soybeans': {
            image: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            status: '<span style="color: #388e3c; font-weight: bold;">Optimal</span>',
            yieldExpected: '120 Tons',
            harvestDate: 'Sep 28, 2026',
            moistureLevel: '15%',
            notes: 'Growth rate exceeding expectations due to new fertilizer.'
        }
    };

    const livestockData = {
        'Dairy Cattle': {
            image: 'https://images.unsplash.com/photo-1596733430284-f74372604988?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            headCount: '150',
            health: 'Good',
            dailyProduction: '3,200 Liters (Milk)',
            vaccination: 'Up to date'
        },
        'Poultry': {
            image: 'https://images.unsplash.com/photo-1548550023-2bf3c49b1320?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            headCount: '5,000',
            health: 'Excellent',
            dailyProduction: '4,800 Eggs',
            vaccination: 'Scheduled for next month'
        },
        'Sheep': {
            image: 'https://images.unsplash.com/photo-1484557985045-edf25e08da73?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
            headCount: '300',
            health: 'Fair',
            dailyProduction: 'N/A',
            vaccination: 'Needs attention for seasonal flu'
        }
    };

    // UI Initializer for Data Viewers
    function setupViewer(menuId, viewerId, dataObj, icon, titleSuffix) {
        const menu = document.getElementById(menuId);
        const viewer = document.getElementById(viewerId);

        if(!menu || !viewer) return;

        Object.keys(dataObj).forEach(item => {
            const btn = document.createElement('button');
            btn.className = 'tab-btn';
            btn.innerHTML = `${icon} ${item}`;
            
            btn.addEventListener('click', () => {
                // Update active state
                menu.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                // Populate data
                const data = dataObj[item];
                viewer.classList.add('active-data');
                
                // Construct HTML from data entries
                let html = `<h3>${item} ${titleSuffix}</h3>`;
                if(data.image) {
                    html += `<img src="${data.image}" alt="${item}" style="width:100%; height:200px; object-fit:cover; border-radius:10px; margin-bottom:1.5rem;">`;
                }
                
                for (const [key, value] of Object.entries(data)) {
                    if(key === 'image') continue; // skip image in text iteration
                    // Format camelCase keys to Title Case for labels
                    const label = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
                    html += `<p><strong>${label}:</strong> <span>${value}</span></p>`;
                }
                
                viewer.innerHTML = html;
            });
            
            menu.appendChild(btn);
        });
    }

    // Initialize Viewers
    setupViewer('crop-menu', 'crop-viewer', cropData, '🌽', 'Production Data');
    setupViewer('livestock-menu', 'livestock-viewer', livestockData, '🐄', 'Inventory Details');

    // Populate Financial Records
    const expenses = [
        { item: 'Fertilizers & Seeds', amount: '-$12,500' },
        { item: 'Equipment Maintenance', amount: '-$3,200' },
        { item: 'Labor (Monthly)', amount: '-$8,000' },
        { item: 'Utilities & Water', amount: '-$1,800' }
    ];

    const revenue = [
        { item: 'Maize Sales (Q2)', amount: '+$45,000' },
        { item: 'Dairy Contracts', amount: '+$18,500' },
        { item: 'Poultry Exports', amount: '+$12,000' }
    ];

    const reports = [
        { month: 'June 2026', profit: '+$50,000' },
        { month: 'May 2026', profit: '+$42,300' },
        { month: 'April 2026', profit: '+$38,900' },
        { month: 'March 2026', profit: '+$31,500' }
    ];

    const expList = document.getElementById('expenses-list');
    if(expList) {
        expenses.forEach(e => {
            expList.innerHTML += `<li><span>${e.item}</span> <span class="amount negative">${e.amount}</span></li>`;
        });
    }

    const revList = document.getElementById('revenue-list');
    if(revList) {
        revenue.forEach(r => {
            revList.innerHTML += `<li><span>${r.item}</span> <span class="amount positive">${r.amount}</span></li>`;
        });
    }

    const repList = document.getElementById('reports-list');
    if(repList) {
        reports.forEach(r => {
            repList.innerHTML += `
                <li>
                    <strong style="font-size: 1.1rem; color: #2E7D32;">${r.month}</strong>
                    <div style="margin-top: 15px; font-size: 1.5rem;" class="amount positive">${r.profit}</div>
                    <div style="color: #718096; font-size: 0.95rem; margin-top: 5px;">Net Profit</div>
                </li>`;
        });
    }

    // Smooth Scrolling for Navigation Links
    document.querySelectorAll('nav a[href^="#"], .btn[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const currentTheme = localStorage.getItem('theme') || 'light';

    if (currentTheme === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggleBtn.innerHTML = '☀️ Light Mode';
    }

    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            if (document.body.getAttribute('data-theme') === 'dark') {
                document.body.removeAttribute('data-theme');
                localStorage.setItem('theme', 'light');
                themeToggleBtn.innerHTML = '🌙 Dark Mode';
            } else {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggleBtn.innerHTML = '☀️ Light Mode';
            }
        });
    }
});
