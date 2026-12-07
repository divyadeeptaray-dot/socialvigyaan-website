var NUM="918117945511";
function wa(t){return "https://wa.me/"+NUM+"?text="+encodeURIComponent(t)}
var school=["Mathematics","Science","English","Social Science"];
var com=["Accountancy","Business Studies","Economics","Mathematics","English"];
var sci=["Physics","Chemistry","Mathematics","Biology","English"];
var LMS="Access to recorded lectures through LMS",DS="Doubt-solving support during classes";
var PLUS="Additional doubt-solving sessions",CW="Chapter-wise assessments",PF="Performance feedback";
var senior1="Subject-wise concept teaching",senior2="Syllabus-focused learning";
// name, subjects, regular, prime, gold/session, gold bundle, regular features, prime features, junior(true = Class 8-10 wording)
var P=[
 ["Class 8",school,799,null,349,4000,["Live online group classes","Concept-based teaching","Complete syllabus-focused learning","Regular practice and revision",LMS,DS],null,true],
 ["Class 9",school,799,1999,349,4000,["Live online group classes","Concept-based teaching","Syllabus-focused learning","Regular practice and revision",LMS,DS],[PLUS,CW,"More focused revision support",PF,"Exam-oriented practice"],true],
 ["Class 10",school,799,1999,349,4000,["Live online group classes","Concept-based teaching","Board syllabus-focused learning","Regular practice and revision",LMS,DS],[PLUS,CW,"Board-oriented practice","Dedicated revision support",PF,"Exam preparation guidance"],true],
 ["Class 11 Commerce",com,899,2500,449,5000,["Live online group classes",senior1,senior2,"Practical examples and explanations",LMS,DS],[PLUS,CW,"Application-based practice","Focused revision support",PF,"Exam-oriented preparation"],false],
 ["Class 11 Science",sci,899,2500,449,5000,["Live online group classes",senior1,senior2,"Numerical and conceptual practice",LMS,DS],[PLUS,CW,"Numerical and application-based practice","Focused revision support",PF,"Exam-oriented preparation"],false],
 ["Class 12 Commerce",com,899,2500,449,5000,["Live online group classes",senior1,senior2,"Practical examples and explanations",LMS,DS],[PLUS,CW,"Application-based practice","Board-oriented preparation","Dedicated revision support",PF],false],
 ["Class 12 Science",sci,899,2500,449,5000,["Live online group classes",senior1,senior2,"Numerical and conceptual practice",LMS,DS],[PLUS,CW,"Numerical and application-based practice","Board-oriented preparation","Dedicated revision support",PF],false]
];
function inr(n){return "\u20B9"+n.toLocaleString("en-IN")}
function list(a){return '<ul class="feats">'+a.map(function(x){return "<li>"+x+"</li>"}).join("")+"</ul>"}
var box=document.getElementById("programmes"),sel=document.getElementById("c");
P.forEach(function(p,i){
 var jr=p[8],topic=jr?"topics or chapters":"subjects or topics",kind=jr?"Topic-specific learning":"Subject-specific learning";
 var gold=["Personalised learning session","Focus on selected "+topic,"Individual concept clarification","Dedicated doubt-solving","Flexible, topic-based learning"];
 var bundle=["12 Gold learning sessions","Individual academic attention",kind,"Focused doubt-solving","Structured revision across selected topics"];
 var save=p[4]*12-p[5];
 var batches=[
  ["Regular Batch",p[2],"/month",list(p[6])],
  ["Prime Batch",p[3],"/month",p[7]?'<p class="tag">Everything in Regular, plus:</p>'+list(p[7]):""],
  ["Gold Batch",p[4],"/session",list(gold)],
  ["Gold Bundle",p[5]," for 12 sessions",list(bundle),'<p class="save">Save '+inr(save)+" compared to 12 single Gold sessions</p>"]
 ];
 var cards=batches.filter(function(b){return b[1]}).map(function(b){
  var msg="Hello SocialviGyaan! I am interested in joining the "+p[0]+" "+b[0]+". Please share more details.";
  return '<div class="card'+(b[0]=="Prime Batch"?' pop':'')+'"><h3>'+b[0]+'</h3>'+b[3]+'<div class="price">'+inr(b[1])+'<small>'+b[2]+'</small></div>'+(b[4]||"")+'<a class="btn sm wa" target="_blank" rel="noopener" href="'+wa(msg)+'">Enquire for '+b[0]+'</a></div>';
 }).join("");
 var d=document.createElement("div");d.className="prog";d.id="class-"+i;d.hidden=i>0;
 d.innerHTML='<h3>Programme '+(i+1)+': '+p[0]+'</h3><div class="chips">'+p[1].map(function(s){return "<span>"+s+"</span>"}).join("")+'</div><div class="grid">'+cards+'</div>';
 box.appendChild(d);
 sel.add(new Option(p[0]));
});
var tabs=document.createElement("div");tabs.className="tabs";tabs.setAttribute("role","tablist");tabs.setAttribute("aria-label","Choose your class");
P.forEach(function(p,i){
 var t=document.createElement("button");t.type="button";t.textContent=p[0];t.setAttribute("role","tab");t.setAttribute("aria-selected",i==0);
 t.onclick=function(){
  Array.prototype.forEach.call(tabs.children,function(x,j){x.setAttribute("aria-selected",j==i);box.children[j].hidden=j!=i});
 };
 tabs.appendChild(t);
});
box.parentNode.insertBefore(tabs,box);
var hi=wa("Hello SocialviGyaan! I would like to know more about your classes.");
document.getElementById("ctaWa").href=hi;document.getElementById("floatWa").href=hi;
document.getElementById("demo").addEventListener("submit",function(e){
 e.preventDefault();
 var t="Hello SocialviGyaan! I am interested in "+(b.value=="Free Demo"?"a Free Demo for ":"joining the "+c.value+" ")+(b.value=="Free Demo"?c.value:b.value)+".\nStudent: "+n.value+"\nPhone: "+ph.value+(m.value?"\nMessage: "+m.value:"")+"\nPlease share more details.";
 window.open(wa(t),"_blank");
});
var mb=document.getElementById("menu"),ul=document.getElementById("links");
mb.onclick=function(){var o=ul.classList.toggle("open");mb.setAttribute("aria-expanded",o)};
ul.onclick=function(){ul.classList.remove("open")};
