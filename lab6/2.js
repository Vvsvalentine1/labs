'use strict';

function compose(...fns) {
    return function (x) {
        try {
            for (let i = fns.length - 1; i >= 0; i--) {
                x = fns[i](x);
            }

            return x;
        } catch {
            return undefined;
        }
    };
}

const inc = x => x + 1;
const twice = x => x * 2;

const fail = () => {
    throw new Error('Something went wrong');
};

console.log(compose(inc, twice)(5));
console.log(compose(inc, fail, twice)(5));