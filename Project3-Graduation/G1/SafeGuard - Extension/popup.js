const API_URL = "http://127.0.0.1:5000";

document.addEventListener("DOMContentLoaded", () => {
  // DOM Elements
  const loadingDiv = document.getElementById("loading");
  const resultsDiv = document.getElementById("results");
  const errorDiv = document.getElementById("error");
  const errorMessage = document.getElementById("errorMessage");

  const safetyStatus = document.getElementById("safetyStatus");
  const statusText = document.getElementById("statusText");

  const totalTextsEl = document.getElementById("totalTexts");
  const safeTextsEl = document.getElementById("safeTexts");
  const bullyingTextsEl = document.getElementById("bullyingTexts");
  const percentageValueEl = document.getElementById("percentageValue");
  const percentageFillEl = document.getElementById("percentageFill");

  const bullyingTypesDiv = document.getElementById("bullyingTypes");
  const typesListEl = document.getElementById("typesList");
  const examplesSectionDiv = document.getElementById("examplesSection");
  const examplesListEl = document.getElementById("examplesList");

  const analyzeBtn = document.getElementById("analyzeBtn");
  const dashboardBtn = document.getElementById("dashboardBtn");
  const retryBtn = document.getElementById("retryBtn");

  async function analyzePage() {
    showLoading();

    try {
      //get current tab
      const [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      if (!tab) {
        throw new Error("Cannot reach to the content");
      }

      //extract texts from content js
      
      const response = await chrome.tabs.sendMessage(tab.id, {
        action: "extractTexts",
      });

      if (!response.success) {
        throw new Error(response.error || "fail to get text");
      }

      const texts = response.texts;
      console.log(`Received ${texts.length} texts`);

      if (texts.length === 0) {
        throw new Error("No valid texts found on this page");
      }

      //send to API for analysis
      console.log("sending to API for analysis...");
      const apiResponse = await fetch(`${API_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ texts: texts }),
      });

      if (!apiResponse.ok) {
        throw new Error(`Error in API${apiResponse.status}`);
      }

      const result = await apiResponse.json();
      console.log("Analysis complete:", result);

      //display results
      displayResults(result, response.url, response.title);

      //save to history
      await saveToHistory(result, response.url, response.title);

      //if real-time alert needed
      checkRealTimeAlert(result);
    } catch (error) {
      console.error("Error:", error);
      showError(error.message);
    }
  }
  //////////////////////////////////////////////////////////////////////////////////////////////////
  //display results
  function displayResults(data, url, title) {
    // Update stats
    totalTextsEl.textContent = data.total_texts;
    safeTextsEl.textContent = data.neutral_count;
    bullyingTextsEl.textContent = data.bullying_count;
    percentageValueEl.textContent = `${data.bullying_percentage}%`;

    // Update percentage bar
    percentageFillEl.style.width = `${data.bullying_percentage}%`;

    statusText.textContent = data.safety_text;

    safetyStatus.classList.remove("safe", "warning", "dangerous");
    safetyStatus.classList.add(data.safety_rating);

    // Display bullying types
    if (Object.keys(data.label_counts).length > 0) {
      typesListEl.innerHTML = "";

      for (const [type, count] of Object.entries(data.label_counts)) {
        const typeItem = document.createElement("div");
        typeItem.className = "type-item";
        typeItem.innerHTML = `
                <span class="type-name">${getArabicLabel(type)}</span>
                <span class="type-count">${count}</span>
            `;
        typesListEl.appendChild(typeItem);
      }

      bullyingTypesDiv.classList.remove("hidden");
    } else {
      bullyingTypesDiv.classList.add("hidden");
    }

    // Display examples
    if (data.bullying_examples && data.bullying_examples.length > 0) {
      examplesListEl.innerHTML = "";

      data.bullying_examples.forEach((example) => {
        const exampleItem = document.createElement("div");
        exampleItem.className = "example-item";
        exampleItem.innerHTML = `
                <div class="example-type">${getArabicLabel(example.type)}</div>
                <div class="example-text">${example.text}</div>
            `;
        examplesListEl.appendChild(exampleItem);
      });

      examplesSectionDiv.classList.remove("hidden");
    } else {
      examplesSectionDiv.classList.add("hidden");
    }

    showResults();
  }

  //convert English labels to Arabic
  function getArabicLabel(label) {
    const labels = {
      Offensive: "محتوى مسيء",
      Racism: "عنصرية",
      Sexism: "تمييز جنسي",
      "Religious Discrimination": "تمييز ديني",
    };
    return labels[label] || label;
  }

  // Local storage
  async function saveToHistory(data, url, title) {
    try {
      const historyItem = {
        timestamp: Date.now(),
        url: url,
        title: title,
        total_texts: data.total_texts,
        bullying_count: data.bullying_count,
        bullying_percentage: data.bullying_percentage,
        safety_rating: data.safety_rating,
        label_counts: data.label_counts,
      };

      // Get existing history
      const result = await chrome.storage.local.get(["history"]);
      const history = result.history || [];

      // Add new item
      history.unshift(historyItem);
      if (history.length > 50) {
        history.pop();
      }

      // Save back
      await chrome.storage.local.set({ history: history });
      console.log("Saved to history");
    } catch (error) {
      console.error("Error saving history:", error);
    }
  }

  // Check if real time alert needed
  function checkRealTimeAlert(data) {
    if (data.safety_rating === "dangerous") {
      chrome.notifications.create({
        type: "basic",
        iconUrl: "icons/icon48.png",
        title: "SafeGuard Alert",
        message: `Their is bullying text with percentage ${data.bullying_percentage}%`,
        priority: 2,
      });
    }
  }

  //ui state tate functions
  function showLoading() {
    loadingDiv.classList.remove("hidden");
    resultsDiv.classList.add("hidden");
    errorDiv.classList.add("hidden");
  }

  function showResults() {
    loadingDiv.classList.add("hidden");
    resultsDiv.classList.remove("hidden");
    errorDiv.classList.add("hidden");
  }

  function showError(message) {
    errorMessage.textContent = message;
    loadingDiv.classList.add("hidden");
    resultsDiv.classList.add("hidden");
    errorDiv.classList.remove("hidden");
  }

  analyzeBtn.addEventListener("click", analyzePage);
  retryBtn.addEventListener("click", analyzePage);

  dashboardBtn.addEventListener("click", () => {
    chrome.tabs.create({ url: "dashboard.html" });
  });

  analyzePage();
});
