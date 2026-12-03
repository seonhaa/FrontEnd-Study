// SortAlgorithm EXAM

const arr = [29, 10, 14, 37, 13];

function selectionSortAsc(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (j = i + 1; j < arr.length; j++) {
      if (arr[i] > arr[j]) {
        let temp = arr[i];
        arr[i] = arr[j];
        arr[j] = temp;
      }
    }
  }
  return arr;
}

console.log(selectionSortAsc(arr)); // [10, 13, 14, 29, 37]
