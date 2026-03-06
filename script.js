
function agecalc() {
    const dateInput = document.getElementById("dateInput").value;
    const display = document.getElementById('outver');
    let html = '';
    
    const birthday = new Date(dateInput + "T12:00:00");
    const Today = new Date();

    let Years = Today.getFullYear() - birthday.getFullYear();
    let Months = Today.getMonth() - birthday.getMonth();
    let Days = Today.getDate() - birthday.getDate();

    if (Days < 0) {
        const lastMonth = new Date(Today.getFullYear(), Today.getMonth(), 0);
        Days += lastMonth.getDate();
        Months--;
    }
    if (Months < 0) {
        Years--;
        Months += 12;
    }

    html += `
      <div>
          <span>
            ${birthday.toDateString()}
          </span>
          <span>
            ${Years}
          </span>
          Years
          <span>
            ${Months}
          </span>
          Months
          <span>
            ${Days}
          </span>
          Days
      </div>
    `;
    display.innerHTML = html;
}


