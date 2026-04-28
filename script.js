let dataAnggota = [
    { nama: "Ahmad", email: "ahmad@gmail.com", minat: "Web Development" },
    { nama: "Budi", email: "budi@gmail.com", minat: "Cyber Security" },
    { nama: "Siti", email: "siti@gmail.com", minat: "UI/UX Design" }
];

let tbody = document.querySelector("#tabelAnggota tbody");

dataAnggota.forEach(function(anggota) {
    let row = document.createElement("tr");

    row.innerHTML = `
        <td>${anggota.nama}</td>
        <td>${anggota.email}</td>
        <td>${anggota.minat}</td>
    `;

    tbody.appendChild(row);
});