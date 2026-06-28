// Tombol mulai belajar

function scrollArtikel(){

    document
    .getElementById("artikel")
    .scrollIntoView({
        behavior:"smooth"
    });

}





// Simulasi Phishing

function cekPhishing(jawaban){


    let hasil = document.getElementById("hasilPhishing");


    if(jawaban === true){


        hasil.innerHTML =
        "✅ Benar! Pesan tersebut termasuk phishing karena mencoba meminta informasi pribadi melalui cara mencurigakan.";


        hasil.style.color="#00ff99";


    }else{


        hasil.innerHTML =
        "❌ Salah. Pesan tersebut memiliki tanda bahaya seperti meminta data pribadi atau mengarahkan ke link palsu.";


        hasil.style.color="#ff5555";

    }


}






// Sistem nilai kuis


let skor = 0;

let jumlahJawab = 0;




function jawaban(benar){


    let hasil =
    document.getElementById("hasilQuiz");



    jumlahJawab++;




    if(benar){


        skor++;


        hasil.innerHTML =
        "✅ Jawaban benar!<br><br>Skor sementara: "
        + skor +
        "/" +
        jumlahJawab;


        hasil.style.color="#00ff99";



    }else{


        hasil.innerHTML =
        "❌ Jawaban kurang tepat.<br><br>Skor sementara: "
        + skor +
        "/" +
        jumlahJawab;


        hasil.style.color="#ff5555";


    }



    if(jumlahJawab === 5){


        if(skor >= 4){


            hasil.innerHTML +=
            "<br><br>🏆 Hasil akhir: Sangat baik! Anda memahami keamanan informasi.";


        }else{


            hasil.innerHTML +=
            "<br><br>📖 Hasil akhir: Silakan pelajari kembali materi keamanan digital.";

        }


    }


}