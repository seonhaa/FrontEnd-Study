// GroupAlgorithm: 특정 키 값에 해당하는 그룹화된 합계 리스트 만들기

// 컬렉션 형태의 데이터를 특정 키 값으로 그룹화
(function () {
  // Input: 테스트용 레코드 JSON 배열

  //   입력 데이터
  var records = [
    { Name: "Radio", Quantity: 3 },
    { Name: "TV", Quantity: 1 },
    { Name: "Radio", Quantity: 2 },
    { Name: "DVD", Quantity: 4 },
  ];
  var groups = []; // 출력 데이터
  var N = records.length; // 의사코드

  // Process

  // [A] 그룹 정렬: SORT
  for (let i = 0; i < N; i++) {
    for (let j = i + 1; j < N; j++) {
      if (records[i].Name > records[j].Name) {
        let temp = records[i];
        records[i] = records[j];
        records[j] = temp; // SWAP
      }
    }
  }

  // [B] 그룹 소개: GROUP
  var groupCount = 0; // 그룹 수
  var subtotal = 0; // 소계
  var newRecord = JSON.parse(JSON.stringify(records)); // Deep copy

  for (let i = 0; i < N; i++) {
    subtotal += newRecord[i].Quantity; // 같은 상품명의 수량을 누적 (SUM)
    if (i + 1 == N || // 단락(short circution)이면 아래 조건 무시
        newRecord[i].Name != newRecord[i + 1].Name) {
      groups.push(newRecord[i]);    // JSON 개체 임시 추가

      //[!] 다음 레코드가 없거나, 현재 레코드와 다음 레코드가 다르면 저장
      groups[groupCount].Name = newRecord[i].Name; // 한 그룹의 키 지정
      groups[groupCount].Quantity = subtotal; // 소계
      groupCount++; // 그룹 수 증감
      subtotal = 0; // 하나의 그룹이 완료되면 소계 초기화
    }
  }

  // Output
  console.log("[1] 정렬된 원본 데이터");
  for (let i = 0; i < records.length; i++) {
    console.log(records[i].Name, "-", records[i].Quantity);
  }

  console.log("[2] 이름으로 정렬된 데이터");
  for (let i = 0; i < groups.length; i++) {
    console.log(groups[i].Name, "-", groups[i].Quantity);
  }
})();
