# Algorithm Checkpoint Solutions

## Overview

This project contains solutions to two algorithm problems implemented in JavaScript.

---

## Problem 1: Sum of Distinct Elements

- Two arrays are given.
- The goal is to compute the sum of elements that are NOT common to both arrays.
- **Note**: "Distinct elements" refers to the **symmetric difference** — elements unique to one set, excluding elements that appear in both arrays.
- Approach:
  - Use nested loops to compare elements.
  - Add only elements that are not found in the other array.

---

## Problem 2: Dot Product & Orthogonality

### Dot Product

The dot product of two vectors is calculated as:
Sum of (v1[i] \* v2[i])

### Orthogonality

- Two vectors are orthogonal if their dot product is 0.

### Implementations:

1. Procedure-style:
   - Uses an object to simulate pass-by-reference.
2. Function-style:
   - Returns the computed dot product directly.

---

## How to Run

1. Install Node.js
2. Run each file:
   node problem1.js
   node problem2.js

---

## Concepts Used

- Arrays
- Nested loops
- Parameter passing (reference vs return)
- Basic linear algebra (dot product)
