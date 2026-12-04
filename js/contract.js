// YARIN DEPLOY ETTİKTEN SONRA ADRESİ BURAYA YAPIŞTIR:
const CONTRACT_ADDRESS = "BURAYA_KONTRAT_ADRESI_GELECEK";

const CONTRACT_ABI = [
  "function addIdea(string _title, string _description) public",
  "function voteIdea(uint256 _id) public payable",
  "function getAllIdeas() public view returns (tuple(uint256 id, address author, string title, string description, uint256 voteCount)[])"
];

function getContract(useSigner = false) {
  const runner = useSigner ? signer : provider;
  return new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, runner);
}
