/**
 * [선생님용] 구글 스프레드시트 Apps Script 연동 코드
 * 
 * [설치 및 배포 방법]
 * 1. 구글 스프레드시트를 새로 하나 만듭니다. (제목: 예: '2026 정보 알고리즘 단원평가 결과')
 * 2. 상단 메뉴에서 [확장 프로그램] -> [Apps Script]를 클릭합니다.
 * 3. 기존 코드를 모두 지우고 아래의 코드를 그대로 복사하여 붙여넣습니다.
 * 4. 상단 [저장(디스켓 아이콘)]을 누릅니다.
 * 5. 우측 상단 파란색 [배포] -> [새 배포]를 클릭합니다.
 * 6. 유형 선택(톱니바퀴) -> [웹 앱] 선택
 *    - 설명: 단원 학습 결과 수집
 *    - 다음 사용자로 실행: [나] (선생님 계정)
 *    - 액세스 권한이 있는 사용자: [모든 사용자(Anyone)]  <-- 중요! (학생들이 구글 로그인 없이 보낼 수 있음)
 * 7. [배포] 클릭 후 나오는 '웹 앱 URL' (https://script.google.com/macros/s/.../exec)을 복사합니다.
 * 8. 우리 앱 상단 헤더의 [⚙️ 설정] 메뉴에 해당 URL을 붙여넣으면 연동 완료!
 */

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.tryLock(10000); // 동시 제출 충돌 방지 락

  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    
    // 시트가 비어있으면 헤더 행 생성
    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "제출일시",
        "학번",
        "이름",
        "1차시(문제분해)",
        "2차시(제어구조)",
        "3차시(변수리스트)",
        "4차시(디버깅)",
        "평균점수",
        "완료차시수",
        "최종제출여부"
      ]);
      // 헤더 서식 지정
      sheet.getRange(1, 1, 1, 10).setBackground("#4f46e5").setFontColor("#ffffff").setFontWeight("bold");
    }

    var data = JSON.parse(e.postData.contents);
    var timestamp = Utilities.formatDate(new Date(), "Asia/Seoul", "yyyy-MM-dd HH:mm:ss");
    var studentId = String(data.studentId || "");
    var studentName = String(data.studentName || "");
    var score1 = Number(data.score1 || 0);
    var score2 = Number(data.score2 || 0);
    var score3 = Number(data.score3 || 0);
    var score4 = Number(data.score4 || 0);
    var avgScore = Number(data.avgScore || 0);
    var completedCount = Number(data.completedCount || 0);
    var isFinalSubmitted = data.isFinalSubmitted ? "최종제출완료" : "학습진행중";

    // 기존 학번이 있는지 확인 (학번별 1개 행 유지/덮어쓰기)
    var rows = sheet.getDataRange().getValues();
    var rowIndex = -1;
    for (var i = 1; i < rows.length; i++) {
      if (String(rows[i][1]) === studentId) {
        rowIndex = i + 1; // 1-based index
        break;
      }
    }

    var newRowData = [
      timestamp,
      studentId,
      studentName,
      score1,
      score2,
      score3,
      score4,
      avgScore,
      completedCount + "/4",
      isFinalSubmitted
    ];

    if (rowIndex > 0) {
      // 기존 학생 정보 업데이트
      sheet.getRange(rowIndex, 1, 1, newRowData.length).setValues([newRowData]);
    } else {
      // 신규 학생 행 추가
      sheet.appendRow(newRowData);
    }

    return ContentService.createTextOutput(JSON.stringify({ status: "success", studentId: studentId }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}

// 웹 브라우저나 교사용 결과 페이지에서 조회 시 전체 성적 데이터(JSON) 반환
function doGet(e) {
  try {
    var action = e && e.parameter ? e.parameter.action : "";
    if (action === "list") {
      var sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
      var rows = sheet.getDataRange().getValues();
      var list = [];
      for (var i = 1; i < rows.length; i++) {
        list.push({
          timestamp: rows[i][0],
          studentId: String(rows[i][1]),
          studentName: String(rows[i][2]),
          score1: Number(rows[i][3] || 0),
          score2: Number(rows[i][4] || 0),
          score3: Number(rows[i][5] || 0),
          score4: Number(rows[i][6] || 0),
          avgScore: Number(rows[i][7] || 0),
          completedText: String(rows[i][8] || "0/4"),
          statusText: String(rows[i][9] || "학습진행중")
        });
      }
      return ContentService.createTextOutput(JSON.stringify({ status: "success", data: list }))
        .setMimeType(ContentService.MimeType.JSON);
    }
    return ContentService.createTextOutput("Google Apps Script 웹 앱이 정상 작동 중입니다.");
  } catch (err) {
    return ContentService.createTextOutput(JSON.stringify({ status: "error", message: err.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
