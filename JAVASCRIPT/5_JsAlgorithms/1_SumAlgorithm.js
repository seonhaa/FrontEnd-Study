// n명의 점수 중 80점 이상인 점수의 합계

// [1] Input(입력): n명의 점수
var scores = [100, 75, 80, 90, 35, 95];
var sum = 0;
var N = scores.length;

// [2] Process(처리)
for (let i = 0; i < N; i++) {
  if (scores[i] >= 80) {
    sum += scores[i];
  }
}

// [3] OUtput(출력)
console.log(N + "명의 점수 중 80점 이상의 총점: " + sum);
