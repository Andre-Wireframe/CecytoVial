async function check_user() {
    const request = await fetch("/api/user-status", {
        method: "get",
        credentials: "include"
    });

    const data = await request.json();

    if (!data.status) {
        return;
    }

    const a = document.getElementById("admin-a");
    a.style.display = "inline";
}

check_user();