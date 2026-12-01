'use strict';

function pipe(...fns) {
    for (let i = 0; i < fns.length; i++) {
        if (typeof fns[i] !== 'function') {
            throw new TypeError('Argument ' + (i + 1) + ' must be a function');
        }
    }

    return function (x) {
        for (let i = 0; i < fns.length; i++) {
            x = fns[i](x);
        }

        return x;
    };
}

const inc = x => x + 1;
const twice = x => x * 2;
const cube = x => x ** 3;

const f = pipe(inc, twice, cube);
console.log(f(5));

const addTwo = pipe(inc, inc);
console.log(addTwo(7));

try {
    pipe(inc, 7, cube);
} catch (error) {
    console.log(error.message);
}