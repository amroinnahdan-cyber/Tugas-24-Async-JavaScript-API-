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
