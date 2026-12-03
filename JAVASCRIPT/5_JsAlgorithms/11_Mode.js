// 최빈값 알고리즘(Mode Algorithm): 점수 인덱스(0 ~ n)의 개수(Count)의 최댓값(Max)
// Data -> Index -> Count -> Max -> Mode

// 주어진 데이터에서 중복된 값
(function () {
  // Input: 0부터 n점까지의 점수만 들어온다 가정
  var scores = [1, 3, 4, 3, 5]; // 0 ~ 5 들어온다 가정
  var indexes = Array(6).fill(0); // 개수 저장
  var max = Number.MIN_SAFE_INTEGER; // MaxAlgorithm
  var mode = 0; // 최빈값이 담길 그릇

  // Process
  for (let i = 0; i < scores.length; i++) {
    indexes[scores[i]]++; // Count
  }
  for (let i = 0; i < indexes.length; i++) {
    if (indexes[i] > max) {
      max = indexes[i]; //  Max -> 2
      mode = i;
    }
  }
  // Output
  console.log("최빈값은 ", mode, "->", max, "번");
})();

/**
 * 	1.	점수 목록(scores)을 준비한다.
	2.	점수별로 몇 번 나왔는지 세는 배열(indexes)을 만든다.
	3.	scores를 돌면서 해당 점수 칸에 1씩 더한다.
	4.	indexes를 돌면서 가장 큰 값을 찾는다.
	5.	그때의 인덱스(index)가 최빈값이다.

 */
