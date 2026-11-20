'use strict';

function max(arr) {
    let result = -Infinity;

    for (const row of arr) {
        for (const num of row) {
            if (num > result) {
                result = num;
            }
        }
    }

    return result;
}

const m = max([[1, 2, 3], [4, 5, 6], [7, 8, 9]]);

console.log(m);