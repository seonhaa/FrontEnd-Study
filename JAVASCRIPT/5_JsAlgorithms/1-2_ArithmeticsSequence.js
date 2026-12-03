// 1 ~ 20까지 정수 중 홀수 의 합

// [1] Input

let sum = 0;

// [2] Process

for (let i = 1; i <= 20; i++) {
  if (i % 2 == 1) {
    sum += i;
  }
}
// [3] Output
console.log("홀수의 합: ", sum);
