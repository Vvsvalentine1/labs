'use strict';

function matchesType(value, type) {
  if (type === Number) return typeof value === "number";
  if (type === String) return typeof value === "string";
  if (type === Boolean) return typeof value === "boolean";
  if (type === BigInt) return typeof value === "bigint";
  if (type === Symbol) return typeof value === "symbol";

  return value instanceof type;
}

function contract(fn, ...types) {
  const resultType = types.pop();

  return function (...args) {
    if (args.length !== types.length) {
      throw new TypeError("Wrong number of arguments");
    }

    for (let i = 0; i < args.length; i++) {
      if (!matchesType(args[i], types[i])) {
        throw new TypeError(`Argument ${i + 1} must be ${types[i].name}`);
      }
    }

    const result = fn.apply(this, args);

    if (!matchesType(result, resultType)) {
      throw new TypeError(`Result must be ${resultType.name}`);
    }

    return result;
  };
}

const add = (a, b) => a + b;
const addNumbers = contract(add, Number, Number, Number);
console.log(addNumbers(2, 3));

const concat = (s1, s2) => s1 + s2;
const concatStrings = contract(concat, String, String, String);
console.log(concatStrings("Hello ", "world!"));