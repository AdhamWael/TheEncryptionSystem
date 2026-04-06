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
    `;
        roadmapEl.appendChild(finalSection);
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
