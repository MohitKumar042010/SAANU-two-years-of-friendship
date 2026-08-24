function doPost(e) {
  try {
    var sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
    var data = JSON.parse((e.postData && e.postData.contents) || "{}");
    var answers = data.answers || [];

    if (sheet.getLastRow() === 0) {
      var headers = ["Received At", "Played At"];
      for (var i = 0; i < answers.length; i++) {
        headers.push("Question " + (i + 1));
        headers.push("Answer " + (i + 1));
      }
      sheet.appendRow(headers);
    }

    var row = [new Date(), data.playedAt || ""];
    for (var j = 0; j < answers.length; j++) {
      row.push(answers[j].question || "");
      row.push(answers[j].answer || "");
    }
    sheet.appendRow(row);

    return ContentService
      .createTextOutput(JSON.stringify({ok: true}))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ok: false, error: String(error)}))
      .setMimeType(ContentService.MimeType.JSON);
  }
}
