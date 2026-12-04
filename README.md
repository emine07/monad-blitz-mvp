# Monad Blitz Antalya - Idea Board MVP
Monad Testnet uzerinde calisan merkeziyetsiz fikir panosu projesi.
🚀 Yeni bir proje, yeni bir deneyim!

**Monad Blitz Antalya** hackathon süreci kapsamında geliştirdiğim **Monad Idea Board** (Merkeziyetsiz Fikir Panosu) adlı Web3 projemin ilk sürümünü hazırladım.

🎯 **Projenin amacı:**
Toplulukların, öğrenci kulüplerinin ve etkinlik katılımcılarının fikirlerini merkezi bir sunucuya bağlı kalmadan, şeffaf ve değiştirilemez bir şekilde blockchain üzerinde paylaşabilmesini ve her cüzdanın yalnızca bir kez oy kullanabildiği güvenilir bir oylama ortamı sunmayı amaçlar.

⚡ **Neden Monad?**
Monad'ın yüksek işlem kapasitesi (TPS) ve paralel yürütme (parallel execution) mimarisi sayesinde çok sayıda kullanıcının aynı anda fikir ekleyip oy kullandığı anlık etkileşimlerde bile düşük maliyetli ve gecikmesiz bir kullanıcı deneyimi sağlar.

🛠️ **Kullandığım teknolojiler:**
* **Frontend:** HTML5, CSS3, Vanilla JavaScript
* **Web3 & Blockchain Bağlantısı:** Ethers.js v6, MetaMask
* **Smart Contract:** Solidity (^0.8.20)
* **Geliştirme & Test Araçları:** Remix IDE, VS Code, Git & GitHub
* **Ağ:** Monad Testnet

📂 **Proje Klasör Yapısı:**
```text
monad-blitz-mvp/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   ├── app.js
│   ├── wallet.js
│   └── contract.js
└── contracts/
    ├── Voting.sol
    └── IdeaBoard.sol
```

⚙️ **Kurulum ve Çalıştırma:**
1. Repoyu bilgisayarınıza klonlayın:
   ```bash
   git clone https://github.com
   ```
2. Tarayıcınızda **MetaMask** eklentisinin kurulu olduğundan ve **Monad Testnet** ağının tanımlı olduğundan emin olun.
3. `contracts/IdeaBoard.sol` kontratını Remix IDE üzerinden Monad Testnet'e deploy edin ve oluşan kontrat adresini `js/contract.js` içindeki `CONTRACT_ADDRESS` alanına yapıştırın.
4. `index.html` dosyasını VS Code **Live Server** (`http://localhost:5500`) üzerinden başlatın.

💡 **Bu süreçte neler öğrendim?**
* Solidity ile akıllı kontrat yazmayı, `mapping` ve `require` kullanarak çift oy kullanımını engellemeyi öğrendim.
* Remix IDE üzerinde kontrat derleme, sanal ortamda test etme ve ağa deploy etme adımlarını uyguladım.
* Vanilla JavaScript ve **Ethers.js v6** kullanarak MetaMask cüzdan bağlantısı kurmayı ve frontend ile blockchain arasında veri alışverişi yapmayı deneyimledim.

🔮 **Gelecekte Yapılacak Geliştirmeler:**
* Fikirleri kategorilere göre filtreleme ve popülerliğe göre sıralama
* İşlem durumları için gelişmiş yükleniyor (loading) ve bildirim (toast) arayüzü
* Proje ekran görüntüleri ve canlı demo bağlantısının eklenmesi

🔗 **Projeyi görüntülemek için:**
* **GitHub:** https://github.com
* **Smart Contract Adresi (Monad Testnet):** `[YARIN_DEPLOY_SONRASI_EKLENECEK]`

Bu projede çalışmak, Web3 ve akıllı kontrat geliştirme mantığını pratiğe dökmek için harika bir deneyim oldu. Öğrenmeye ve yeni projeler geliştirmeye devam ediyorum!

#Web3 #Blockchain #Monad #Solidity #JavaScript #EthersJS #YazılımGeliştirme #GitHub
