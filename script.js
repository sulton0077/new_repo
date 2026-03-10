// form handling
const loginBtn = document.getElementById('loginBtn');
if (loginBtn) {
    loginBtn.addEventListener('click', login);
}

function login(){
    const user = document.getElementById("username").value.trim();
    if (!user) {
        alert("Пожалуйста, введите имя пользователя");
        return;
    }
    localStorage.setItem("user", user);
    window.location = "dashboard.html";
}

function logout() {
    localStorage.removeItem("user");
    window.location = "index.html";
}

function initDashboard() {
    const stored = localStorage.getItem("user") || 'Han Ji Pyeong';
    const userEl = document.getElementById("user");
    if (userEl) {
        userEl.innerText = stored;
    }
    // load avatar from storage
    const avatarData = localStorage.getItem('avatar');
    if (avatarData) {
        const img = document.getElementById('avatar-img');
        if (img) img.src = avatarData;
    }

    // handle upload input
    const avatarInput = document.getElementById('avatarInput');
    if (avatarInput) {
        avatarInput.addEventListener('change', e => {
            const file = e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = function(evt) {
                const data = evt.target.result;
                localStorage.setItem('avatar', data);
                const img = document.getElementById('avatar-img');
                if (img) img.src = data;
            };
            reader.readAsDataURL(file);
        });
    }

    // update static asset stats based on fetched prices
    fetch("https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum&vs_currencies=usd")
        .then(res => res.json())
        .then(data => {
            const btcEl = document.getElementById("btc");
            const ethEl = document.getElementById("eth");
            if (btcEl && data.bitcoin) btcEl.innerText = "$ " + data.bitcoin.usd;
            if (ethEl && data.ethereum) ethEl.innerText = "$ " + data.ethereum.usd;

            // simulate profit/loss percentages based on random variances
            const setPercent = (sel, base) => {
                const pct = (Math.random()*4 - 2).toFixed(2); // -2..+2
                const el = document.querySelector(sel + ' span');
                if (el) el.innerText = (pct > 0 ? '+' : '') + pct + '%';
            };
            setPercent('.asset.gradient .profit');
            setPercent('.asset.gradient .loss');
            setPercent('.asset.gradient .neutral');
            setPercent('.asset:not(.gradient) .profit');
            setPercent('.asset:not(.gradient) .loss');
            setPercent('.asset:not(.gradient) .neutral');
        })
        .catch(err => console.error('Ошибка загрузки курсов:', err));

    // initialize chart (static data)
    if (document.getElementById("chart")) {
        const ctx = document.getElementById("chart");
        new Chart(ctx, {
            type: "line",
            data: {
                labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
                datasets: [{
                    data: [20000, 22000, 21000, 24000, 23000, 26000, 25000],
                    borderColor: "#6c63ff",
                    backgroundColor: "rgba(108,99,255,0.2)",
                    fill: true
                }]
            }
        });
    }
}

// run initialization if on dashboard
if (document.querySelector('.asset-cards')) {
    initDashboard();
}