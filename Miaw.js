async function getUser() {
    try {
        // 1. Simpan hasil fetch ke variabel 'response'
        const response = await fetch("https://jsonplaceholder.typicode.com/users");

        // 2. Cek apakah responnya sukses
        if (!response.ok) {
            throw new Error("Network response was not ok");
        }

        // 3. Ubah menjadi JSON dan simpan ke variabel 'data'
        const data = await response.json(); 

        // 4. Lakukan loop pada variabel 'data'
        data.forEach(user => {
            console.log(user.name);
        });

    } catch (error) {
        // Menangani error jika fetch gagal atau ada masalah network
        console.error("Terjadi kesalahan:", error);
    }
}

// Jangan lupa panggil fungsinya
getUser();


//Soal 2
async function getUserid(id) {
    try {
        // Gunakan backtick (`) dan ${id} agar dinamis
        const response = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
        
        if (!response.ok) {
            // Jika ID tidak ada (misal id: 99), dia akan masuk ke sini
            console.log("User tidak ditemukan");
            return;
        }

        const hasil = await response.json();
        
        // Menampilkan Nama dan Email sesuai tugas
        console.log(`Nama: ${hasil.name}`);
        console.log(`Email: ${hasil.email}`);
        
    } catch (error) {
        console.error("Terjadi kesalahan jaringan:", error);
    }
}

getUserid(2);

