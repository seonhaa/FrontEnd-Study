// 병합 알고리즘(Merge Algorithm): 오름차순으로 정렬되어 있는 정수 배열을 하나로 병합

// 2개의 정수 배열 합치기 (두 배열은 오름차순으로 정렬 되어 있다 가정)
(function () {
  // input
  var first = [1, 3, 5];
  var second = [2, 4];
  var M = first.length;
  var N = second.length;
  var merge = []; // 병합된 배열을 담을 그릇
  var i = 0;
  var j = 0;
  var k = 0;

  // process: Merge Algorithm

  // 둘 중 하나라도 배열의 끝에 도달할 때까지
  while (i < M && j < N) {
    // 더 작은 값을 merge 배열에 저장
    if (first[i] < second[j]) {
      merge[k++] = first[i++]; // 작은 값 대입 후 인덱스 증가
    } else {
      merge[k++] = second[j++];
    }
  }
  //   첫번째 배열이 끝에 도달할 때까지
  while (i < M) {
    merge[k++] = first[i++];
  }
  //   두번째 배열이 끝에 도달할 때까지
  while (j < N) {
    merge[k++] = second[j++];
  }
  // output
  for (let i = 0; i < M + N; i++) {
    console.log(merge[i]);
  }
})();
