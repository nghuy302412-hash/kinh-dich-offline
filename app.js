const hexagrams = [
  ["Càn", "Khởi đầu mạnh mẽ", "Giữ chí kiên định, chủ động nhưng tránh thái quá. Thời điểm thuận để tạo nền tảng và dẫn dắt."],
  ["Khôn", "Nuôi dưỡng và tiếp nhận", "Biết lùi đúng lúc, hợp tác và vun bồi thế lực. Thành công đến từ sự kiên nhẫn, bình ổn."],
  ["Truân", "Khó khăn ban đầu", "Bắt đầu thường lộn xộn. Giữ can đảm, tìm người đồng hành và sửa nền tảng từng bước."],
  ["Mông", "Khai sáng điều còn ẩn", "Cần học hỏi và khiêm tốn. Người dẫn dắt nên kiên trì, không ép buộc."],
  ["Nhu", "Chờ đợi đúng lúc", "Chưa nên vội. Chuẩn bị chu toàn, giữ niềm tin và chờ cơ hội rõ ràng."],
  ["Tụng", "Xung đột và tranh luận", "Tránh đối đầu kéo dài. Tìm sự minh bạch, chuẩn mực hoặc người có năng lực hòa giải."],
  ["Sư", "Tập hợp kỷ luật", "Cần tổ chức, trách nhiệm và mục tiêu chung. Sức mạnh phát huy khi có người dẫn có uy tín."],
  ["Tỷ", "Liên kết và gần gũi", "Thành công nhờ tin cậy và hợp tác. Chọn bạn đồng hành phù hợp, minh bạch trong quan hệ."],
  ["Tiểu Súc", "Tích lũy khiêm tốn", "Đừng giành tiến quá nhanh. Bảo toàn thành quả, luyện thêm kỹ năng và quan hệ."],
  ["Lý", "Ứng xử đúng lễ", "Đi chậm có thể an toàn hơn. Giữ giới hạn, tôn trọng quy tắc và hành xử thận trọng."],
  ["Thái", "Thông suốt và hòa", "Dòng chảy thuận khi mọi bên phối hợp. Mở rộng cơ hội, nhưng duy trì cân bằng."],
  ["Bĩ", "Tắc nghẽn và cách ly", "Lời nói hoặc kế hoạch khó đi được. Rút mình dưỡng sức, chờ điều kiện thay đổi."],
  ["Đồng Nhân", "Hiệp lực với cộng đồng", "Mở rộng mạng lưới và tìm điểm chung. Tránh phe nhóm, thiên vị hay tính áp đặt."],
  ["Đại Hữu", "Giàu có và cất giữ", "Tài lực đang lớn. Hành động minh bạch, hào phóng và không lạm dụng vị thế."],
  ["Khiêm", "Khiêm tốn bền lâu", "Nói ít, làm chắc. Chính thái độ giản dị giúp giữ lòng tin và tránh tranh giành."],
  ["Dự", "Sẵn sàng và hào hứng", "Có động lực mới. Dùng hợp nhịp, kỷ luật và chuẩn bị để tránh chủ quan."],
  ["Tùy", "Theo thời cơ", "Biết điều đáng theo và điều nên tránh. Linh hoạt trong mục tiêu nhưng giữ nguyên tắc."],
  ["Cổ", "Sửa chữa sai lầm", "Đã đến lúc xử lý gốc rễ. Kiểm tra hệ thống, rõ lỗi và sửa cẩn thận, không đổ tội."],
  ["Lâm", "Tiếp cận cơ hội", "Tiến gần nhưng vẫn quan sát. Lãnh đạo bằng hiện diện, lòng tin và chuẩn bị cho điều đổi thay."],
  ["Quán", "Quan sát và soi chiếu", "Xem lại toàn cảnh trước khi hành động. Hình mẫu và cách làm của bạn đang có ảnh hưởng."],
  ["Phệ Hạp", "Cắt bỏ chướng ngại", "Vấn đề cần giải quyết dứt khoát nhưng công bằng. Dọn rào cản để thông suốt."],
  ["Bí", "Tinh chỉnh và trang sức", "Nội dung quan trọng hơn hình thức. Cải thiện chi tiết mà không che giấu bản chất."],
  ["Bác", "Gột bỏ và rút lui", "Một điều cũ đang tự mất đi. Giữ lại nền tảng, đừng cố níu cái đã hết thời."],
  ["Phục", "Trở lại và khởi đầu", "Điểm sáng đầu tiên xuất hiện. Làm nhỏ nhưng đều đặn, chú ý nhịp phục hồi."],
  ["Vô Vọng", "Ngay thẳng, tự nhiên", "Không lợi dụng may mắn hay tạo ra lực phi lý. Hành động chân thật, đúng bản phận."],
  ["Đại Súc", "Tích trữ để trưởng thành", "Giữ sức và tài nguyên. Học hỏi sâu, chuẩn bị tốt trước khi bứt phá."],
  ["Di", "Nuôi dưỡng và chăm sóc", "Chú ý nguồn nuôi mình: lời nói, dinh dưỡng, tri thức và thầy cô. Cho đúng, nhận đúng."],
  ["Đại Quá", "Tải nặng và chuyển đổi", "Áp lực đòi một giải pháp vượt khuôn cũ. Hãy linh hoạt, không dựa vào gượng ép."],
  ["Khảm", "Nguy hiểm lặp lại", "Tình thế phức tạp. Giữ tỉnh táo, tiến từng đoạn và không tự tin mù quáng."],
  ["Ly", "Sáng rõ và gắn kết", "Phải dựa vào sự minh bạch. Chọn điều bền vững để soi sáng thay vì chỉ sáng nhất thời."],
  ["Hàm", "Cảm ứng và thân thiện", "Kết nối phát sinh từ chân thành. Nghe rõ ý đồ, tránh cố ép người khác đáp lại."],
  ["Hằng", "Ổn định lâu dài", "Sự bền bỉ quý hơn tốc độ. Tạo thói quen, cam kết và nhịp đều đặn."],
  ["Độn", "Tránh lui đúng lúc", "Không phải mọi cuộc đấu đều cần thắng. Rút lui giữ vị trí để cơ hội quay lại."],
  ["Đại Trang", "Sức mạnh dồi dào", "Khả năng lớn đi kèm trách nhiệm. Hành động vừa sức, không dựa vào uy thế."],
  ["Tấn", "Tiến lên rực rỡ", "Nỗ lực được nhìn nhận. Cố gắng công khai, kết nối người có tầm và giữ khiêm tốn."],
  ["Minh Di", "Giữ sáng trong bóng tối", "Hoàn cảnh khó che khuất khả năng. Thận trọng, bảo toàn phẩm giá và chờ cơ hội."],
  ["Gia Nhân", "Gia đình và nội bộ", "Sắp xếp vai trò, trách nhiệm và chuẩn mực ở nơi gần nhất. Điều hòa bắt đầu từ chính mình."],
  ["Khuê", "Khác biệt và mâu thuẫn", "Dù mục tiêu chung, cách làm chưa đồng nhất. Tôn trọng khác biệt, tập trung điểm nhỏ có thể hợp tác."],
  ["Kiển", "Khó khăn đường núi", "Tiến lên gặp trở ngại. Cần dừng xét lại, xin lời khuyên và giữ phép ứng xử."],
  ["Giải", "Gỡ bỏ và tháo gỡ", "Áp lực bắt đầu tan. Giải quyết nguyên nhân đơn giản trước, đừng thêm phức tạp."],
  ["Tổn", "Giảm thừa, bớt lòng tham", "Chắt lọc để có điều thiết yếu. Hy sinh có chủ đích có thể tạo niềm tin."],
  ["Ích", "Tăng thêm và sinh lợi", "Cơ hội lan tỏa. Chia sẻ nguồn lực, cải thiện quy trình và nhân đôi điều tốt."],
  ["Quái", "Quyết đoán và xua mây", "Cần bày tỏ rõ ràng, nhưng tránh cưỡng ép. Một quyết định sáng suốt mang tính xây dựng."],
  ["Cấu", "Gặp gỡ điều mới", "Nhìn ra ảnh hưởng nhỏ đang phát triển. Ngăn điều lệch lạc sớm, giữ ranh giới."],
  ["Tụy", "Tập hợp và cộng hưởng", "Sức mạnh xuất hiện khi mọi người quy tụ. Cần mục tiêu chung và lãnh đạo nhẹ nhàng."],
  ["Thăng", "Tiến lên từng bậc", "Tăng trưởng không cần nhảy vọt. Theo kế hoạch, học hỏi và tích lũy từng bước."],
  ["Khốn", "Giới hạn và thiếu thốn", "Tình thế đang bó hẹp. Giữ chí khí, nói thật và không đánh mất phẩm chất."],
  ["Tỉnh", "Nguồn nước và duy trì", "Giá trị đến từ thứ luôn có sẵn. Cải thiện hệ thống, dùng đều đặn và bền lâu."],
  ["Cách", "Chuyển hóa cũ mới", "Thay đổi cần đúng thời điểm và bằng chứng rõ ràng. Thông báo trước, thực thi nhất quán."],
  ["Đỉnh", "Chế biến và nâng cấp", "Tài năng được đặt vào dụng cụ phù hợp. Cải tiến, lập chuẩn mực và nuôi dưỡng nhân tài."],
  ["Chấn", "Kích động và bùng nổ", "Biến động bất ngờ. Cố giữ trục, xử lý phản ứng đầu tiên và rút kinh nghiệm."],
  ["Cấn", "Dừng lại đúng chỗ", "Lúc này nên an vị, không ép tiến. Quan sát, thu tầm nhìn và chờ rõ hướng."],
  ["Tiệm", "Tiến gần tự nhiên", "Quan hệ hoặc dự án phát triển qua nhiều bước. Không nóng vội, tôn trọng tiến trình."],
  ["Quy Muội", "Chuyển giao và lệ thuộc", "Biến cố liên quan quan hệ. Cần rõ vai trò, điều kiện và tránh kỳ vọng không thực tế."],
  ["Phong", "Trù phú và phô trương", "Cơ hội lớn nhất khi đủ sáng và đủ thời. Hãy quyết nhanh, giữ khiêm tốn sau đỉnh."],
  ["Lữ", "Lưu hành và xa nhà", "Trạng thái tạm thời. Cẩn trọng, nhẹ gánh, không dính chặt và giữ con đường rõ ràng."],
  ["Tốn", "Thấm sâu và nhắn nhẹ", "Tác động bằng kiên trì. Theo đúng mục tiêu, dùng kênh mềm và nhất quán."],
  ["Đoài", "Vui vẻ và giao tiếp", "Nói năng ấm, nhưng tránh ồn. Niềm vui tự nhiên giúp kết nối và tranh luận nhẹ nhàng."],
  ["Hoán", "Dịu tan và phân tán", "Vướng mắc đang tiêu tan. Dọn cấu trúc cũ, giao tiếp thẳng thắn và trám chỗ hổng."],
  ["Tiết", "Tiết chế và ranh giới", "Kỷ luật tạo tự do. Thiết lập giới hạn hợp lý, ngân sách và nhịp làm việc."],
  ["Trung Phu", "Tin cậy ở tâm", "Lòng tin đến từ sự nhất quán. Giao việc nhỏ trước, giữ lời và tránh bóng gió."],
  ["Tiểu Quá", "Điều chỉnh nhỏ", "Cái vừa đủ hiệu quả hơn cái quá. Hạ thấp tham vọng, chú ý chi tiết và khiêm nhường."],
  ["Ký Tế", "Hoàn thành một giai đoạn", "Đồ đã hoàn thành, chưa nên chủ quan. Trọng tâm là duy trì và phòng sai vặt."],
  ["Vị Tế", "Chưa hoàn thành", "Tất cả vẫn mở. Khác biệt và tiềm năng còn nhiều, tiến từng bước với sự tỉnh táo."]
];

const binaryByNumber = [
  "111111","000000","100010","010001","111010","010111","010000","000010",
  "111011","110111","111000","000111","101111","111101","001000","000100",
  "100110","011001","110000","000011","100101","101001","000001","100000",
  "100111","111001","100001","011110","010010","101101","001110","011100",
  "001111","111100","000101","101000","101011","110101","001010","010100",
  "110001","100011","111110","011111","000110","011000","010110","011010",
  "101110","011101","100100","001001","001011","110100","101100","001101",
  "011011","110110","010011","110010","110011","001100","101010","010101"
];

const positionNames = ["Hào sơ", "Hào nhị", "Hào tam", "Hào tứ", "Hào ngũ", "Thượng hào"];
const positionNotes = [
  "Điểm khởi sự: điều gì bắt đầu âm thầm cần được đặt nền tảng rõ ràng.",
  "Hào thực hành: sức mạnh nằm ở kiên định, hài hòa với quy tắc.",
  "Hào chuyển tiếp: công việc đang vào giai đoạn thử nghiệm, cần thận trọng.",
  "Hào giao tiếp: vị trí ảnh hưởng thay đổi; bày tỏ mục tiêu và lắng nghe.",
  "Hào trung tâm: lựa chọn dẫn dắt cần công bằng, sáng suốt và minh bạch.",
  "Hào kết thúc: đã đến lúc nhìn lại hệ quả thay vì thêm lực cho đám mây."
];

let lines = [];
let isCasting = false;

function unicodeSymbol(number) {
  return String.fromCharCode(0x4dc0 + number - 1);
}

function getHexagram(number) {
  const [name, summary, interpretation] = hexagrams[number - 1];
  return {
    number,
    name,
    summary,
    interpretation,
    judgment: `${summary}. Quẻ nhấn mạnh rằng ${interpretation.charAt(0).toLowerCase()}${interpretation.slice(1)}`,
    binary: binaryByNumber[number - 1]
  };
}

function lineToBinaryValue(value) {
  return value === 6 || value === 7 ? 0 : 1;
}

function changedLineValue(value) {
  return value === 6 ? 1 : value === 9 ? 0 : value;
}

function findHexagramByBinary(binary) {
  const number = binaryByNumber.findIndex(value => value === binary);
  return getHexagram(number + 1);
}

function randomCoin() {
  if (globalThis.crypto && globalThis.crypto.getRandomValues) {
    const values = new Uint32Array(3);
    globalThis.crypto.getRandomValues(values);
    return values.reduce((sum, value) => sum + (value & 1 ? 3 : 2), 0);
  }
  return [0, 0, 0].reduce(sum => sum + (Math.random() < 0.5 ? 2 : 3), 0);
}

async function castLine() {
  if (isCasting || lines.length >= 6) return;
  isCasting = true;
  const button = document.getElementById("castButton");
  button.disabled = true;
  button.firstElementChild.textContent = "…";

  await new Promise(resolve => setTimeout(resolve, 260));
  const sum = randomCoin();
  const lineValue = sum;
  lines.push(lineValue);

  const visualLines = lines.map(lineToBinaryValue).concat(Array(6 - lines.length).fill(-1));
  const hexagram = document.getElementById("hexagram");
  hexagram.innerHTML = "";
  [...visualLines].reverse().forEach((value, reverseIndex) => {
    const el = document.createElement("span");
    el.className = "line";
    if (value === -1) el.classList.add("placeholder");
    else if (value === 0) el.classList.add("break");
    const originalIndex = 5 - reverseIndex;
    if (value !== -1 && originalIndex < lines.length) {
      const lineValueAtIndex = lines[originalIndex];
      if (lineValueAtIndex === 6) el.classList.add("old-yin");
      if (lineValueAtIndex === 9) el.classList.add("old-yang");
    }
    hexagram.appendChild(el);
  });

  const names = {6:"Lão âm ×",7:"Thiếu dương",8:"Thiếu âm",9:"Lão dương ○"};
  document.getElementById("throwNote").textContent = `Hào ${lines.length}: ${names[sum]}`;
  document.getElementById("resetButton").hidden = false;
  button.firstElementChild.textContent = "◉";
  isCasting = false;
  button.disabled = false;

  if (lines.length === 6) {
    button.textContent = "Xem quẻ";
    button.onclick = showCastedResult;
  }
}

function showCastedResult() {
  const binary = lines.map(lineToBinaryValue).join("");
  const hexagram = findHexagramByBinary(binary);
  showResult(hexagram, {
    saveHistory: true,
    castLines: lines,
    question: document.getElementById("question").value.trim()
  });
}

function showResult(hexagram, { saveHistory = false, castLines = [], question = "" } = {}) {
  document.getElementById("resultNumber").textContent = `Quẻ thứ ${hexagram.number}`;
  document.getElementById("resultTitle").textContent = hexagram.name;
  document.getElementById("resultSymbol").textContent = unicodeSymbol(hexagram.number);
  document.getElementById("resultJudgment").textContent = hexagram.summary;
  document.getElementById("resultInterpretation").textContent = hexagram.interpretation;
  document.getElementById("questionCard").hidden = !question;
  document.getElementById("resultQuestion").textContent = question;

  const changingCard = document.getElementById("changingCard");
  const changedCard = document.getElementById("changedCard");
  if (castLines.length === 6 && castLines.some(value => value === 6 || value === 9)) {
    changingCard.hidden = false;
    changedCard.hidden = false;
    const changingLines = document.getElementById("changingLines");
    changingLines.innerHTML = "";
    castLines.forEach((value, index) => {
      if (value === 6 || value === 9) {
        const row = document.createElement("div");
        row.className = "changing-line";
        const strong = document.createElement("strong");
        strong.textContent = positionNames[index];
        const text = document.createElement("span");
        const change = value === 6 ? "Âm đang chuyển thành Dương" : "Dương đang chuyển thành Âm";
        text.textContent = `${change}. ${positionNotes[index]}`;
        row.append(strong, text);
        changingLines.appendChild(row);
      }
    });

    const changedBinary = castLines.map(changedLineValue).map(value => value ? "1" : "0").join("");
    const changed = findHexagramByBinary(changedBinary);
    document.getElementById("changedTitle").textContent = `${changed.number}. ${changed.name}`;
    document.getElementById("changedSymbol").textContent = unicodeSymbol(changed.number);
    document.getElementById("changedSummary").textContent = changed.summary + ". " + changed.interpretation;
  } else {
    changingCard.hidden = true;
    changedCard.hidden = true;
  }

  if (saveHistory) saveHistoryItem(hexagram, castLines, question);
  switchView("resultView");
  globalThis.scrollTo({ top: 0, behavior: "smooth" });
}

function switchView(id) {
  document.querySelectorAll(".view").forEach(view => view.classList.toggle("active", view.id === id));
  document.querySelectorAll(".nav-button").forEach(button => button.classList.toggle("active", button.dataset.view === id));
  if (id === "historyView") renderHistory();
}

function resetCasting() {
  lines = [];
  document.getElementById("hexagram").innerHTML = Array(6).fill('<span class="line placeholder"></span>').join("");
  document.getElementById("hexagramTitle").textContent = "Quẻ chưa hiện";
  document.getElementById("throwNote").textContent = "Gieo đủ 6 hào để xem quẻ";
  const button = document.getElementById("castButton");
  button.innerHTML = '<span class="coin-icon">◉</span>Gieo một hào';
  button.onclick = castLine;
  document.getElementById("resetButton").hidden = true;
}

function saveHistoryItem(hexagram, castLines, question) {
  const history = getHistory();
  const item = {
    number: hexagram.number,
    name: hexagram.name,
    question,
    time: Date.now(),
    lines: [...castLines]
  };
  history.unshift(item);
  localStorage.setItem("iching-history", JSON.stringify(history.slice(0, 30)));
}

function getHistory() {
  try {
    const history = JSON.parse(localStorage.getItem("iching-history") || "[]");
    if (!Array.isArray(history)) return [];
    return history.filter(item =>
      item &&
      Number.isInteger(item.number) &&
      item.number >= 1 &&
      item.number <= hexagrams.length &&
      Number.isFinite(item.time) &&
      Array.isArray(item.lines) &&
      item.lines.length === 6 &&
      item.lines.every(value => [6, 7, 8, 9].includes(value))
    );
  } catch {
    return [];
  }
}

function renderHistory() {
  const container = document.getElementById("historyList");
  const history = getHistory();
  if (!history.length) {
    container.innerHTML = '<div class="empty-state">Chưa có quẻ nào được lưu.</div>';
    return;
  }
  container.innerHTML = "";
  history.forEach(item => {
    const button = document.createElement("button");
    button.className = "history-item";
    const date = new Date(item.time).toLocaleString("vi-VN", { dateStyle:"medium", timeStyle:"short" });
    const title = document.createElement("strong");
    title.textContent = `${item.number}. ${getHexagram(item.number).name}`;
    const details = document.createElement("span");
    details.textContent = `${item.question || "Không có câu hỏi"} • ${date}`;
    button.append(title, details);
    button.onclick = () => showResult(getHexagram(item.number), {
      castLines: item.lines,
      question: item.question || ""
    });
    container.appendChild(button);
  });
}

function renderLibrary(filter = "") {
  const container = document.getElementById("hexagramList");
  container.innerHTML = "";
  const normalized = filter.trim().toLowerCase();
  hexagrams.forEach((_, index) => {
    const number = index + 1;
    const hexagram = getHexagram(number);
    const haystack = `${number} ${hexagram.name} ${hexagram.summary} ${hexagram.interpretation}`.toLowerCase();
    if (normalized && !haystack.includes(normalized)) return;
    const button = document.createElement("button");
    button.className = "hexagram-item";
    button.innerHTML = `<span class="hexagram-number">${number}</span><div><strong>${unicodeSymbol(number)} ${hexagram.name}</strong><small>${hexagram.summary}</small></div>`;
    button.onclick = () => showResult(hexagram, false);
    container.appendChild(button);
  });
  if (!container.children.length) container.innerHTML = '<div class="empty-state">Không tìm thấy quẻ phù hợp.</div>';
}

document.getElementById("castButton").onclick = castLine;
document.getElementById("resetButton").onclick = resetCasting;
document.getElementById("backButton").onclick = () => switchView("castView");
document.getElementById("homeButton").onclick = () => switchView("castView");
document.getElementById("historyButton").onclick = () => switchView("historyView");
document.getElementById("libraryBackButton").onclick = () => switchView("castView");
document.getElementById("historyBackButton").onclick = () => switchView("castView");
document.getElementById("searchInput").addEventListener("input", event => renderLibrary(event.target.value));
document.querySelectorAll(".nav-button").forEach(button => {
  button.onclick = () => switchView(button.dataset.view);
});

renderLibrary();
if ("serviceWorker" in navigator) {
  globalThis.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.error("Service worker registration failed:", error);
    });
  });
}
