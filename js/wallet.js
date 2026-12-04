let provider = null;
let signer = null;
let userAddress = null;

async function connectWallet() {
  const statusEl = document.getElementById("status-msg");

  if (typeof window.ethereum === "undefined") {
    statusEl.textContent = "Hata: MetaMask algılanamadı! Sayfayı yenileyin veya eklentiyi kontrol edin.";
    return null;
  }

  try {
    statusEl.textContent = "MetaMask bağlantısı isteniyor...";
    const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
    userAddress = accounts[0];

    if (typeof ethers !== "undefined") {
      provider = new ethers.BrowserProvider(window.ethereum);
      signer = await provider.getSigner();
    }

    const shortAddr = `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
    document.getElementById("wallet-address").textContent = shortAddr;
    document.getElementById("connect-btn").textContent = "Bağlandı";
    statusEl.textContent = "Cüzdan başarıyla bağlandı!";
    return signer || userAddress;
  } catch (error) {
    console.error("Cüzdan bağlantı hatası:", error);
    statusEl.textContent = "Bağlantı hatası: " + (error.message || error);
    return null;
  }
}
