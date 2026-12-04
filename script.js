var NUM="918117945511";
function wa(t){return "https://wa.me/"+NUM+"?text="+encodeURIComponent(t)}
var school=["Mathematics","Science","English","Social Science"];
var P=[
 ["Class 8",school,799,null,349,4000],
 ["Class 9",school,799,1999,349,4000],
 ["Class 10",school,799,1999,349,4000],
 ["Class 11 Commerce",["Accountancy","Business Studies","Economics","Mathematics","English"],899,2500,449,5000],
 ["Class 11 Science",["Physics","Chemistry","Mathematics","Biology","English"],899,2500,449,5000],
 ["Class 12 Commerce",["Accountancy","Business Studies","Economics","Mathematics","English"],899,2500,449,5000],
 ["Class 12 Science",["Physics","Chemistry","Mathematics","Biology","English"],899,2500,449,5000]
];
function inr(n){return "\u20B9"+n.toLocaleString("en-IN")}
var box=document.getElementById("programmes"),sel=document.getElementById("c");
P.forEach(function(p,i){
 var batches=[["Regular Batch",p[2],"/month"],[ "Prime Batch",p[3],"/month"],["Gold Batch",p[4],"/session"],["Gold Bundle",p[5]," (12 classes)"]];
 var cards=batches.filter(function(b){return b[1]}).map(function(b){
  var msg="Hello SocialviGyaan! I am interested in joining the "+p[0]+" "+b[0]+". Please share more details.";
  return '<div class="card'+(b[0]=="Prime Batch"?' pop':'')+'"><h3>'+b[0]+'</h3><div class="price">'+inr(b[1])+'<small>'+b[2]+'</small></div><a class="btn sm wa" target="_blank" rel="noopener" href="'+wa(msg)+'">Enquire for '+b[0]+'</a></div>';
 }).join("");
 var d=document.createElement("div");d.className="prog";d.id="class-"+i;
 d.innerHTML='<h3>Programme '+(i+1)+': '+p[0]+'</h3><div class="chips">'+p[1].map(function(s){return "<span>"+s+"</span>"}).join("")+'</div><div class="grid">'+cards+'</div>';
 box.appendChild(d);
 sel.add(new Option(p[0]));
});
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
