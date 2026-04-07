// HIEROGLYPHIC ENCRYPTION ENGINE
const letterToNumber = Object.fromEntries(
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l, i) => [l, i + 1])
);

const numberToLetter = Object.fromEntries(
    "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map((l, i) => [i + 1, l])
);

const hieroglyphs = {
    "A": "𓄿", "B": "𓃀", "C": "𓍿", "D": "𓂧", "E": "𓇋",
    "F": "𓆑", "G": "𓎼", "H": "𓉔", "I": "𓇋", "J": "𓆓",
    "K": "𓎡", "L": "𓃭", "M": "𓅓", "N": "𓈖", "O": "𓂝",
    "P": "𓊪", "Q": "𓈎", "R": "𓂋", "S": "𓋴", "T": "𓏏",
    "U": "𓅱", "V": "𓆑", "W": "𓅱", "X": "𓐍", "Y": "𓇋",
    "Z": "𓊃"
};

function encrypt(x) {
    let result = (3 * x + 2) % 26;
    return result === 0 ? 26 : result;
}

function processName() {
    const inputEl = document.getElementById('nameInput');
    const roadmapEl = document.getElementById('roadmap');
    const name = inputEl.value.trim().toUpperCase();

    if (!name) return;

    // Clear previous results
    roadmapEl.innerHTML = '<div class="roadmap-line"></div>';

    const letters = name.split('').filter(c => /[A-Z]/.test(c));
    if (letters.length === 0) return;

    // Step 1: Original Letters
    addStep(1, "Original Letters", letters);

    // Step 2: Mapping to Numbers
    const numbers = letters.map(l => letterToNumber[l]);
    addStep(2, "Convert Letters to Numbers (A=1...Z=26)", numbers, true);

    // Step 3: Encryption Rule Applied
    const encryptionLogic = numbers.map(val => `(3×${val})+2`);
    addStep(3, "Apply Transformation: 3x + 2", encryptionLogic, true);

    // Step 4: Modulo Breakdown
    const resultsBeforeMod = numbers.map(val => (3 * val + 2));
    const modBreakdown = resultsBeforeMod.map(res => `${res} mod 26`);
    addStep(4, "Apply Modulo 26 Constraint", modBreakdown, true);

    // Step 5: Encrypted Numbers
    const encryptedNumbers = numbers.map(encrypt);
    addStep(5, "Final Calculated Values (1 → 26)", encryptedNumbers, true);

    // Step 6: Convert back to letters
    const encryptedLetters = encryptedNumbers.map(n => numberToLetter[n]);
    addStep(6, "Map Numbers Back to Letters", encryptedLetters);

    // Step 7: Map to Hieroglyphs
    const symbols = encryptedLetters.map(l => hieroglyphs[l]);
    addStep(7, "Translate to Ancient Script", symbols, false, true);

    // Final Reveal
    setTimeout(() => {
        const finalSection = document.createElement('div');
        finalSection.className = 'final-result visible';
        finalSection.innerHTML = `
      <h2 class="step-title" style="font-size: 2rem;">Final Sarcophagus Inscription</h2>
      <div class="final-symbols">${symbols.join(' ')}</div>
      <button id="printBtn" style="margin-top: 20px; font-family: var(--font-display);">Print Analysis</button>
    `;
        roadmapEl.appendChild(finalSection);

        const currentAnalysis = {
            name: name,
            letters: letters.join(", "),
            weights: numbers.join(", "),
            shifted: encryptedNumbers.join(", "),
            vibration: encryptedLetters.join(", "),
            seal: symbols.join("")
        };
        const printBtn = document.getElementById('printBtn');
        const printReport = document.getElementById('print-report');

        // Hook up print button
        printBtn.onclick = (e) => {
            e.stopPropagation(); // Don't close overlay

            const lArr = currentAnalysis.letters.split(", ");
            const wArr = currentAnalysis.weights.split(", ");
            const sArr = currentAnalysis.shifted.split(", ");
            const vArr = currentAnalysis.vibration.split(", ");
            const gArr = Array.from(currentAnalysis.seal);

            let rowsHtml = "";
            for (let i = 0; i < lArr.length; i++) {
                rowsHtml += `
                    <tr>
                        <td>${lArr[i]}</td>
                        <td>${wArr[i]}</td>
                        <td>${sArr[i]}</td>
                        <td style="font-size: 24px;">${gArr[i] || ""}</td>
                    </tr>
                `;
            }

            const dateStr = new Date().toLocaleDateString();
            const timeStr = new Date().toLocaleTimeString();

            // Determine if we need dense mode based on result length (>7 characters)
            const isDense = lArr.length > 7;

            // Construct and trigger report with a single defined page
            printReport.innerHTML = `
                <!-- SINGLE PAGE ARCHIVE -->
                <div class="report-page ${isDense ? 'dense-data' : ''}">
                    <div class="watermark"></div>
                    <div class="report-header">
                        <h1>The Pharaonic Archive</h1>
                        <p>Sacred Transmutation Record</p>
                        <p>${dateStr} | ${timeStr}</p>
                    </div>

                    <div class="summary-section">
                        <p>By the law of <strong>f(x) = 3x + 2 (mod 26)</strong>, the spirit of <strong>${currentAnalysis.name}</strong> has passed the halls of justice and the spirit has been aligned with the eternal stones.</p>
                    </div>

                    <table class="report-table">
                        <thead>
                            <tr>
                                <th>Glyph</th>
                                <th>Weight</th>
                                <th>f(x)</th>
                                <th>Symbol</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${rowsHtml}
                        </tbody>
                    </table>
                    
                    <div class="cartouche-container">
                        <div class="cartouche">
                            <div class="cartouche-name" style="font-size: 40px; letter-spacing: 2px;">${currentAnalysis.seal}</div>
                        </div>
                        <p style="font-size: 10px; margin-top: 10px; opacity: 0.6; letter-spacing: 2px;">Your Secret Pharaoh Identity</p>
                    </div>

                    <div class="archivist-note">
                        <p>The subject's lineage is now decoupled from the shadow currency and aligned with the eternal stones. No further sacrifices are required.</p>
                    </div>

                    <div class="report-footer">Designed By Adham Eldeeb</div>
                </div>
            `;
            window.print();
        };

    }, 1000 + (7 * 200));
}

function addStep(index, title, data, asBox = true, isSymbol = false) {
    const step = document.createElement('div');
    step.className = 'step-card';

    let contentHtml = '';
    if (isSymbol) {
        contentHtml = data.map(val => `<div class="data-box hieroglyph">${val}</div>`).join('');
    } else if (asBox) {
        contentHtml = data.map(val => `<div class="data-box">${val}</div>`).join('');
    } else {
        contentHtml = `<div>${data.join(' ')}</div>`;
    }

    step.innerHTML = `
        <div class="step-number">${index}</div>
        <div class="step-title">${title}</div>
        <div class="step-content">
          ${contentHtml}
        </div>
    `;

    document.getElementById('roadmap').appendChild(step);

    // Show with delay for animation
    setTimeout(() => {
        step.classList.add('visible');
    }, 200 * index);
}

// Ensure button works
document.getElementById('encryptBtn').addEventListener('click', processName);

document.getElementById('clearBtn').addEventListener('click', () => {
    document.getElementById('nameInput').value = '';
    document.getElementById('roadmap').innerHTML = '<div class="roadmap-line"></div>';
});

// Enter key support
document.getElementById('nameInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') processName();
});
