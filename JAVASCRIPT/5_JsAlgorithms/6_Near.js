// NearAlgorithm(근사값 알고리즘): 가까운 값 -> 차잇값의 절댓값의 최솟값

// 원본 데이터 중에서 대상 데이터와 가장 가까운 값
(function () {
  // Init
  let min = Number.MAX_SAFE_INTEGER;

  // Input
  let num = [10, 19, 30, 27, 47];
  let target = 25; // target과 가까운 값
  let near = 0; // 가까운 값: 27
  let N = num.length;
  // Process
  for (let i = 0; i < N; i++) {
    let abs = Math.abs(num[i] - target);    //차잇값의 절대값
    if (num[i] - target < min) {
      near = num[i];
      min = abs;
    }
  }

  // Output
  console.log(target, "과 가까운 값", near, "차이: ", min);
})();
