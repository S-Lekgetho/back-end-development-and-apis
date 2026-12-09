const assert = require("node:assert/strict");
const primeChecker = require("./index");


assert.strictEqual(
    primeChecker.isPrime(5),
    true
);

assert.strictEqual(
    primeChecker.isPrime(6),
    false
);

assert.strictEqual(
    primeChecker.isPrime(7),
    true
);

assert.strictEqual(
    primeChecker.isPrime(8),
    false
);