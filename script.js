// LAWYERS DATA
const lawyers = [
  {name:"Adv. Debashis Chatterjee", spec:"Property & Tenancy", loc:"Kolkata (Salt Lake)", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Priya Banerjee", spec:"Consumer & Civil", loc:"Kolkata (Park Street)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Santanu Das", spec:"Criminal Law", loc:"Howrah", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Moumita Sen", spec:"Family & Divorce", loc:"Kolkata (Jadavpur)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Rahul Ghosh", spec:"RTI & PIL", loc:"Siliguri", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Ananya Roy", spec:"Labour & Employment", loc:"Kolkata (Behala)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Subhrojit Mukherjee", spec:"Criminal Defence", loc:"Durgapur", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Puja Dutta", spec:"Domestic Violence", loc:"Kolkata (Dum Dum)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Arindam Pal", spec:"Corporate & Business", loc:"Kolkata (CBD)", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Suchitra Bose", spec:"Cyber Crime", loc:"Kolkata (New Town)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Tanmoy Chakraborty", spec:"Property Disputes", loc:"Asansol", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Rima Mondal", spec:"Family Court", loc:"Siliguri", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Kunal Saha", spec:"Criminal Law", loc:"Kolkata (Ballygunge)", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Debasmita Nag", spec:"Labour & HR", loc:"Kolkata (Rajarhat)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Biswajit Sarkar", spec:"Civil Litigation", loc:"Bardhaman", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Sreyasi Biswas", spec:"Consumer Rights", loc:"Kolkata (Tollygunge)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Prosenjit Mitra", spec:"RTI & Admin Law", loc:"Midnapore", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Nupur Haldar", spec:"Women's Rights", loc:"Kolkata (Shyambazar)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Arnab Seal", spec:"Insurance Disputes", loc:"Durgapur", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Kasturi Das Gupta", spec:"Divorce & Custody", loc:"Kolkata (Alipore)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Somenath Roy", spec:"Land Acquisition", loc:"Bankura", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Chandrima Basu", spec:"Banking & Finance", loc:"Kolkata (Esplanade)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Indranil Sen", spec:"Criminal Appeals", loc:"Asansol", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Pallabi Ghosh", spec:"Service & Admin", loc:"Kolkata (Kasba)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Dibyendu Paul", spec:"Intellectual Property", loc:"Kolkata (New Town)", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Tithi Mandal", spec:"Tenant Rights", loc:"Howrah", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Sujit Chatterjee", spec:"Motor Accident", loc:"Siliguri", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Soumya Roy", spec:"Medical Negligence", loc:"Kolkata (Lake Town)", fee:"₹999/session", emoji:"👩‍⚖️"},
  {name:"Adv. Partha Majumdar", spec:"Tax Law", loc:"Kolkata (Gariahat)", fee:"₹999/session", emoji:"👨‍⚖️"},
  {name:"Adv. Lipika Sen Sharma", spec:"Child Rights & Custody", loc:"Bardhaman", fee:"₹999/session", emoji:"👩‍⚖️"},
];

// Render lawyers
const grid = document.getElementById('lawyersGrid');
if (grid) {
  lawyers.forEach((l, i) => {
    grid.innerHTML += `
      <div class="lawyer-card">
        ${i < 6 ? '<span class="badge-free">Paid</span>' : ''}
        <div class="lawyer-avatar">${l.emoji}</div>
        <div class="lawyer-name">${l.name}</div>
        <div class="lawyer-spec">${l.spec}</div>
        <div class="lawyer-loc">📍 ${l.loc}</div>
        <div class="lawyer-fee">${l.fee}</div>
        <button class="btn-consult" onclick="openModal('consultModal')">Book Consultation</button>
      </div>
    `;
  });
}

// MODAL FUNCTIONS
function openModal(id) { 
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('open'); 
}
function closeModal(id) { 
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('open'); 
}

// Close on overlay click
document.querySelectorAll('.modal-overlay').forEach(el => {
  el.addEventListener('click', function(e) { if(e.target===this) this.classList.remove('open'); });
});

// CONSTITUTION MODAL
function openConstModal(title, content) {
  document.getElementById('constModalTitle').textContent = title;
  document.getElementById('constModalContent').textContent = content;
  openModal('constModal');
}

// LETTER MODAL
function openLetterModal(title, content) {
  document.getElementById('letterModalTitle').textContent = title;
  document.getElementById('letterContent').innerHTML = '<h4>' + title + '</h4>' + 
    content.replace(/\[([^\]]+)\]/g, '<span class="letter-fill">[ $1 ]</span>');
  openModal('letterModal');
}

function printLetter() {
  const title = document.getElementById('letterModalTitle').textContent;
  const content = document.getElementById('letterContent').innerHTML;
  const w = window.open('', '_blank');
  var html = '<!DOCTYPE html><html><head><title>' + title + '<\/title>';
  html += '<style>';
  html += 'body{font-family:Georgia,serif;max-width:700px;margin:40px auto;padding:20px;font-size:14px;line-height:1.8;color:#000}';
  html += 'h4{text-align:center;font-size:16px;margin-bottom:24px;border-bottom:2px solid #000;padding-bottom:12px}';
  html += '.letter-fill{color:#8B1A1A;font-style:italic;font-weight:bold}';
  html += '@media print{body{margin:0;padding:20px}}';
  html += '<\/style><\/head><body>' + content;
  html += '<br><br><br>';
  html += '<p>Yours faithfully,<\/p>';
  html += '<br><br>';
  html += '<p>___________________<\/p>';
  html += '<p>[ Your Signature ]<\/p>';
  html += '<p>[ Date ]<\/p>';
  html += '<\/body><\/html>';
  w.document.write(html);
  w.document.close();
  setTimeout(function(){ w.print(); }, 500);
}

// CHATBOT
window.toggleChatbot = function() {
  const win = document.getElementById('chatbotWindow');
  if (win) win.classList.toggle('open');
};

const legalResponses = [
  "Based on your situation, this appears to be a matter under Indian civil/criminal law. I recommend: 1) Gather all documents and evidence, 2) Send a legal notice, 3) Consult a specialist lawyer from our network. Would you like me to help draft a legal notice?",
  "This issue falls under consumer protection laws. You can file a complaint with the District Consumer Forum. The process is simple and doesn't require a lawyer. Shall I help you draft the complaint?",
  "Under the Constitution of India, you have specific rights in this situation. Article 21 (Right to Life & Liberty) and relevant statutory laws apply. I recommend consulting Adv. Debashis Chatterjee who specializes in such matters.",
  "This seems to be a tenancy dispute governed by the West Bengal Premises Tenancy Act 1997. You are entitled to a security deposit refund within 30 days. A legal notice should resolve this. Want me to generate a notice template?",
  "For labour law matters in West Bengal, you can approach the Labour Commissioner or file before the Industrial Tribunal. Make sure to preserve all employment records, salary slips, and correspondence. Shall I connect you with a labour lawyer?",
];

let msgCount = 0;
window.sendChatMsg = function() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const msg = input.value.trim();
  if(!msg) return;
  const msgs = document.getElementById('chatMessages');
  if (msgs) {
    msgs.innerHTML += `<div class="cb-msg-user">${msg}</div>`;
    input.value = '';
    setTimeout(() => {
      msgs.innerHTML += `<div class="cb-msg-bot">⚖️ ${legalResponses[msgCount % legalResponses.length]}</div>`;
      msgs.scrollTop = msgs.scrollHeight;
      msgCount++;
    }, 1000);
    msgs.scrollTop = msgs.scrollHeight;
  }
};

// AI MODAL
window.getAIAdvice = function() {
  const input = document.getElementById('aiInput');
  if (!input) return;
  const msg = input.value.trim();
  if(!msg) return;
  const msgs = document.getElementById('aiMessages');
  if (msgs) {
    msgs.innerHTML += `<div style="margin-bottom:12px;"><div style="font-size:0.75rem;color:rgba(201,168,76,0.7);text-align:right;margin-bottom:6px;letter-spacing:1px;text-transform:uppercase;">YOU</div><div style="background:rgba(201,168,76,0.12);border:1px solid rgba(201,168,76,0.25);border-radius:8px;padding:12px;color:var(--white);font-size:0.9rem;line-height:1.6;margin-left:40px;">${msg}</div></div>`;
    input.value = '';
    msgs.scrollTop = msgs.scrollHeight;
    setTimeout(() => {
      const advice = `Based on your description, this matter likely falls under relevant Indian laws including the Constitution of India and applicable State regulations. Key points: (1) Your rights are protected under the applicable statutes, (2) You have ${Math.floor(Math.random()*90)+30} days to take legal action from the date of incident, (3) Recommended action: Send a formal legal notice first, then approach the appropriate forum if no resolution. I suggest consulting one of our specialist lawyers for a detailed case analysis. Shall I book a consultation for you?`;
      msgs.innerHTML += `<div style="margin-bottom:12px;"><div style="font-size:0.75rem;color:var(--gold);margin-bottom:6px;letter-spacing:1px;text-transform:uppercase;">AI ADVISOR</div><div style="background:rgba(201,168,76,0.06);border:1px solid rgba(201,168,76,0.12);border-radius:8px;padding:12px;color:var(--white-dim);font-size:0.9rem;line-height:1.6;">${advice}</div></div>`;
      msgs.scrollTop = msgs.scrollHeight;
    }, 1500);
  }
};

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if(target) { e.preventDefault(); target.scrollIntoView({behavior:'smooth',block:'start'}); }
  });
});