    function loadInfo() {
        $.ajax({
            url: '/api/users',
            method: 'GET',
            success: function (resp) {
                console.log(resp)
                renderRows(resp);
            },
            error: function (err) {
                console.log(err)
            }
        })
    }
document.addEventListener("DOMContentLoaded", function () {
    loadInfo();
});
    function renderRows(data) {
        console.log("data", data);
        let rows = "";
        if (data == null) {
            rows = "<tr><tb>No se encontraron registros</tb></tr>"
        } else {
             data.forEach(r => {
                 rows += `<tr><td>${r.id}</td><td>${r.name}</td><td>${r.username}</td><td>${r.email}</td>
                 <td>
                    <button type="button" class="btn btn-warning">Edit</button>
                 </td>
                 <td>
                    <button type="button" class="btn btn-danger" onclick='confirmDelete(${JSON.stringify(r)})'>Delete</button>
                 </td>
                 </tr>`
            }
            );
        }

       document.querySelector("#tableUsers tbody").innerHTML = rows;

       // document.querySelector("#bodyUsers").innerHTML = rows;
    }

    function deleteUser(data) {
        $.ajax({
            url: '/api/users',
            method: 'DELETE',
            data: {
                user: data
            },
            success: function (resp) {
                loadInfo();
            },
            error: function (err) {
                alert("error: ", err);
            }
        })
    }
    function confirmDelete(data) {
        const result = confirm("Desear eliminar este registro");
        console.log(result)
        if (result) {
            deleteUser(data)
        } else {
            return;
        }
    }

    function saveUserAjax(data) {
        $.ajax({
            url: '/api/users',
            method: 'POST',
            data: data,
            success: function (resp) {
                console.log(resp)
                loadInfo();
            },
            error: function (err) {
                console.log(err)
            }
        })
    }
function saveUser() {
        if (!validateForm()) return;
        const user = {
            name: names.value.trim(),
            username: username.value.trim(),
            email: email.value.trim()
        }
        saveUserAjax(user);
    }

function validateForm() {

    const campos = ['names', 'username', 'email'];
    let valido = true;
    let emailOk = '';

    campos.forEach(id => {
        const input = document.getElementById(id);
        if (input.value.trim() === "") {
            valido = false;
        }
    });

    if (!valido) {
        alert("Todos los campos son obligatorios");
        return false;
    }

    emailOk = document.getElementById("email");
  
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!regex.test(emailOk.value.trim())) {
            alert("El email debe tener un formato correcto, example: wjom_02929@gmail.com");
            return false;
        }
        return true;
    }

