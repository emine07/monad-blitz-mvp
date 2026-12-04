let provider = null;
let signer = null;
let userAddress = null;

async function connectWallet() {
  if (!window.ethereum) {
    alert("Lütfen tarayıcınıza MetaMask eklentisini kurun!");
    return null;
  }

  try {
    provider = new ethers.BrowserProvider(window.ethereum);
    await provider.send("eth_requestAccounts", []);
    signer = await provider.getSigner();
    userAddress = await signer.getAddress();

    const shortAddr = `${userAddress.slice(0, 6)}...${userAddress.slice(-4)}`;
    document.getElementById("wallet-address").textContent = shortAddr;
    document.getElementById("connect-btn").textContent = "Bağlandı";
    return signer;
  } catch (error) {
    console.error("Cüzdan bağlantı hatası:", error);
    return null;
  }
}
