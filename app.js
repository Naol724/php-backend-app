const API = "http://localhost:8888/php-backend-app/api";

function loadUsers() {
  fetch(API + "/get_users.php")
    .then(res => res.json())
    .then(data => {
      let rows = "";
      data.forEach(u => {
        rows += `
          <tr>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>
              <button onclick="deleteUser(${u.id})">Delete</button>
              <button onclick="editUser(${u.id}, '${u.name}', '${u.email}')">Edit</button>
            </td>
          </tr>
        `;
      });
      document.getElementById("usersTable").innerHTML = rows;
    });
}

loadUsers();

// Add user
function addUser() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  fetch(API + "/add_user.php", {
    method: "POST",
    body: JSON.stringify({ name, email })
  }).then(() => loadUsers());
}

// Delete user
function deleteUser(id) {
  fetch(API + "/delete_user.php", {
    method: "POST",
    body: JSON.stringify({ id })
  }).then(() => loadUsers());
}

// Edit user (simple prompt)
function editUser(id, oldName, oldEmail) {
  const name = prompt("Enter new name:", oldName);
  const email = prompt("Enter new email:", oldEmail);

  fetch(API + "/update_user.php", {
    method: "POST",
    body: JSON.stringify({ id, name, email })
  }).then(() => loadUsers());
}
