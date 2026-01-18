function initApp() {

  // COUNTERS
  document.querySelectorAll('.counter').forEach(counter=>{
    let target = +counter.dataset.target, count = 0;
    let interval = setInterval(()=>{
      count++;
      counter.textContent = count;
      if(count >= target) clearInterval(interval);
    },30);
  });

  // COUNTDOWN
  const deadline = new Date();
  deadline.setDate(deadline.getDate() + 14);
  setInterval(()=>{
    const diff = deadline - new Date();
    const el = document.getElementById("countdown");
    if(el){
      el.textContent = `Application closes in ${Math.floor(diff/86400000)} days`;
    }
  },60000);

  // MODAL
  const modal = document.getElementById("applyModal");

  document.querySelectorAll(".openApply").forEach(btn=>{
    btn.onclick = e=>{
      e.preventDefault();
      modal.style.display = "block";
    }
  });

  document.querySelector(".close").onclick = ()=> modal.style.display="none";

  window.onclick = e=>{
    if(e.target === modal) modal.style.display="none";
  }

  // SUBMIT
  document.getElementById("applyForm").onsubmit = e=>{
    e.preventDefault();

    // Save to localStorage (for admin)
    const data = {
      name: e.target[0].value,
      email: e.target[1].value,
      phone: e.target[2].value,
      tier: e.target[3].value,
      reason: e.target[4].value,
      date: new Date().toLocaleString()
    };

    let list = JSON.parse(localStorage.getItem("applications") || "[]");
    list.push(data);
    localStorage.setItem("applications", JSON.stringify(list));

    // Replace form with success message
    e.target.innerHTML = `
      <h3>✅ Application Submitted Successfully!</h3>
      <p>Our team will contact you shortly.</p>
      <a href="https://wa.me/234XXXXXXXXXX" target="_blank" class="btn" style="margin-top:20px;">
        💬 Contact Us on WhatsApp
      </a>
    `;
  };

}
