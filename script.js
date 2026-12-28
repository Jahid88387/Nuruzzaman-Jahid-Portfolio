// Edit your information here. The rest of the website updates from this object.
const cvData = {
  name: "Nuruzzaman Jahid",
  title: "Computer Science & Engineering Student",
  intro: "An aspiring cybersecurity professional passionate about protecting digital systems, understanding vulnerabilities, and building a safer digital environment.",
  about: "An aspiring cybersecurity professional with a strong interest in protecting digital systems and networks from evolving cyber threats. Passionate about understanding security vulnerabilities, exploring ethical hacking and penetration testing, and developing effective security solutions. A curious and self-motivated learner with analytical and critical-thinking abilities, eager to continuously expand technical knowledge and contribute to a safer digital environment.",
  motto: "Learn continuously, build creatively, and secure digitally.",
  university: "United International University (UIU)",
  department: "Computer Science & Engineering",
  trimester: "10th Trimester",
  cgpa: "3.63",
  startDate: "23 September 2023",
  expectedGraduation: "2028",
  education: [
    {year:"2023 — 2028",name:"United International University",detail:"B.Sc. in Computer Science & Engineering · 10th Trimester",result:"3.63",label:"CURRENT CGPA"},
    {year:"2022",name:"Yunus Khan Memorial College",detail:"Higher Secondary Certificate · Science · Dhaka Board",result:"5.00",label:"HSC GPA"},
    {year:"2020",name:"Baligaon High School",detail:"Secondary School Certificate · Science · Dhaka Board",result:"5.00",label:"SSC GPA"}
  ],
  programming: [
    {name:"C",level:"Very Good",width:90},
    {name:"C++",level:"Good",width:75},
    {name:"Java",level:"Very Good",width:90},
    {name:"Python",level:"Experience",width:55}
  ],
  development: ["HTML","CSS","JavaScript","SQL / Database Management","Git & GitHub"],
  core: ["Problem-solving","Object-Oriented Programming (OOP)"],
  interests: ["Cybersecurity","Ethical Hacking","Penetration Testing","Software Engineering","Network & System Security"],
  career: "To build a successful career in cybersecurity, specializing in ethical hacking, penetration testing, security analysis, and security research. I aspire to contribute to leading international technology companies, cybersecurity firms, and government security organizations, with a long-term vision of establishing an independent cybersecurity company.",
  careerTags: ["Cybersecurity Engineer","Penetration Tester","Security Analyst","Security Researcher","Ethical Hacker"],
  languages: [{name:"Bengali",level:"Native"},{name:"English",level:"Intermediate"},{name:"Hindi",level:"Basic"}],
  contact: {email:"jahid88387@gmail.com",phone:"01311788387"},
  socials: [
    {name:"LinkedIn",url:"https://www.linkedin.com/in/nuruzzamanjahid88387"},
    {name:"GitHub",url:"https://github.com/Jahid88387"},
    {name:"Facebook",url:"https://www.facebook.com/nuruzzaman.jahid.1"}
  ],
  personalInterests: ["Travelling"],
  personal: {
    dateOfBirth: "5 August 2005",
    father: "Md Ismail Hossain",
    mother: "Nurunnahar Islam",
    nationality: "Bangladeshi",
    religion: "Islam (Sunni)",
    bloodGroup: "A+",
    maritalStatus: "Single",
    address: "Baligaon, Tongibari, Munshiganj, Dhaka, Bangladesh"
  }
};

const $ = (id) => document.getElementById(id);
const safeText = (value) => String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

$("heroName").innerHTML = `${safeText(cvData.name.split(" ").slice(0,-1).join(" "))} <span>${safeText(cvData.name.split(" ").slice(-1)[0])}</span>`;
$("heroTitle").textContent = cvData.title;
$("heroIntro").textContent = cvData.intro;
$("aboutText").textContent = cvData.about;
$("motto").textContent = cvData.motto;
$("careerObjective").textContent = cvData.career;
$("educationList").innerHTML = cvData.education.map(item => `<article class="education-item"><div class="edu-year">${safeText(item.year)}</div><div><div class="edu-name">${safeText(item.name)}</div><div class="edu-sub">${safeText(item.detail)}</div></div><div class="edu-result"><b>${safeText(item.result)}</b><small>${safeText(item.label)}</small></div></article>`).join("");
$("programmingSkills").innerHTML = cvData.programming.map(skill => `<div class="skill-row"><span>${safeText(skill.name)}</span><span>${safeText(skill.level)}</span><div class="skill-track"><div class="skill-fill" style="width:${skill.width}%"></div></div></div>`).join("");
$("developmentSkills").innerHTML = cvData.development.map(item => `<span>${safeText(item)}</span>`).join("");
$("coreSkills").innerHTML = cvData.core.map(item => `<span>${safeText(item)}</span>`).join("");
$("interestTags").innerHTML = cvData.interests.map(item => `<span class="interest-tag">${safeText(item)}</span>`).join("");
$("goalTags").innerHTML = cvData.careerTags.map(item => `<span>${safeText(item)}</span>`).join("");
$("languageList").innerHTML = cvData.languages.map(item => `<div>${safeText(item.name)}<span>${safeText(item.level)}</span></div>`).join("");
$("emailText").textContent = cvData.contact.email;
$("emailLink").href = `mailto:${cvData.contact.email}`;
$("phoneText").textContent = cvData.contact.phone;
$("phoneLink").href = `tel:${cvData.contact.phone.replace(/\s/g,"")}`;
$("heroSocials").innerHTML = cvData.socials.map(s => `<a href="${safeText(s.url)}" target="_blank" rel="noopener noreferrer">${safeText(s.name)} ↗</a>`).join("");
$("contactSocials").innerHTML = cvData.socials.map(s => `<a href="${safeText(s.url)}" target="_blank" rel="noopener noreferrer">${safeText(s.name)} ↗</a>`).join("");
$("year").textContent = new Date().getFullYear();

// Build a conventional, compact CV layout used only for Print / Save as PDF.
$("printContact").innerHTML = [
  `${safeText(cvData.contact.phone)}`,
  `${safeText(cvData.contact.email)}`,
  `${safeText(cvData.personal.address)}`
].join(" &nbsp; | &nbsp; ");
$("printObjective").textContent = "Computer Science and Engineering student with a strong interest in cybersecurity, ethical hacking, and penetration testing. Interested in applying programming, problem-solving, and analytical skills to understand security vulnerabilities and contribute to protecting digital systems.";
$("printEducation").innerHTML = cvData.education.map(item => `<div class="print-edu-row"><div><b>${safeText(item.name)}</b><small>${safeText(item.detail)}</small></div><div class="print-edu-meta"><b>${safeText(item.result)}</b><small>${safeText(item.label)} · ${safeText(item.year)}</small></div></div>`).join("");
$("printSkills").innerHTML = `<p><b>Programming:</b> ${cvData.programming.map(s => `${safeText(s.name)} (${safeText(s.level)})`).join(" · ")}</p><p><b>Web &amp; Development:</b> ${cvData.development.map(safeText).join(" · ")}</p><p><b>Core:</b> ${cvData.core.map(safeText).join(" · ")}</p>`;
const personalRows = [
  ["Father's Name",cvData.personal.father], ["Religion",cvData.personal.religion],
  ["Mother's Name",cvData.personal.mother], ["Blood Group",cvData.personal.bloodGroup],
  ["Date of Birth",cvData.personal.dateOfBirth], ["Marital Status",cvData.personal.maritalStatus],
   ["Nationality",cvData.personal.nationality], ["Present & Permanent Address",cvData.personal.address]
];
$("printPersonal").innerHTML = personalRows.map(([label,value]) => `<div><span>${safeText(label)}</span><b>${safeText(value)}</b></div>`).join("");
$("printLanguages").textContent = cvData.languages.map(l => `${l.name} (${l.level})`).join(" · ");
$("printSocials").innerHTML = cvData.socials.map(s => `<div><b>${safeText(s.name)}:</b> ${safeText(s.url)}</div>`).join("");

const menuToggle = $("menuToggle"), navLinks = $("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open"); menuToggle.setAttribute("aria-expanded","false");
}));

$("downloadCv").addEventListener("click", () => {
  const toast = $("toast");
  toast.textContent = "Your CV is ready. Choose “Save as PDF” in the print dialog.";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3500);
  window.print();
});
