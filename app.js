// Mocking real-time data
const chartContainer = document.getElementById('market-chart');
const logWindow = document.getElementById('log-window');

// Initialize Chart
function initChart() {
    for (let i = 0; i < 20; i++) {
        const bar = document.createElement('div');
        bar.className = 'bar';
        bar.style.height = `${Math.floor(Math.random() * 80) + 10}%`;
        chartContainer.appendChild(bar);
    }
}

// Update Chart
function updateChart() {
    const bars = document.querySelectorAll('.bar');
    bars.forEach(bar => {
        bar.style.height = `${Math.floor(Math.random() * 80) + 10}%`;
    });
}

// System Logs
const logMessages = [
    "RE-ROUTING POWER TO CORE...",
    "NODE_88-X ENCRYPTED",
    "MARKET VOLATILITY DETECTED",
    "UPLINK SYNCHRONIZED",
    "DATA PACKET RECEIVED (32kb)",
    "ARBITRAGE OPPORTUNITY: ETH/SOL",
    "DECRYPTING LEDGER..."
];

function addLog() {
    const entry = document.createElement('div');
    entry.className = 'log-entry';
    entry.textContent = `> ${logMessages[Math.floor(Math.random() * logMessages.length)]}`;
    logWindow.prepend(entry);

    if (logWindow.children.length > 15) {
        logWindow.removeChild(logWindow.lastChild);
    }
}

// Run interactions
initChart();
setInterval(updateChart, 2000);
setInterval(addLog, 3000);

// Search interaction
document.querySelector('.search-bar input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const val = e.target.value;
        const entry = document.createElement('div');
        entry.className = 'log-entry';
        entry.style.color = 'var(--cyber-blue)';
        entry.textContent = `> QUERY: ${val.toUpperCase()}... NOT FOUND`;
        logWindow.prepend(entry);
        e.target.value = '';
    }
});
