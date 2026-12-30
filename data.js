/* ===== 5. SETTINGS AND SAMPLE DATA: edit here ===== */
const USERS={Student:{id:'student',pass:'1234',name:'Har-shit'},Teacher:{id:'teacher',pass:'1234',name:'Ms. Nisha Koul'}};
const PAGES=['Dashboard','Students','Teachers','Classes','Attendance','Fees','Examinations','Timetable','Homework','Notices','Reports','Settings'];
const HIDDEN={Teacher:['Fees'],Student:['Teachers','Classes','Reports']};
// Each table: first row is the column headings
const DATA={
Students:[['Name','Class','Roll no','Guardian phone'],['Aarav Sharma','10-A','1','90000 00001'],['Zoya Mir','10-A','2','90000 00002'],['Ishaan Singh','9-B','7','90000 00003']],
Teachers:[['Name','Subject','Class teacher of'],['Ms. Nisha Koul','Mathematics','10-A'],['Mr. Imran Wani','Science','9-B']],
Classes:[['Class','Room','Strength'],['10-A','12','38'],['9-B','8','41']],
Attendance:[['Name','Class','Date','Status'],['Aarav Sharma','10-A','2026-12-30','Present'],['Zoya Mir','10-A','2026-12-30','Absent'],['Ishaan Singh','9-B','2026-12-30','Present']],
Fees:[['Name','Class','Amount (₹)','Status'],['Aarav Sharma','10-A','4500','Paid'],['Zoya Mir','10-A','4500','Due'],['Ishaan Singh','9-B','4000','Due']],
Examinations:[['Exam','Class','Date','Subject'],['Pre-board','10-A','2027-01-18','Mathematics'],['Unit test','9-B','2027-01-20','Science']],
Timetable:[['Day','9:00','10:00','11:00'],['Monday','Maths','English','Science'],['Tuesday','Hindi','Maths','Computer'],['Wednesday','Science','Social studies','Urdu']],
Homework:[['Class','Subject','Task','Due'],['10-A','Mathematics','Exercise 5.2','2027-01-04'],['9-B','Science','Draw a plant cell','2027-01-05']],
Notices:[['Date','Notice'],['2026-12-28','Parent-teacher meeting on 9 January'],['2026-12-26','Winter study material is available']]
};
