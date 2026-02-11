// Public Google Sheet config used as the data source.
// Update sheetId or tab names if you rename tabs in Google Sheets.
export const sheetConfig = {
  sheetId: "1G5CVMXfkDQs5lOYXWDKeSTITIcpz0CLlbf77Q--dwCw",
  tabs: {
    progress: "Progress",
    subjects: "subjects",
    moods: "mood",
    messages: "message"
  }
} as const;
