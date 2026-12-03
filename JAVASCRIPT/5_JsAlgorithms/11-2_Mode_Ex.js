// 다음 배열에서 최빈값을 구하시오.
(function () {
  var scores = [2, 5, 3, 5, 1, 2, 5, 3, 2, 2];
  var mode = 0;
  var indexes = Array(6).fill(0);
  var max = Number.MIN_SAFE_INTEGER;

  for (let i = 0; i < scores.length; i++) {
    indexes[scores[i]]++;
  }
  for (let i = 0; i < indexes.length; i++) {
    if (indexes[i] > max) {
      max = indexes[i];
      mode = i;
    }
  }

  console.log(mode, max, "번");
})();
