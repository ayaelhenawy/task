export function hasAdjacentSum(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        let currentSum = 0;
        for (let j = i; j < arr.length; j++) {
            currentSum += arr[j];
            if (currentSum === target) return true;
            if (currentSum > target)  break;
        }
    }
    return false;
}

export function runTest(arr, target, expected) {
    const result = hasAdjacentSum(arr, target);
    const status = result === expected ? "PASS" : "FAIL";
    console.log(`target=${target} -> ${result} [${status}]`);
}
