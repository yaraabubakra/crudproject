// ===============================
// دالة الحساب الرئيسية
// ===============================
function calculate() {
  // قراءة الأرقام من الحقول
  let n1 = Number(document.getElementById("num1").value);
  let n2 = Number(document.getElementById("num2").value);
  let op = document.getElementById("operation").value;
  let result;

  // التحقق من صحة الأرقام
  if (isNaN(n1) || isNaN(n2)) {
    document.getElementById("result").innerHTML = "Please enter valid numbers";
    return;
  }

  // اختيار العملية
  switch (op) {
    case "add":
      result = n1 + n2;
      break;
    case "sub":
      result = n1 - n2;
      break;
    case "mul":
      result = n1 * n2;
      break;
    case "div":
      if (n2 === 0) {
        result = "Cannot divide by zero";
      } else {
        result = n1 / n2;
      }
      break;
    default:
      result = "Unknown operation";
  }

  // عرض النتيجة
  document.getElementById("result").innerHTML = "Result: " + result;
}

// ===============================
// دالة printNumbers
// ===============================
function printNumbers(n) {
  if (isNaN(n) || n <= 0) {
    document.getElementById("numbersBox").innerHTML =
      "Enter a valid number greater than 0";
    return;
  }

  let output = "";
  for (let i = 1; i <= n; i++) {
    output += i + "<br>";
  }
  document.getElementById("numbersBox").innerHTML = output;
  document.getElementById("numbersBox2").innerHTML = output;
}


