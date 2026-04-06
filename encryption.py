# HIEROGLYPHIC NAME ENCRYPTION SYSTEM

import string

# =========================
# DATA
# =========================
letter_to_number = {letter: i+1 for i, letter in enumerate(string.ascii_uppercase)}
number_to_letter = {i+1: letter for i, letter in enumerate(string.ascii_uppercase)}

hieroglyphs = {
    "A": "𓄿", "B": "𓃀", "C": "𓍿", "D": "𓂧", "E": "𓇋",
    "F": "𓆑", "G": "𓎼", "H": "𓉔", "I": "𓇋", "J": "𓆓",
    "K": "𓎡", "L": "𓃭", "M": "𓅓", "N": "𓈖", "O": "𓂝",
    "P": "𓊪", "Q": "𓈎", "R": "𓂋", "S": "𓋴", "T": "𓏏",
    "U": "𓅱", "V": "𓆑", "W": "𓅱", "X": "𓐍", "Y": "𓇋",
    "Z": "𓊃"
}

def encrypt(x):
    result = (3 * x + 2) % 26
    return 26 if result == 0 else result


# =========================
# HEADER
# =========================
print("\n" + "="*55)
print(" HIEROGLYPHIC NAME ENCRYPTION SYSTEM ")
print("="*55)

input("\nPress Enter to begin...")

# =========================
# INPUT
# =========================
name = input("\nEnter parent name: ")

# Clean input
letters = [c.upper() for c in name if c.isalpha()]

# =========================
# STEP 1 - LETTERS
# =========================
print("\n--- ORIGINAL LETTERS ---")
print("Letters:", ' '.join(letters))

# =========================
# STEP 2 - NUMBERS
# =========================
numbers = [letter_to_number[l] for l in letters]

print("\n--- ORIGINAL NUMBERS ---")
print("A=1 ... Z=26")
print("Numbers:", numbers)

# =========================
# STEP 3 - RULE
# =========================
print("\n--- ENCRYPTION RULE ---")
print("f(x) = 3x + 2 mod 26  (0 → 26)")

# =========================
# STEP 4 - ENCRYPT NUMBERS
# =========================
enc_numbers = [encrypt(x) for x in numbers]

print("\n--- ENCRYPTED NUMBERS ---")
print("Encrypted:", enc_numbers)

# =========================
# STEP 5 - ENCRYPTED LETTERS
# =========================
enc_letters = [number_to_letter[n] for n in enc_numbers]

print("\n--- ENCRYPTED LETTERS ---")
print("Letters:", ' '.join(enc_letters))

# =========================
# STEP 6 - HIEROGLYPHS
# =========================
symbols = [hieroglyphs[l] for l in enc_letters]

print("\n--- HIEROGLYPHIC OUTPUT ---")
print(" ".join(symbols))

# =========================
# FINAL SUMMARY
# =========================
print("\n" + "="*55)
print(" FINAL RESULT ")
print("="*55)

print("Name:               ", name)
print("Original Letters:   ", ' '.join(letters))
print("Original Numbers:   ", numbers)
print("Encrypted Numbers:  ", enc_numbers)
print("Encrypted Letters:  ", ' '.join(enc_letters))
print("Hieroglyphs:        ", ' '.join(symbols))

print("\nEncryption complete.")
print("="*55)