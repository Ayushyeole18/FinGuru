// 1. The Selector Registry: Updated with 2026 E-commerce Selectors!
const SITE_MAP = {
    "amazon": [".a-price-whole", "#corePriceDisplay_desktop_feature_div .a-price-whole", "#priceblock_ourprice", ".a-offscreen"],
    "flipkart": [".hl05eU", ".Nx9bqj", "._30jeq3", "._16Jk6d", "div[class*='price']"],
    "myntra": [".pdp-price", "strong.pdp-price", ".pdp-discounted-price"],
    "ajio": [".prod-sp", ".pdp-price", ".preview-pdp-img"],
    "nykaa": [".css-1jczs19", ".css-11z7ruw", ".price-info .active"],
    "tatacliq": [".pdp-price", ".ProductDescriptionPage__price"],
    "meesho": [".sc-dkzDqf", "h4"],
    "croma": [".amount", ".pdp-cp-price", ".cp-price"],
    "reliancedigital": [".pdp__priceAmount"],
    "apple": [".rc-prices-fullprice", ".typography-body-reduce"],
    "samsung": [".pd-price-display__main-price"],
    "ebay": [".x-price-primary", ".display-price"]
};

chrome.storage.local.get(['fintwin_user_id'], function(result) {
    if (result.fintwin_user_id) {
        document.getElementById("userIdInput").value = result.fintwin_user_id;
    }
});

document.getElementById("saveIdBtn").addEventListener("click", () => {
    let newId = document.getElementById("userIdInput").value.trim();
    if (newId) {
        chrome.storage.local.set({ 'fintwin_user_id': newId }, () => {
            document.getElementById("status").innerText = "✅ App Paired!";
            document.getElementById("status").style.color = "green";
        });
    }
});

document.getElementById("interceptBtn").addEventListener("click", async () => {
    let statusText = document.getElementById("status");
    
    chrome.storage.local.get(['fintwin_user_id'], async function(result) {
        if (!result.fintwin_user_id) {
            statusText.innerText = "❌ Pairing Code Required!";
            return;
        }

        statusText.innerText = "Analyzing page structure...";
        
        try {
            let [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

            // Identify which selectors to use based on the URL
            let activeSelectors = [];
            for (let key in SITE_MAP) {
                if (tab.url.includes(key)) {
                    activeSelectors = SITE_MAP[key];
                    break;
                }
            }

            chrome.scripting.executeScript({
                target: { tabId: tab.id },
                func: (selectors) => {
                    // ✨ THE FIX: Removed the invalid jQuery :contains selector
                    const finalSelectors = selectors.length > 0 ? selectors : ['.price', '[class*="price"]', '[class*="Price"]'];
                    
                    for (let s of finalSelectors) {
                        try {
                            const el = document.querySelector(s);
                            if (el && el.innerText) {
                                let val = el.innerText.replace(/[^0-9.]/g, '');
                                if (val.endsWith('.')) val = val.slice(0, -1);
                                if (parseFloat(val) > 0) return val;
                            }
                        } catch(e) { continue; } // Ignore invalid selectors
                    }
                    return "0";
                },
                args: [activeSelectors] 
            }, async (results) => {
                // Check if the script failed to run entirely (e.g. on a restricted chrome:// page)
                if (chrome.runtime.lastError || !results || !results[0]) {
                    statusText.innerText = "❌ Cannot analyze this specific page.";
                    statusText.style.color = "red";
                    return;
                }

                let price = results[0].result || "0";
                
                try {
                    let response = await fetch("https://finguru-webhook.onrender.com/intercept", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ 
                            user_id: result.fintwin_user_id,
                            product_url: tab.url,
                            product_price: parseFloat(price)
                        })
                    });

                    if (response.ok) {
                        statusText.innerText = `🚨 Sent! Detected: ₹${parseFloat(price).toLocaleString('en-IN')}`;
                        statusText.style.color = "green";
                    } else {
                        statusText.innerText = "Server rejected request.";
                        statusText.style.color = "red";
                    }
                } catch (error) {
                    statusText.innerText = "Webhook offline!";
                    statusText.style.color = "red";
                }
            });
        } catch (err) {
            statusText.innerText = "❌ Please test on a real product page!";
            statusText.style.color = "red";
        }
    });
});