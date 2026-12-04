const connectBtn = document.getElementById("connect-btn");
const ideaForm = document.getElementById("idea-form");
const ideasList = document.getElementById("ideas-list");
const statusMsg = document.getElementById("status-msg");

connectBtn.addEventListener("click", async () => {
  const connectedSigner = await connectWallet();
  if (connectedSigner) {
    await loadIdeas();
  }
});

ideaForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!signer) {
    alert("Önce MetaMask cüzdanınızı bağlayın!");
    return;
  }

  const title = document.getElementById("idea-title").value.trim();
  const desc = document.getElementById("idea-desc").value.trim();

  try {
    statusMsg.textContent = "İşlem MetaMask onayı bekliyor...";
    const contract = getContract(true);
    const tx = await contract.addIdea(title, desc);

    statusMsg.textContent = "İşlem Monad ağına gönderildi, onay bekleniyor...";
    await tx.wait();

    statusMsg.textContent = "Fikir başarıyla zincire eklendi!";
    ideaForm.reset();
    await loadIdeas();
  } catch (err) {
    console.error(err);
    statusMsg.textContent = "Hata: " + (err.reason || err.message);
  }
});

async function loadIdeas() {
  if (CONTRACT_ADDRESS === "BURAYA_KONTRAT_ADRESI_GELECEK") {
    ideasList.innerHTML = "<p>Kontrat henüz deploy edilmedi.</p>";
    return;
  }

  try {
    const contract = getContract(false);
    const ideas = await contract.getAllIdeas();

    if (ideas.length === 0) {
      ideasList.innerHTML = "<p>Henüz hiç fikir eklenmemiş. İlk fikri sen ekle!</p>";
      return;
    }

    ideasList.innerHTML = "";
    ideas.forEach((idea) => {
      const item = document.createElement("div");
      item.className = "idea-item";
      item.innerHTML = `
        <div>
          <h3>${idea.title}</h3>
          <p>${idea.description}</p>
          <span class="meta">Yazar: ${idea.author.slice(0, 6)}...${idea.author.slice(-4)}</span>
        </div>
        <button onclick="handleVote(${idea.id})">▲ Oy Ver (${idea.voteCount})</button>
      `;
      ideasList.appendChild(item);
    });
  } catch (err) {
    console.error("Fikirler yüklenemedi:", err);
  }
}

async function handleVote(id) {
  if (!signer) {
    alert("Oy vermek için cüzdan bağlayın!");
    return;
  }

  try {
    statusMsg.textContent = "Oy işlemi (0.001 MON) onaylanıyor...";
    const contract = getContract(true);
    const tx = await contract.voteIdea(id, { value: ethers.parseEther("0.001") });
    await tx.wait();
    statusMsg.textContent = "Oyunuz kaydedildi!";
    await loadIdeas();
  } catch (err) {
    statusMsg.textContent = "Oy verilemedi: " + (err.reason || "Daha önce oy vermiş olabilirsiniz.");
  }
}
