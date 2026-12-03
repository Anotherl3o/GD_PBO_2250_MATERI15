
function kirimDataServer(npm, kelas, isSuccess) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (isSuccess) {
                resolve(
                    `[Kelas ${kelas} - ${npm}] Data berhasil dikirim ke server!`
                );
            } else {
                reject(
                    new Error("Koneksi jaringan terputus!")
                );
            }
        }, 500);
    });
}

async function prosesSinkronisasi(npm, kelas, isSuccess) {
    try {
        const hasil = await kirimDataServer(
            npm,
            kelas,
            isSuccess
        );

        console.log(hasil);

    } catch (error) {
        console.log(
            `[Kelas ${kelas} - ${npm}] Log Developer: ${error.message}`
        );

        // Melempar ulang error asli
        throw error;

    } finally {
        console.log(
            `[Kelas ${kelas} - ${npm}] [FINALLY] Menutup koneksi soket dan merilis memori...`
        );
    }
}

async function jalankanAplikasi() {

    // Skenario gagal
    try {
        await prosesSinkronisasi(
            "231712250",
            "C",
            false
        );

    } catch (error) {
        console.log(
            `[Kelas C - 231712250] Global Handler menangkap re-throw: ${error.message}`
        );
    }

    // Skenario berhasil
    await prosesSinkronisasi(
        "231712250",
        "C",
        true
    );
}

// Menjalankan aplikasi
jalankanAplikasi();
