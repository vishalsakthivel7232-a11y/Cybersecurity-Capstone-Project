const sampleLogs = [
  {time:"2026-12-29 09:02:11",user:"a.lee",event:"LOGIN_SUCCESS",details:"Successful sign-in from approved office network",status:"Normal"},
  {time:"2026-12-29 09:07:34",user:"m.patel",event:"FILE_ACCESS",details:"Opened finance/quarterly-summary.pdf",status:"Normal"},
  {time:"2026-12-29 09:11:08",user:"j.smith",event:"LOGIN_FAILED",details:"Incorrect password; attempt 1",status:"Review"},
  {time:"2026-12-29 09:11:42",user:"j.smith",event:"LOGIN_FAILED",details:"Incorrect password; attempt 2",status:"Review"},
  {time:"2026-12-29 09:12:19",user:"j.smith",event:"LOGIN_FAILED",details:"Incorrect password; attempt 3",status:"Review"},
  {time:"2026-12-29 09:14:03",user:"svc-backup",event:"BACKUP_COMPLETE",details:"Scheduled backup completed successfully",status:"Normal"},
  {time:"2026-12-29 09:18:51",user:"unknown",event:"LOGIN_FAILED",details:"Sign-in rejected for unknown account",status:"Review"},
  {time:"2026-12-29 09:21:16",user:"r.khan",event:"PASSWORD_RESET",details:"Password reset completed using demo workflow",status:"Normal"},
  {time:"2026-12-29 09:26:40",user:"admin-demo",event:"PRIVILEGED_ACTION",details:"Administrative settings page accessed",status:"Review"},
  {time:"2026-12-29 09:31:02",user:"a.lee",event:"LOGOUT",details:"User session ended normally",status:"Normal"}
];

function analyzeLogs(logs) {
  const failedByUser = {};
  logs.forEach(log => {
    if (log.event === "LOGIN_FAILED") failedByUser[log.user] = (failedByUser[log.user] || 0) + 1;
  });
  const alerts = [];
  Object.entries(failedByUser).forEach(([user, count]) => {
    if (count >= 3) alerts.push({title:"Repeated failed sign-ins",message:`${user} has ${count} failed sign-in events in the sample dataset. Review the account activity.`});
  });
  logs.filter(log => log.user === "unknown").forEach(log => {
    alerts.push({title:"Unknown account sign-in attempt",message:`${log.time}: ${log.details}.`});
  });
  logs.filter(log => log.event === "PRIVILEGED_ACTION").forEach(log => {
    alerts.push({title:"Privileged action recorded",message:`${log.user} accessed an administrative area. Confirm this activity was expected.`});
  });
  return alerts;
}

function render() {
  const total = sampleLogs.length;
  const successful = sampleLogs.filter(x => x.event === "LOGIN_SUCCESS").length;
  const failed = sampleLogs.filter(x => x.event === "LOGIN_FAILED").length;
  const alerts = analyzeLogs(sampleLogs);
  document.getElementById("totalLogs").textContent = total;
  document.getElementById("successLogs").textContent = successful;
  document.getElementById("failedLogs").textContent = failed;
  document.getElementById("flaggedLogs").textContent = alerts.length;
  document.getElementById("alertCount").textContent = `${alerts.length} alerts`;

  const alertList = document.getElementById("alertList");
  alertList.innerHTML = alerts.length ? alerts.map(a => `<div class="alert-item"><span class="alert-icon">!</span><div><strong>${escapeHtml(a.title)}</strong><p>${escapeHtml(a.message)}</p></div></div>`).join("") : '<p class="empty-state">No alert indicators found.</p>';

  const categories = {};
  sampleLogs.forEach(log => categories[log.event] = (categories[log.event] || 0) + 1);
  const max = Math.max(...Object.values(categories), 1);
  document.getElementById("categoryChart").innerHTML = Object.entries(categories).map(([name,count]) =>
    `<div class="bar-row"><span>${escapeHtml(name.replaceAll("_"," "))}</span><div class="bar-track"><div class="bar-fill" style="width:${count/max*100}%"></div></div><strong>${count}</strong></div>`
  ).join("");
  renderTable(sampleLogs);
}
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));
}
function renderTable(logs) {
  const body = document.getElementById("logTableBody");
  body.innerHTML = logs.map(log => {
    const statusClass = log.status.toLowerCase();
    return `<tr><td>${escapeHtml(log.time)}</td><td class="user-cell">${escapeHtml(log.user)}</td><td>${escapeHtml(log.event)}</td><td>${escapeHtml(log.details)}</td><td><span class="status ${statusClass}">${escapeHtml(log.status)}</span></td></tr>`;
  }).join("");
  document.getElementById("tableMessage").textContent = `${logs.length} record(s) shown · Fictional demonstration data`;
}
document.getElementById("searchInput").addEventListener("input", event => {
  const query = event.target.value.trim().toLowerCase();
  renderTable(sampleLogs.filter(log => Object.values(log).some(value => String(value).toLowerCase().includes(query))));
});
document.getElementById("refreshBtn").addEventListener("click", () => {
  document.getElementById("searchInput").value = "";
  render();
});
render();
