async function send_quest() {
    const form = document.getElementById("form");
    const data = new FormData(form);

    let array1 = [];

    data.forEach((v, c) => {
        array1.push(v);
    })

    if (array1.length < 6) {
        Swal.fire({
            title: "Campos vacios",
            text: "Rellene todos los campos",
            icon: "error"
        });
        return;
    }

    const request = await fetch("http://localhost:3001/cuest", {
        method: "post",
        headers: {"Content-Type":"application/json"},
        body: JSON.stringify({
            "array":array1
        })
    });

    const data_req = await request.json();
    const status = data_req.status;
    const points = data_req.points; 

    if (status) {
        Swal.fire({
            title: "Completado con exito",
            text: `Puntaje obtenido ${points}/6`,
            icon: "success"
        });
    }
}