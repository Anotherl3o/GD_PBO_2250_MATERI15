
class SaldoTidakCukupError extends Error {
    constructor(message) {
        super(message);
        this.name = "SaldoTidakCukupError";
    }
}

function prosesPenarikan(npm, kelas, saldo, nominalTarik) {
    try {
        // Validasi pemrograman defensif
        if (
            typeof saldo !== "number" ||
            typeof nominalTarik !== "number" ||
            nominalTarik <= 0
        ) {
            throw new Error(
                "Nominal penarikan harus berupa angka positif!"
            );
        }

        // Validasi saldo
        if (nominalTarik > saldo) {
            throw new SaldoTidakCukupError(
                "Saldo tidak mencukupi untuk penarikan!"
            );
        }

        const sisaSaldo = saldo - nominalTarik;

        console.log(
            `[Kelas ${kelas} - ${npm}] Penarikan Rp ${nominalTarik} berhasil! Sisa saldo: Rp ${sisaSaldo}`
        );

    } catch (error) {
        if (error instanceof SaldoTidakCukupError) {
            console.log(
                `[Kelas ${kelas} - ${npm}] [CUSTOM ERROR] ${error.name}: ${error.message}`
            );
        } else {
            console.log(
                `[Kelas ${kelas} - ${npm}] [VALIDASI GAGAL] ${error.message}`
            );
        }
    }
}

// Pengujian tiga skenario
prosesPenarikan("231712250", "C", 500000, 0);

prosesPenarikan("231712250", "C", 500000, 750000);

prosesPenarikan("231712250", "C", 500000, 200000);
