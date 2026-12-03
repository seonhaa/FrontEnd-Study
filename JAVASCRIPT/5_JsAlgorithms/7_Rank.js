// RankAlgorithm(순위 알고리즘): 점수 데이터에 대한 순위 구하기

// 주어진 데이터의 순위 구하기
(function () {
  // Input
  let scores = [90, 87, 100, 95, 80];
  let N = scores.length;
  let rankings = Array(5).fill(1); // 모두 1로 초기화

  // Process
  for (let i = 0; i < N; i++) {
    rankings[i] = 1; // 1등으로 초기화, (매회마다)
    for (j = 0; j < N; j++) {
      if (scores[i] < scores[j]) {
        rankings[i]++;  // Rank: 나보다 큰 점수가 나오면 순위 1 증가
      }
    }
  }

  // Output
  for (let i = 0; i < N; i++) {
    console.log(scores[i], "점: ", rankings[i], "등");
  }
})();
