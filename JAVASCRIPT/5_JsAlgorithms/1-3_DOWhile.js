// do문을 사용하여 1부터 5까지 정수의 합

var sum = 0;

var i = 1; // 초기식
do {
  sum += i; // 실행식
  i++; // 증감식
} while (i <= 5); // 조건식

console.log("sum: " + sum);
