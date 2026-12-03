// 최소값 알고리즘: (주어진 범위 + 주어진 조건) 자료 중 가장 작은 값

// 주어진 데이터 중 가장 가장 값
(function () {
  // [0] Init
  let min = Number.MAX_SAFE_INTEGER; // 숫자 형식의 데이터 중 가장 큰 값 초기화 (JS 내장)

  // [1] Input
  let num = [-2, -3, -11, -7, -1];
  let N = num.length;

  // [2] Process: Max

  for (let i = 0; i < N; i++) {
    if (num[i] < min) {
      min = num[i];
    }
  }
  // [3] Output
  console.log("최소값: ", min);
})();
