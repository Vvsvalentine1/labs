'use strict';

function removeElement(array, item) {
  const index = array.indexOf(item);

  if (index !== -1) {
    array.splice(index, 1);
  }
}

function removeElements(array, ...items) {
  for (const item of items) {
    removeElement(array, item);
  }
}

const cities = ['Kiev', 'Beijing', 'Lima', 'Saratov'];

removeElements(cities, 'Lima', 'Berlin', 'Kiev');
console.log(cities);