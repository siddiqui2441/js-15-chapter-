// // =========================
// // 1. Empty Array (Literal Notation)
// // =========================
// var studentNames1 = [];
// document.writeln("<h3>1. Empty Array (Literal Notation)</h3>");
// document.writeln("studentNames1 = " + studentNames1 + "<br><br>");


// // =========================
// // 2. Empty Array (Object Notation)
// // =========================
// var studentNames2 = new Array();
// document.writeln("<h3>2. Empty Array (Object Notation)</h3>");
// document.writeln("studentNames2 = " + studentNames2 + "<br><br>");


// // =========================
// // 3. Strings Array
// // =========================
// var stringsArray = ["Apple", "Banana", "Cherry"];
// document.writeln("<h3>3. Strings Array</h3>");
// document.writeln(stringsArray + "<br><br>");


// // =========================
// // 4. Numbers Array
// // =========================
// var numbersArray = [10, 20, 30, 40];
// document.writeln("<h3>4. Numbers Array</h3>");
// document.writeln(numbersArray + "<br><br>");


// // =========================
// // 5. Boolean Array
// // =========================
// var booleanArray = [true, false, true];
// document.writeln("<h3>5. Boolean Array</h3>");
// document.writeln(booleanArray + "<br><br>");


// // =========================
// // 6. Mixed Array
// // =========================
// var mixedArray = ["Ali", 22, true, 45.5];
// document.writeln("<h3>6. Mixed Array</h3>");
// document.writeln(mixedArray + "<br><br>");


// // =========================
// // 7. Qualifications in Pakistan
// // =========================
// var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];
// document.writeln("<h3>7. Qualifications in Pakistan</h3>");
// for (var i = 0; i < qualifications.length; i++) {
//     document.writeln((i + 1) + ") " + qualifications[i] + "<br>");
// }
// document.write("<br>");


// // =========================
// // 8. Students’ Scores & Percentages
// // =========================
// var students = ["Ali", "Sara", "Ahmed"];
// var scores = [400, 350, 450];
// var totalMarks = 500;

// document.writeln("<h3>8. Students’ Scores & Percentages</h3>");
// for (var i = 0; i < students.length; i++) {
//     var percentage = (scores[i] / totalMarks) * 100;
//     document.write("Score of " + students[i] + " is " + scores[i] + 
//     ". Percentage: " + percentage + "%<br>");
// }
// document.writeln("<br>");


// // =========================
// // 9. Colors Array Operations
// // =========================
// var colors = ["Red", "Green", "Blue"];
// document.writeln("<h3>9. Colors Array</h3>");
// document.writeln("Initial Colors: " + colors + "<br><br>");

// // a) Add color to beginning
// var beginColor = prompt("Enter a color to add at the beginning:");
// colors.unshift(beginColor);
// document.writeln("After adding at beginning: " + colors + "<br>");

// // b) Add color to end
// var endColor = prompt("Enter a color to add at the end:");
// colors.push(endColor);
// document.writeln("After adding at end: " + colors + "<br>");

// // c) Add two more colors to beginning
// colors.unshift("Purple", "Orange");
// document.writeln("After adding two more at beginning: " + colors + "<br>");

// // d) Delete first color
// colors.shift();
// document.writeln("After deleting first color: " + colors + "<br>");

// // e) Delete last color
// colors.pop();
// document.writeln("After deleting last color: " + colors + "<br>");

// // f) Add color at specific index
// var indexAdd = +prompt("Enter index to add color:");
// var colorAdd = prompt("Enter color name:");
// colors.splice(indexAdd, 0, colorAdd);
// document.writeln("After adding color at index " + indexAdd + ": " + colors + "<br>");

// // g) Delete colors from specific index
// var indexDel = +prompt("Enter index to delete color(s):");
// var countDel = +prompt("How many colors to delete:");
// colors.splice(indexDel, countDel);
// document.writeln("After deleting colors: " + colors + "<br><br>");


// // =========================
// // 10. Sorting Scores
// // =========================
// var studentScores = [320, 230, 480, 120];
// document.writeln("<h3>10. Sorting Scores</h3>");
// document.writeln("Scores before sorting: " + studentScores + "<br>");
// studentScores.sort((a, b) => a - b);
// document.writeln("Scores after sorting: " + studentScores + "<br><br>");


// // =========================
// // 11. City Names
// // =========================
// var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
// var selectedCities = cities.slice(1, 4);
// document.writeln("<h3>11. City Names</h3>");
// document.writeln("Cities List: " + cities + "<br>");
// document.writeln("Selected Cities: " + selectedCities + "<br><br>");


// // =========================
// // 12. Join Method
// // =========================
// var arr = ["This", "is", "my", "cat"];
// var singleString = arr.join(" ");
// document.writeln("<h3>12. Join Method</h3>");
// document.writeln("Array: " + arr + "<br>");
// document.writeln("String: " + singleString + "<br><br>");


// // =========================
// // 13. FIFO (Queue)
// // =========================
// var fifoArray = [];
// fifoArray.push("Keyboard");
// fifoArray.push("Mouse");
// fifoArray.push("Printer");
// fifoArray.push("Monitor");

// document.writeln("<h3>13. FIFO (Queue)</h3>");
// document.writeln("Devices: " + fifoArray + "<br>");
// document.writeln("Out: " + fifoArray.shift() + "<br>");
// document.writeln("Out: " + fifoArray.shift() + "<br>");
// document.writeln("Out: " + fifoArray.shift() + "<br>");
// document.writeln("Out: " + fifoArray.shift() + "<br><br>");


// // =========================
// // 14. LIFO (Stack)
// // =========================
// var lifoArray = [];
// lifoArray.push("Keyboard");
// lifoArray.push("Mouse");
// lifoArray.push("Printer");
// lifoArray.push("Monitor");

// document.writeln("<h3>14. LIFO (Stack)</h3>");
// document.writeln("Devices: " + lifoArray + "<br>");
// document.writeln("Out: " + lifoArray.pop() + "<br>");
// document.writeln("Out: " + lifoArray.pop() + "<br>");
// document.writeln("Out: " + lifoArray.pop() + "<br>");
// document.writeln("Out: " + lifoArray.pop() + "<br><br>");


// // =========================
// // 15. Dropdown Menu
// // =========================
// var phoneManufacturers = ["Apple", "Samsung", "Motorola", "Nokia", "Sony", "Haier"];
// document.writeln("<h3>15. Dropdown Menu</h3>");
// document.writeln("<select>");
// for (var i = 0; i < phoneManufacturers.length; i++) {
//     document.writeln("<option>" + phoneManufacturers[i] + "</option>");
// }
// document.writeln("</select>");
