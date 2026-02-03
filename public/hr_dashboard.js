
// // hr_dashboard.js

// let allActivities = [];

// function fetchAllAttendance() {
//   const loader = document.getElementById('loader');
//   loader.style.display = 'block';

//   fetch('/getAllAttendance')
//     .then(res => res.json())
//     .then(data => {
//       loader.style.display = 'none';

//       if (data.success) {
//         const tableBody = document.getElementById('attendanceTableBody');
//         const activityLog = document.getElementById('activityLog');
//         let present = 0, late = 0, absent = 0, leaves = 0;

//         tableBody.innerHTML = '';
//         activityLog.innerHTML = '';
//         allActivities = [];

//         data.attendance.forEach(record => {
//           const hour = parseInt(record.time.split(':')[0]);
//           let statusButton = '';

//           if (record.status === 'Absent') {
//             statusButton = `<button class="btn btn-danger btn-sm" disabled>Absent</button>`;
//             absent++;
//           } else if (hour <= 9) {
//             statusButton = `<button class="btn btn-success btn-sm" disabled>Present</button>`;
//             present++;
//           } else {
//             statusButton = `<button class="btn btn-warning btn-sm" disabled>Late</button>`;
//             late++;
//           }

//           if (record.leave_request) leaves++;

//           const row = `<tr>
//             <td>${record.employee_id}</td>
//             <td>${record.username}</td>
//             <td>${record.date}</td>
//             <td>${record.time}</td>
//             <td>${statusButton}</td>
//           </tr>`;
//           tableBody.innerHTML += row;

//           const log = `<li class="list-group-item">${record.username} logged at ${record.time} on ${record.date}</li>`;
//           allActivities.push(log);
//         });

//         document.getElementById('presentCount').innerText = present;
//         document.getElementById('lateCount').innerText = late;
//         document.getElementById('absentCount').innerText = absent;
//         document.getElementById('leaveCount').innerText = leaves;

//         displayRecentActivities();
//       } else {
//         console.warn("No attendance data received from backend.");
//         tableBody.innerHTML = '<tr><td colspan="5" class="text-center">No attendance records found</td></tr>';
//       }
//     })
//     .catch(err => {
//       loader.style.display = 'none';
//       console.error('Error loading attendance:', err);
//     });
// }

// function displayRecentActivities() {
//   const activityLog = document.getElementById('activityLog');
//   activityLog.innerHTML = '';
//   const recentActivities = allActivities.slice(-5).reverse();
//   recentActivities.forEach(activity => activityLog.innerHTML += activity);
// }

// // ApexCharts Attendance Line Chart
// const chartOptions = {
//   series: [{ name: 'Attendance', data: [95, 90, 85, 80, 70, 95, 100] }],
//   chart: { height: 280, type: 'line' },
//   xaxis: { categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] }
// };
// const chart = new ApexCharts(document.querySelector("#attendanceChart"), chartOptions);
// chart.render();

// // Run after DOM is ready
// window.addEventListener("DOMContentLoaded", () => {
//   fetchAllAttendance();

//   document.getElementById('logoutBtn').addEventListener('click', () => {
//     if (confirm('Are you sure you want to logout?')) {
//       window.location.href = '/logout';
//     }
//   });

//   document.getElementById('showAllBtn').addEventListener('click', () => {
//     const activityLog = document.getElementById('activityLog');
//     activityLog.innerHTML = '';
//     allActivities.reverse().forEach(activity => activityLog.innerHTML += activity);
//   });

//   document.getElementById('searchInput').addEventListener('input', function () {
//     const searchText = this.value.toLowerCase();
//     const rows = document.querySelectorAll('#attendanceTableBody tr');
//     rows.forEach(row => {
//       const name = row.children[1].innerText.toLowerCase();
//       row.style.display = name.includes(searchText) ? '' : 'none';
//     });
//   });
// });




// Sidebar Toggle
document.getElementById('toggleSidebar').addEventListener('click', function () {
  document.getElementById('sidebar').classList.toggle('hide');
  document.querySelector('.main-content').classList.toggle('full');
});

// Dark/Light Mode
document.getElementById('themeToggle').addEventListener('click', function () {
  document.body.classList.toggle('dark-theme');
  const icon = this.querySelector('i');
  icon.classList.toggle('bi-moon');
  icon.classList.toggle('bi-sun');
});

// Cards Data
const cardsData = [
  { title: "Present Today", id: "presentCount", icon: "person-check-fill", color: "primary" },
  { title: "Late Comers", id: "lateCount", icon: "clock-fill", color: "warning" },
  { title: "Absent", id: "absentCount", icon: "person-x-fill", color: "danger" },
  { title: "Leave Requests", id: "leaveCount", icon: "envelope-paper-fill", color: "success" }
];

// Render Cards
const cardsSection = document.getElementById('cardsSection');
cardsData.forEach(card => {
  cardsSection.innerHTML += `
    <div class="col-md-3 mb-3">
      <div class="card card-hover shadow-sm">
        <div class="card-body d-flex justify-content-between align-items-center">
          <div>
            <h6>${card.title}</h6>
            <h3 id="${card.id}">--</h3>
          </div>
          <i class="bi bi-${card.icon} card-icon text-${card.color}"></i>
        </div>
      </div>
    </div>
  `;
});

let allActivities = [];

// Fetch Attendance
function fetchAllAttendance() {
  const loader = document.getElementById('loader');
  loader.style.display = 'block';

  fetch('/getAllAttendance')
    .then(res => res.json())
    .then(data => {
      loader.style.display = 'none';
      const tableBody = document.getElementById('attendanceTableBody');
      tableBody.innerHTML = '';
      allActivities = [];
      let present = 0, late = 0, absent = 0, leaves = 0;

      if (data.success) {
        data.attendance.forEach(record => {
          const hour = parseInt(record.time.split(':')[0]);
          let statusButton = '';

          if (record.status === 'Absent') {
            statusButton = `<span class="badge bg-danger">Absent</span>`;
            absent++;
          } else if (hour <= 9) {
            statusButton = `<span class="badge bg-success">Present</span>`;
            present++;
          } else {
            statusButton = `<span class="badge bg-warning text-dark">Late</span>`;
            late++;
          }

          if (record.leave_request) leaves++;

          tableBody.innerHTML += `
            <tr>
              <td>${record.employee_id}</td>
              <td>${record.username}</td>
              <td>${record.date}</td>
              <td>${record.time}</td>
              <td>${statusButton}</td>
            </tr>
          `;

          const log = `<li class="list-group-item">${record.username} logged at ${record.time} on ${record.date}</li>`;
          allActivities.push(log);
        });

        document.getElementById('presentCount').innerText = present;
        document.getElementById('lateCount').innerText = late;
        document.getElementById('absentCount').innerText = absent;
        document.getElementById('leaveCount').innerText = leaves;

        displayRecentActivities();
      } else {
        tableBody.innerHTML = `<tr><td colspan="5" class="text-center">No records found</td></tr>`;
      }
    })
    .catch(err => {
      loader.style.display = 'none';
      console.error('Error loading attendance:', err);
    });
}

// Show Recent Activities
function displayRecentActivities(showAll = false) {
  const activityLog = document.getElementById('activityLog');
  const activityCount = document.getElementById('activityCount');
  activityLog.innerHTML = '';

  const activities = showAll ? [...allActivities].reverse() : allActivities.slice(-5).reverse();
  activities.forEach(activity => {
    activityLog.innerHTML += activity;
  });

  activityCount.innerText = allActivities.length;
}

let isShowingAll = false;
document.getElementById('showAllBtn').addEventListener('click', () => {
  isShowingAll = !isShowingAll;
  displayRecentActivities(isShowingAll);
  document.getElementById('showAllBtn').innerText = isShowingAll ? "Show Less" : "Show All";
});

// Live Search
document.getElementById('searchInput').addEventListener('keyup', function () {
  const searchValue = this.value.toLowerCase();
  const rows = document.querySelectorAll('#attendanceTableBody tr');

  rows.forEach(row => {
    const text = row.innerText.toLowerCase();
    row.style.display = text.includes(searchValue) ? '' : 'none';
  });
});

// Chart
const chartOptions = {
  series: [{
    name: 'Attendance',
    data: [95, 88, 90, 85, 70, 92, 98]
  }],
  chart: {
    type: 'line',
    height: 250,
    toolbar: { show: false }
  },
  xaxis: {
    categories: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
  },
  colors: ['#00E396']
};

const chart = new ApexCharts(document.querySelector("#attendanceChart"), chartOptions);
chart.render();

// Fetch Data Initially
fetchAllAttendance();
