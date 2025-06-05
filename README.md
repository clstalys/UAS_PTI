# UAS_PTI Ucup Menjelajah Nusantara

Group 3 members' name:
1. Lysia Callysta Dharmawan (NIM: 00000124423)
2. Jessica Clairine (NIM: 00000121971)
3. Caroline Sandra Chen (NIM: 00000126916)

Mengenai Game: Ucup Menjelajah Nusantara  
Sebuah game eksplorasi berbasis ReactJS yang interaktif di mana pemain dapat menjelajahi 5 lokasi, dimana di tiap lokasinya aka nada beberapa area yang bisa dijelajahi dan melakukan berbagai aktivitas sehingga mengharuskan pemain agar mampu menjaga status karakter mereka tetap seimbang selama permainan berlangsung.

Gameplay Rules:

♡ Dasar Permainan
  
  1.	Pemain memilih avatar yang sudah disediakan sebagai karakternya, kemudian memasukkan nama
  2.	Pemain mengendalikan karakter lewat tombol panah di layer atau tombol panah pada keyboard agar dapat menjelajahi berbagai lokasi; diantaranya adalah Rumah, Pantai, Gunung, Kuil, Danau. 
  3.	Setiap lokasi terbagi menjadi beberapa area yang bisa dikunjungi untuk melakukan berbagai aktivitas unik yang memengaruhi status karakter.
  4.	Setiap aktivitas memerlukan waktu yang berbeda-beda dan akan ditunjukkan lewat animasi simple; namun permainan juga memiliki function Fast Forward agar karakter mampu menyelesaikan aktivitas dengan instan.
  5. Karakter memiliki 6 status utama:
        o	Kenyang  
        o	Energi  
        o	Bahagia  
        o	Kebersihan  
        o	Uang
        o	Item/Penyimpanan 
    Pemain harus mampu mengatur Kenyang, Energi, Kebersihan, Bahagia dan Uang selama perjalanan dan mengumpulkan atau menggunakan item yang ada.
  7.  Permainan ini mensimulasikan waktu dunia nyata yang dipercepat, yakni 1 detik dalam kehidupan nyata = 1 menit dalam game. Waktu game dimulai adalah jam 06:00 pagi pada hari Senin.
  8.  Item adalah barang yang dapat dikumpulkan dan disimpan oleh pemain lewat aktivitas seperti membeli tiket, mengumpulkan flora, dan menggambar. 
  9.  Setiap harinya, akan ada evaluasi untuk final score yang dihitung berdasarkan :
      o	Status bar 
      o	Banyaknya item yang dikoleksi (total ada ..)
      o	Banyaknya tempat yang dijelajahi (total ada ..)
      o	Banyaknya aktivitas yang dijalankan (total ada ..)
    Pada hari tersebut. Halaman final score akan muncul selama 30 detik saat pergantian hari/pukul 00.00. Perhitungan final score berdasarkan total 100 poin (100 poin-> 30 poin item, 20 tempat, 20 poin aktivitas, 30 poin status bar) dengan rincian: 
      	Status Bar:
      	Item: 
      	Tempat:
      	Aktivitas: 


♡ Status Pemain
  
  1.	Setiap status memiliki progress bar yang berkurang seiring waktu dan dapat dipulihkan melalui aktivitas tertentu.
  2.	Status (kecuali Uang dan Item) awal pemain dimulai dari 50% dan akan berkurang seiring berjalannya waktu.
  3.	Karakter akan memulai permainan dengan nominal uang Rp150.000,-. 
  4.	Sejak awal, karakter sudah memiliki beberapa item default yaitu riasan, buku, bracelet, kamera, kaca pembesar, sikat gigi dan pensil 
  5.	Jika salah satu status mencapai 0 (kecuali Uang dan Item), pemain akan mengalami Game Over serta memberikan pilihan untuk pemain dapat memainkan game Kembali dari awal. 
  6.	Beberapa item harus dimiliki untuk melakukan aktivitas seperti membeli tiket hotel dan berenang.
  7.	Setiap beberapa waktu, akan ada cuaca buruk yang menyebabkan energi berkurang lebih cepat (energi berkurang 10 poin dalam kurun waktu  5 detik)

♡ Rincian Lokasi & Aktivitas

   o	Rumah

  1. Kamar Tidur                
      - Tidur     : + 20 Energi, 10 Detik
      - "Me Time" : + 5 Bahagia, 5 Detik
  2. Ruang Tamu
      - Nonton     : + 5 Bahagia, 5 Detik
      - Main Game  : + 10 Bahagia, - 5 Energi, 5 Detik
      - Olahraga   : - 10 Energi, - 10 Kebersihan, - 5 Kenyang, 5 Detik
  3. Kamar Mandi
      - Mandi     : + 15 Kebersihan, 5 Detik
      - Dandan    : + 5 Kebersihan, 5 Detik
      - Sikat Gigi: + 5 Kebersihan, 5 Detik
  4. Dapur
      - Masak       : - 5 Energi, 5 Detik
      - Makan Bento : + 15 Kenyang, 5 Detik
      - Beres-beres : + 10 Kebersihan, - 5 Energi, 5 Detik

   o	Pantai

 1. Vending Machine               
      - Beli Minuman   : + 3 Kenyang, - Rp3.000, 3 Detik
      - Beli Makanan   : + 5 Kenyang, - Rp5.000, 5 Detik
  2. Area Pasir
      - Main Pasir  : + 10 Bahagia, - 10 Kebersihan, 5 Detik, ITEM sand-castle
      - Berjemur    : + 10 Energi, - 5 Kebersihan, 5 Detik
      - Berwisata   : + 10 Bahagia, 5 Detik
  3.Area Laut
      - Berenang  : - 10 Kebersihan, - 20 Energi, + 10 Bahagia, - Rp15.000 (ITEM swimsuit)
  4. Hotel
      - Beli Tiket Hotel : - Rp50.000 (ITEM tiket hotel)
      - Mandi            : + 15 Kebersihan, 5 Detik
      - Tidur            : + 20 Energi, 10 Detik

   o	Gunung

  1. Area Puncak
      - Menikmati Alam : + 10 Bahagia, 5 Detik
      - Meditasi       : + 5 Bahagia, + 15 Energi, 5 Detik
  2. Area Pendakian
      - Camping        : + 10 Bahagia, - 10 Kebersihan, - Rp25.000, 10 Detik
      - Panjat Gunung  : - 20 Energi, - 10 Kebersihan, 10 Detik
      - Kumpul Flora   : + 5 Bahagia, - 10 Kebersihan, - 5 Energi, 5 Detik, ITEM semanggi
    
   o	Kuil

  1. Halaman Depan               
      - Membersihkan Kuil   : + 10 Kebersihan, + Rp10.000, 5 Detik
      - Membunyikan Bel     : - 2 Energi, 2 Detik
  2. Taman
      - Gambar Pemandangan  : + 5 Bahagia, 5 Detik, ITEM lukisan
  3. Ruang Utama
      - Berdoa  : + 5 Energi, + 10 Bahagia, 5 Detik
        
   o	Danau 
   
  1. Dermaga               
      - Naik Perahu        : + 10 Bahagia, - 5 Kebersihan, - Rp10.000 ,5 Detik
      - Main bersama Bebek : + 10 Bahagia, - 5 Kebersihan, - Rp10.000 ,5 Detik
  2. Tepi Danau
      - Foto     : + 3 Bahagia, 3 Detik
      - Kumpul Flora  : + 5 Bahagia, - 10 Kebersihan, - 5 Energi, 5 Detik, ITEM mawar
      - Piknik   : + 10 Bahagia, + 10 Kenyang, - 10 Kebersihan, - Rp25.000, 10 Detik
  3. Kabin
      - Tidur     : + 20 Energi, 10 Detik
      - Baca Buku : + 10 Energi, - 5 Kenyang, 5 Detik
     
♡ Sistem Status & Uang

   1. Setiap status dapat berkurang secara default dengan rincian:
        o	Kenyang: Berkurang 1 poin setiap 5 menit waktu game (5 detik di dunia nyata).
        o	Energi: Berkurang 1 poin setiap 15 menit waktu game (15 detik di dunia nyata).
        o	Kebersihan: Berkurang 1 poin setiap 30 menit waktu game (30 detik di dunia nyata). 
        o	Bahagia: Berkurang 1 poin jika status lain (kenyang, energi dan kebersihan) rendah/kurang dari 20%.
    2. Uang diperlukan untuk membeli makanan dan barang. Bisa diperoleh dari aktivitas seperti membantu membersihkan kuil. Jika uang habis, pemain harus bekerja sebelum bisa melakukan aktivitas berbayar.
    3. Rincian hubungan aktivitas dan status bar, uang dan item dapat dilihat di bagian Rincian Lokasi & Aktivitas.

♡ Sistem Item/Penyimpanan

  1. Item yang sudah sejak awal dimiliki karakter dapat langsung digunakan untuk melakukan berbagai aktivitas yang tersedia. Item yang sudah dimiliki oleh karakter sejak awal adalah:
    - Pensil, digunakan untuk aktivitas Menggambar Pemandangan di Taman Kuil
    - Buku, digunakan untuk aktivitas Membaca di Kabin Danau
    - Kosmetik, digunakan untuk aktivitas Dandan di Kamar Mandi Rumah
    - Bracelet, digunakan untuk aktivitas Berdoa di Ruang Utama Kuil
    - Kamera, digunakan untuk aktivitas Foto di Tepi Danau
    - Kaca Pembesar, digunakan untuk aktivitas Mengumpulkan Flora di Tepi Danau dan di Area Pendakian Gunung
    - Pasta Gigi, digunakan untuk aktivitas Sikat Gigi di Kamar Mandi Rumah 
  2. Namun jika ada item belum dimiliki oleh karakter, karakter perlu melakukan beberapa aktivitas terlebih dahulu untuk mendapat item tersebut. Barulah kemudian karakter bisa melakukan aktivitas lainnya. Beberapa aktivitas dengan item sebagai syarat adalah :
  v  Berenang     	: Item Baju Renang (Harga Rp15.000,-)
  v  Hotel             	: Agar bisa masuk hotel, perlu tiket seharga Rp50.000 (cukup dibeli sekali)
  3. terdapat aktivitas yang bertujuan untuk mengumpulkan item yaitu aktivitas mengumpulkan flora yang hanya bisa diklaim sekali di area yang tersedia selama permainan, aktivitas memasak yang menghasilkan item Bento dan aktivitas menggambar pemandangan yang juga hanya bisa dilakukan sekali untuk menghasilkan item lukisan.
  

