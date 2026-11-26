'use strict';

function seq(...args) {
    const numberindex   = args.findIndex(value => typeof value === 'number');

    if (numberindex === -1) {
        return (...nextargs ) => seq(...args, ...nextargs); 
}

const functions =args.slice(0, numberindex);
const number = args[numberindex];

return functions.reduceRight((result, fn) => fn(result), number);
}
 
console.log(seq(x => x + 7) (x => x * 2) (5)); // 17
console.log(seq(x => x * 2)(x => x + 7)(5)); // 24
console.log(seq(x => x + 1)(x => x * 2)(x => x / 3)(x => x - 4)(7)); // 3