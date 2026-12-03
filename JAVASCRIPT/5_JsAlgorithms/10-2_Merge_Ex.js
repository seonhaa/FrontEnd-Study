/**
 * 두 배열을 **정렬된 하나의 배열로 병합하는 merge 함수를 직접 구현하라.
 *
 * 출력 예시: [1, 2, 3, 4, 6, 7, 8]
 */

function newFunction() {
  var first = [1, 4, 7];
  var second = [2, 3, 6, 8];
  var N = first.length;
  var M = second.length;

  var i = 0;
  var j = 0;
  var k = 0;
  var merge = [];

  while (i < N && j < M) {
    if (first[i] < second[j]) {
      merge[k] = first[i];
      k++;
      i++;
    } else {
      merge[k] = second[j];
      k++;
      j++;
    }
  }
  while (i < N) {
    merge[k] = first[i];
    k++;
    i++;
  }
  while (j < M) {
    merge[k] = second[j];
    k++;
    j++;
  }

  for (let i = 0; i < N + M; i++) {
    console.log(merge[i]);
  }
}

newFunction();
