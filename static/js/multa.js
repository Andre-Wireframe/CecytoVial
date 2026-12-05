async function get() {
    const request = await fetch("/api/multas", {
        method: "get",
        credentials: "include"
    });

    const data = await request.json();
    const status = await data.status;
    const multas = await data.data;

    if (!status) {
        Swal.fire({
            title: "Ha ocurrido un error",
            text: "El servidor presento un error intente de nuevo mas tarde",
            icon: "error"
        });
        return;
    }

    const table = document.getElementById("table");

    multas.forEach(e => {
        const fila = document.createElement("tr");

        fila.innerHTML = `
            <tr>
                <td>${e.motivo}</td>
                <td>$${e.precio}</td>
                <td>${e.placa}</td>
                <td>${e.fecha}</td>
                <td>${e.estatus ? "pagada" : "pendiente"}</td>
                <td>
                    <button onclick="make_action(${e.id}, 'del')" class="mul-button">Eliminar</button><br>
                    <button onclick="make_action(${e.id}, 'upd')" class="mul-button">Actualizar-Estatus</button>
                </td>
            </tr>
        `;

        table.appendChild(fila);
    });
}

async function send() {
    const motivo = document.getElementById("motivo").value;
    const precio = document.getElementById("precio").value;
    const placa = document.getElementById("placa").value;
    const fecha = document.getElementById("fecha").value;

    if (!motivo || !precio || !placa || !fecha) {
        Swal.fire({
            title: "Campos vacíos",
            text: "Rellene todos los campos para continuar",
            icon: "error"
        });
        return;
    }

    Swal.fire({
        title: 'Cargando...',
        text: 'Realizando petición',
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    const request = await fetch("/api/post-multa", {
        method:"post",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            "data":{
                "motivo":motivo,
                "precio":precio,
                "placa":placa,
                "fecha":fecha
            }
        }),
        credentials: "include"
    });

    const data = await request.json();
    const status = data.status;

    if (!status) {
        Swal.fire({
            title: "Ha ocurrido un error",
            text: "El servidor presento un error intente de nuevo mas tarde",
            icon: "error"
        });
        return;
    }

    await Swal.fire({
        title: "Agregado con exito",
        text: "La multa ha sido agregada con exito",
        icon: "success"
    });

    location.reload();
}

async function make_action(id, action) {
    if (action === "del") {
        const quest = await Swal.fire({
            title: "Seguro que deseas eliminar",
            text: "Se eliminara para siempre, mucho tiempo",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Si, continuar",
            cancelButtonText: "Cancelar"
        });

        if (!quest.isConfirmed) {
            return;
        }
    }

    Swal.fire({
        title: 'Cargando...',
        text: 'Realizando petición',
        allowOutsideClick: false,
        allowEscapeKey: false,
        didOpen: () => {
            Swal.showLoading();
        }
    });

    const request = await fetch(`/api/${action}-multa`, {
        method:"post",
        headers:{"Content-Type":"application/json"},
        body: JSON.stringify({
            "id":id
        }),
        credentials: "include"
    });

    const data = await request.json();
    const status = data.status;

    if (!status) {
        Swal.fire({
            title: "Ha ocurrido un error",
            text: "El servidor presento un error intente de nuevo mas tarde",
            icon: "error"
        });
        return;
    }

    await Swal.fire({
        title: `${ action === "del" ? "Eliminada" : "Actualizada" } con exito`,
        text: `La multa ha sido ${ action === "del" ? "eliminada" : "actualizada" } con exito`,
        icon: "success"
    });

    location.reload();
}

get();