const country_list = {
    "USD": "US", "PKR": "PK", "INR": "IN", "EUR": "FR", "GBP": "GB", 
    "AED": "AE", "SAR": "SA", "JPY": "JP", "CAD": "CA", "AUD": "AU", "TRY": "TR", "CNY": "CN"
};

const apiKey = "3d859ef59d51ae699ed0be4b";

function initDropdown(id) {
    const container = document.getElementById(id);
    const list = container.querySelector(".options-list");
    
    for (let code in country_list) {
        let li = `<li onclick="updateSelection('${id}', '${code}')">
                    <img src="https://flagcdn.com/w40/${country_list[code].toLowerCase()}.png">
                    <span>${code}</span>
                  </li>`;
        list.insertAdjacentHTML("beforeend", li);
    }

    container.querySelector(".selected-box").onclick = (e) => {
        e.stopPropagation();
        const isActive = container.classList.contains("active");
        document.querySelectorAll(".custom-dropdown").forEach(d => d.classList.remove("active"));
        if(!isActive) container.classList.add("active");
    };
}

function updateSelection(parentId, code) {
    const container = document.getElementById(parentId);
    container.querySelector("span").innerText = code;
    container.querySelector("img").src = `https://flagcdn.com/w40/${country_list[code].toLowerCase()}.png`;
    container.classList.remove("active");
    getExchangeRate();
}

async function getExchangeRate() {
    const from = document.getElementById("from-text").innerText;
    const to = document.getElementById("to-text").innerText;
    const amount = document.getElementById("amount-input").value || 1;
    const resultTxt = document.getElementById("result-text");

    resultTxt.innerText = "Converting...";

    try {
        const res = await fetch(`https://v6.exchangerate-api.com/v6/${apiKey}/latest/${from}`);
        const data = await res.json();
        const rate = data.conversion_rates[to];
        resultTxt.innerText = `${amount} ${from} = ${(amount * rate).toFixed(2)} ${to}`;
    } catch (err) {
        resultTxt.innerText = "Connection Error!";
    }
}

// Swap Logic
document.getElementById("swap-btn").onclick = () => {
    const fCode = document.getElementById("from-text").innerText;
    const tCode = document.getElementById("to-text").innerText;
    updateSelection("from-drop", tCode);
    updateSelection("to-drop", fCode);
};

// Outside click to close dropdowns
window.onclick = () => document.querySelectorAll(".custom-dropdown").forEach(d => d.classList.remove("active"));

document.getElementById("convert-btn").onclick = (e) => { e.preventDefault(); getExchangeRate(); };

initDropdown("from-drop");
initDropdown("to-drop");
window.onload = getExchangeRate;