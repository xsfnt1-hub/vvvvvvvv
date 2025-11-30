// عدّل IP البوت
const API = "http://143.14.44.47:3000/panel";
const SECRET = "PRIME_TOWN_2025";

// عند فتح الصفحة
window.onload = () => {
  if(localStorage.user){
    showPanel();
  }
};

// تسجيل الدخول
function login(){
 fetch("users.json").then(r=>r.json()).then(users=>{
  let u = user.value;
  let p = pass.value;

  if(users[u] && users[u].password == p){
    localStorage.user = u;
    localStorage.name = users[u].name;
    showPanel();
  } else {
    msg.innerText = "بيانات الدخول غير صحيحة";
  }
 });
}

// إظهار اللوحة بعد الدخول
function showPanel(){
 document.getElementById("loginBox").style.display = "none";
 document.getElementById("panelBox").style.display = "block";
 document.getElementById("welcome").innerText = "مرحباً بك " + localStorage.name;
 loadQueue();
}

// تسجيل خروج
function logout(){
 localStorage.clear();
 location.reload();
}

// تحميل الطابور
async function loadQueue(){
 let r = await fetch(API+"/queue",{headers:{"x-secret":SECRET}});
 let data = await r.json();
 document.getElementById("queueCount").innerText = data.length;
 document.getElementById("lastUpdate").innerText = new Date().toLocaleTimeString();

 let box = document.getElementById("players");
 box.innerHTML = "";

 data.forEach(p=>{
  box.innerHTML += `
   <div class="player">
     <img src="${p.avatar || 'images/logo.png'}">
     <b>${p.name}</b>
     <span>(${p.priority})</span>
     <button class="btn" onclick="forceJoin(${p.id})">إدخال</button>
     <button class="btn k" onclick="kick(${p.id})">طرد</button>
   </div>`;
 });
}

// أوامر التحكم
function forceJoin(id){
 fetch(API+"/force",{method:"POST",body:String(id),headers:{"x-secret":SECRET}});
}
function kick(id){
 fetch(API+"/kick",{method:"POST",body:String(id),headers:{"x-secret":SECRET}});
}

// تحديث تلقائي
setInterval(()=>{
 if(document.getElementById("panelBox").style.display == "block"){
   loadQueue();
 }
},3000);
