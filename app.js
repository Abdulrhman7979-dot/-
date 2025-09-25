const data = {
  "حرق": [
    "ابعد المصاب عن مصدر الحرق فورًا.",
    "ضع المنطقة المصابة تحت ماء جارٍ بارد لمدة 10 دقائق.",
    "لا تضع معجون أسنان أو مواد ضارة.",
    "غطِ المنطقة المصابة بشاش معقم."
  ],
  "نزيف": [
    "اضغط على مكان النزيف بقطعة قماش نظيفة.",
    "ارفع العضو المصاب إن أمكن.",
    "إذا استمر النزيف، اطلب المساعدة الطبية فورًا."
  ],
  "إغماء": [
    "مدد الشخص على ظهره.",
    "ارفع رجليه قليلًا لتحسين تدفق الدم.",
    "تأكد من وجود تنفس، وإذا لم يتنفس اتصل بالإسعاف فورًا."
  ]
};

const searchInput = document.getElementById("search");
const resultsDiv = document.getElementById("results");

searchInput.addEventListener("keyup", () => {
  const query = searchInput.value.trim();
  resultsDiv.innerHTML = "";

  if (data[query]) {
    const steps = data[query];
    const result = document.createElement("div");
    result.className = "result";
    result.innerHTML = "<h3>الإرشادات:</h3><ul>" + steps.map(s => "<li>" + s + "</li>").join("") + "</ul>";
    resultsDiv.appendChild(result);
  } else if (query.length > 0) {
    resultsDiv.innerHTML = "<p>❌ لا توجد نتائج، جرّب كلمة أخرى.</p>";
  }
});
