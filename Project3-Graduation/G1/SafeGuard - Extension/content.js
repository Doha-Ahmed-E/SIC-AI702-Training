//to read text from the page
console.log("script loaded");
//extract all visible text from page

function extractTexts() {
  const texts = [];

  // selectors for social media and websites
  const selectors = [
    // General
    "p",
    "span",
    'div[class*="text"]',
    'div[class*="content"]',
    // Facebook
    'div[data-ad-preview="message"]',
    'div[dir="auto"]',
    // Twitter
    'div[data-testid="tweetText"]',
    'span[class*="css-"]',
    // YouTube
    "#content-text",
    "yt-formatted-string",
    // LinkedIn
    'span[dir="ltr"]',
    'div[class*="feed-shared-text"]',
    // Instagram
    'span[class*="rendered_text"]',
    "h1",
  ];

  //all text elements
  const elements = document.querySelectorAll(selectors.join(", "));

  elements.forEach((element) => {
    const text = element.innerText?.trim();

    // filter valid texts
    if (
      text &&
      text.length >= 3 &&
      text.length <= 500 &&
      !texts.includes(text) && // avoid duplicates
      texts.length < 300 &&
      !isNavigationText(text) // ignore navigation elements
    ) {
      texts.push(text);
    }
  });

  return texts;
}

function isNavigationText(text) {
  const navKeywords = [
    "home",
    "profile",
    "settings",
    "logout",
    "login",
    "menu",
    "search",
    "notifications",
    "messages",
    "like",
    "share",
    "comment",
    "follow",
    "subscribe",
  ];

  const lowerText = text.toLowerCase();
  return navKeywords.some((keyword) => lowerText === keyword);
}

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "extractTexts") {
    console.log("Extracting texts from page...");

    try {
      const texts = extractTexts();
      console.log(`Extracted ${texts.length} texts`);

      sendResponse({
        success: true,
        texts: texts,
        url: window.location.href,
        title: document.title,
      });
    } catch (error) {
      console.error("Error extracting texts:", error);
      sendResponse({
        success: false,
        error: error.message,
      });
    }
  }

  return true;
});

// initial check when page loads
window.addEventListener("load", () => {
  console.log("Page is ready to analyze");
});
