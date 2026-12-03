// 개수 알고리즘(Count Algorithm): 주어진 범위에 주어진 조건에 해당하는 자료의 개수
// 1부터 1,000까지의 정수 중 13의 배수의 개수(건수, 횟수)

// [1] Input: 1 ~ 1,000까지의 데이터
let count = 0;

// [2] Process: 갯수 알고리즘
for (let i = 1; i <= 1000; i++) {
  if (i % 13 == 0) {
    count++;
    // count += 1;
  }
}
// [3] Output
console.log("1부터 1,000까지의 정수 중 13의 배수의 갯수: ", count);
