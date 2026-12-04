// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract IdeaBoard {
    struct Idea {
        uint256 id;
        address author;
        string title;
        string description;
        uint256 voteCount;
    }

    Idea[] public ideas;
    // Aynı cüzdanın aynı fikre ikinci kez oy vermesini engeller
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    // Bot (Sybil) koruması için mikro ücret ve opsiyonel Whitelist
    address public owner;
    uint256 public voteFee = 0.001 ether;
    bool public whitelistEnabled = false;
    mapping(address => bool) public isWhitelisted;

    event IdeaAdded(uint256 indexed id, address indexed author, string title);
    event Voted(uint256 indexed id, address indexed voter);

    constructor() {
        owner = msg.sender;
        isWhitelisted[msg.sender] = true;
    }

    function addToWhitelist(address _user) public {
        require(msg.sender == owner, "Sadece kontrat sahibi ekleyebilir");
        isWhitelisted[_user] = true;
    }

    function toggleWhitelist() public {
        require(msg.sender == owner, "Sadece kontrat sahibi degistirebilir");
        whitelistEnabled = !whitelistEnabled;
    }

    // Yeni fikir ekleme
    function addIdea(string memory _title, string memory _description) public {
        require(bytes(_title).length > 0, "Baslik bos olamaz");
        uint256 newId = ideas.length;
        ideas.push(Idea(newId, msg.sender, _title, _description, 0));
        emit IdeaAdded(newId, msg.sender, _title);
    }

    // Fikre oy verme (Çift oy engeli + mikro ücret + Whitelist kontrolü)
    function voteIdea(uint256 _id) public payable {
        require(_id < ideas.length, "Gecersiz fikir ID");
        require(!hasVoted[_id][msg.sender], "Bu fikre zaten oy verdiniz");
        require(msg.value >= voteFee, "Bot korumasi: 0.001 MON oy ucreti gerekli");

        if (whitelistEnabled) {
            require(isWhitelisted[msg.sender], "Sadece Whitelist onayli cuzdanlar oy verebilir");
        }

        hasVoted[_id][msg.sender] = true;
        ideas[_id].voteCount += 1;
        emit Voted(_id, msg.sender);
    }

    // Tüm fikirleri tek seferde okuma
    function getAllIdeas() public view returns (Idea[] memory) {
        return ideas;
    }
}
