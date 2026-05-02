// Problem 2: Dot Product & Orthogonality

// Procedure-style (using object reference)
function dot_product(v1, v2, psObj) {
    psObj.value = 0;

    for (let i = 0; i < v1.length; i++) {
        psObj.value += v1[i] * v2[i];
    }
}

function checkOrthogonalPairs(pairs) {
    for (let k = 0; k < pairs.length; k++) {
        let v1 = pairs[k][0];
        let v2 = pairs[k][1];

        let psObj = { value: 0 };

        dot_product(v1, v2, psObj);

        if (psObj.value === 0) {
            console.log(`Pair ${k + 1}: Orthogonal`);
        } else {
            console.log(`Pair ${k + 1}: Not Orthogonal`);
        }
    }
}

// Function-style
function dotProduct(v1, v2) {
    let ps = 0;

    for (let i = 0; i < v1.length; i++) {
        ps += v1[i] * v2[i];
    }

    return ps;
}

function checkOrthogonalPairsFunction(pairs) {
    for (let k = 0; k < pairs.length; k++) {
        let v1 = pairs[k][0];
        let v2 = pairs[k][1];

        let result = dotProduct(v1, v2);

        if (result === 0) {
            console.log(`Pair ${k + 1}: Orthogonal`);
        } else {
            console.log(`Pair ${k + 1}: Not Orthogonal`);
        }
    }
}

// Example
let pairs = [
    [[1, 2], [-2, 1]],
    [[1, 2], [3, 4]]
];

console.log("Procedure-based check:");
checkOrthogonalPairs(pairs);

console.log("Function-based check:");
checkOrthogonalPairsFunction(pairs);
