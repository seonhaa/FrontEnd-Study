// 정렬 알고리즘(Sort Algorithm): 가장 [작은, 큰] 데이터를 왼쪽으로 순서대로 이동

// 무작위 데이터를 순서대로 [오름차순(ASC), 내림차순(DESC)] 정렬
(function () {
  // Input
  let data = [3, 2, 1, 5, 4]; //정렬되지 않은 데이터
  let N = data.length;

  // Process: Selection Sort(선택 정렬) Algorithm
  for (let i = 0; i < N - 1; i++) {
    for (j = i + 1; j < N; j++) {
      if (data[i] > data[j]) {
        // 부등호 방향: 오름차순(>), 내림차순(<)
        let temp = data[i];
        data[i] = data[j];
        data[j] = temp; //swap
      }
    }
  }

  // Output: UI
  for (let i = 0; i < N; i++) {
    console.log(data[i]);
  }
})();
