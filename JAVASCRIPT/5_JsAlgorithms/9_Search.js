// 검색 알고리즘(Search Algorithm): 주어진 데이터에서 특정 데이터 찾기

// 정렬되어 있는 데이터를 이진검색을 사용하여 반씩 나눠서 검색
(function () {
  // Input
  let data = [1, 3, 5, 7, 9]; // 오름차순으로 정렬되었다고 가정
  let N = data.length;
  let search = 3; // 검색할 데이터
  let flag = false; // 플래그 변수: 찾으면 true, 못찾으면 false
  let index = -1; // 인덱스 변수: 찾은 위치

  // Process: 이진 검색 알고리즘
  let low = 0; // min
  let high = N - 1; // max
  while (low <= high) {
    // low와 high가 만날 때까지 반복
    let mid = parseInt((low + high) / 2);
    if (data[mid] == search) {
      //중간 인덱스에서 찾기
      flag = true;
      index = mid;
      break;
    }
    if (data[mid] > search) {
      high = mid - 1; // 찾을 데이터가 mid보다 작으면 왼쪽 영역으로 이동
    } else {
      low = mid + 1; // 찾을 데이터가 mid보다 크면 오른쪽 영역으로 이동
    }
  }

  // Output
  if (flag) {
    console.log(search, " 을", index, "위치에서 찾았습니다.");
  } else {
    console.log("찾지 못했습니다.");
  }
})();
