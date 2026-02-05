// dashboard.js - Dashboard Logic

document.addEventListener("DOMContentLoaded", async () => {
  console.log("📊 SafeGuard Dashboard Loading...");

  // Load history from storage
  const result = await chrome.storage.local.get(["history"]);
  const history = result.history || [];

  console.log(`📝 Loaded ${history.length} history items`);

  if (history.length === 0) {
    showEmptyState();
    return;
  }

  hideEmptyState();

  // Calculate stats
  calculateStats(history);

  // Draw charts
  drawTimeChart(history);
  drawTypesChart(history);

  // Show recent activity
  showRecentActivity(history);

  // Show dangerous sites
  showDangerousSites(history);

  // Setup event listeners
  setupEventListeners();
});

// Calculate overall stats
function calculateStats(history) {
  let safeCount = 0;
  let warningCount = 0;
  let dangerCount = 0;

  history.forEach((item) => {
    if (item.safety_rating === "safe") safeCount++;
    else if (item.safety_rating === "warning") warningCount++;
    else if (item.safety_rating === "dangerous") dangerCount++;
  });

  document.getElementById("totalPagesAnalyzed").textContent = history.length;
  document.getElementById("safePages").textContent = safeCount;
  document.getElementById("warningPages").textContent = warningCount;
  document.getElementById("dangerPages").textContent = dangerCount;
}

// Draw time-based chart
function drawTimeChart(history) {
  // Group by day
  const dayData = {};

  history.forEach((item) => {
    const date = new Date(item.timestamp);
    const dateKey = date.toLocaleDateString("ar-EG");

    if (!dayData[dateKey]) {
      dayData[dateKey] = { total: 0, bullying: 0 };
    }

    dayData[dateKey].total++;
    if (item.bullying_count > 0) {
      dayData[dateKey].bullying++;
    }
  });

  const labels = Object.keys(dayData).slice(-7); // Last 7 days
  const data = labels.map((label) => {
    const day = dayData[label];
    return ((day.bullying / day.total) * 100).toFixed(1);
  });

  const ctx = document.getElementById("timeChart");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: labels,
      datasets: [
        {
          label: "نسبة التنمر (%)",
          data: data,
          borderColor: "#f44336",
          backgroundColor: "rgba(244, 67, 54, 0.1)",
          tension: 0.4,
          fill: true,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          display: true,
          position: "bottom",
        },
      },
      scales: {
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            callback: (value) => value + "%",
          },
        },
      },
    },
  });
}

// Draw bullying types chart
function drawTypesChart(history) {
  const typeCounts = {};

  history.forEach((item) => {
    if (item.label_counts) {
      Object.entries(item.label_counts).forEach(([type, count]) => {
        typeCounts[type] = (typeCounts[type] || 0) + count;
      });
    }
  });

  const labels = Object.keys(typeCounts);
  const data = Object.values(typeCounts);

  const ctx = document.getElementById("typesChart");
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: labels.map(getArabicLabel),
      datasets: [
        {
          data: data,
          backgroundColor: [
            "#f44336",
            "#ff9800",
            "#9c27b0",
            "#3f51b5",
            "#009688",
          ],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: "bottom",
        },
      },
    },
  });
}

// Show recent activity
function showRecentActivity(history) {
  const activityList = document.getElementById("activityList");
  activityList.innerHTML = "";

  // Show last 10 items
  const recentItems = history.slice(0, 10);

  recentItems.forEach((item) => {
    const activityItem = document.createElement("div");
    activityItem.className = `activity-item ${item.safety_rating}`;

    const timeAgo = getTimeAgo(item.timestamp);

    activityItem.innerHTML = `
            <div class="activity-info">
                <h4>${item.title || "صفحة غير معنونة"}</h4>
                <p>${getDomain(item.url)}</p>
            </div>
            <div class="activity-meta">
                <span class="activity-badge ${
                  item.safety_rating
                }">${getSafetyText(item.safety_rating)}</span>
                <div class="activity-time">${timeAgo}</div>
            </div>
        `;

    activityList.appendChild(activityItem);
  });
}

// Show dangerous sites
function showDangerousSites(history) {
  const dangerousSitesList = document.getElementById("dangerousSitesList");
  dangerousSitesList.innerHTML = "";

  // Group by domain and calculate average bullying %
  const siteStats = {};

  history.forEach((item) => {
    const domain = getDomain(item.url);

    if (!siteStats[domain]) {
      siteStats[domain] = {
        domain: domain,
        totalVisits: 0,
        totalBullyingPercentage: 0,
      };
    }

    siteStats[domain].totalVisits++;
    siteStats[domain].totalBullyingPercentage += item.bullying_percentage;
  });

  // Calculate average and filter dangerous sites
  const dangerousSites = Object.values(siteStats)
    .map((site) => ({
      ...site,
      avgBullyingPercentage: (
        site.totalBullyingPercentage / site.totalVisits
      ).toFixed(1),
    }))
    .filter((site) => site.avgBullyingPercentage > 20)
    .sort((a, b) => b.avgBullyingPercentage - a.avgBullyingPercentage)
    .slice(0, 5);

  if (dangerousSites.length === 0) {
    dangerousSitesList.innerHTML =
      '<p style="text-align: center; color: #4caf50;">✅ لا توجد مواقع خطرة</p>';
    return;
  }

  dangerousSites.forEach((site) => {
    const siteItem = document.createElement("div");
    siteItem.className = "site-item";

    siteItem.innerHTML = `
            <div class="site-info">
                <h4>${site.domain}</h4>
                <p>${site.totalVisits} زيارة</p>
            </div>
            <div class="site-stats">
                <div class="site-percentage">${site.avgBullyingPercentage}%</div>
                <div class="site-visits">متوسط التنمر</div>
            </div>
        `;

    dangerousSitesList.appendChild(siteItem);
  });
}

// Helper functions
function getArabicLabel(label) {
  const labels = {
    Offensive: "محتوى مسيء",
    Racism: "عنصرية",
    Sexism: "تمييز جنسي",
    "Religious Discrimination": "تمييز ديني",
  };
  return labels[label] || label;
}

function getSafetyText(rating) {
  const texts = {
    safe: "آمن",
    warning: "تحذير",
    dangerous: "خطر",
  };
  return texts[rating] || rating;
}

function getDomain(url) {
  try {
    const urlObj = new URL(url);
    return urlObj.hostname;
  } catch {
    return url;
  }
}

function getTimeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;

  const minutes = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);

  if (minutes < 60) return `منذ ${minutes} دقيقة`;
  if (hours < 24) return `منذ ${hours} ساعة`;
  return `منذ ${days} يوم`;
}

function showEmptyState() {
  document.getElementById("emptyState").classList.remove("hidden");
  document.querySelector(".stats-overview").style.display = "none";
  document.querySelector(".charts-section").style.display = "none";
  document.querySelector(".recent-activity").style.display = "none";
  document.querySelector(".dangerous-sites").style.display = "none";
}

function hideEmptyState() {
  document.getElementById("emptyState").classList.add("hidden");
}

// Event listeners
function setupEventListeners() {
  document
    .getElementById("clearHistoryBtn")
    .addEventListener("click", async () => {
      if (confirm("هل أنت متأكد من مسح كل السجل؟")) {
        await chrome.storage.local.set({ history: [] });
        location.reload();
      }
    });

  document.getElementById("exportBtn").addEventListener("click", async () => {
    const result = await chrome.storage.local.get(["history"]);
    const history = result.history || [];

    const dataStr = JSON.stringify(history, null, 2);
    const dataBlob = new Blob([dataStr], { type: "application/json" });

    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `safeguard-report-${Date.now()}.json`;
    link.click();

    URL.revokeObjectURL(url);
  });
}
