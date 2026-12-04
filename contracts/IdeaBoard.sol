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
    // Kullanıcının hangi fikre oy verdiğini tutar (ideaId => voter => bool)
    mapping(uint256 => mapping(address => bool)) public hasVoted;

    event IdeaAdded(uint256 indexed id, address indexed author, string title);
    event Voted(uint256 indexed id, address indexed voter);

    // Yeni fikir ekleme
    function addIdea(string memory _title, string memory _description) public {
        require(bytes(_title).length > 0, "Baslik bos olamaz");
        uint256 newId = ideas.length;
        ideas.push(Idea(newId, msg.sender, _title, _description, 0));
        emit IdeaAdded(newId, msg.sender, _title);
    }

    // Fikre oy verme
    function voteIdea(uint256 _id) public {
        require(_id < ideas.length, "Gecersiz fikir ID");
        require(!hasVoted[_id][msg.sender], "Bu fikre zaten oy verdiniz");

        hasVoted[_id][msg.sender] = true;
        ideas[_id].voteCount += 1;
        emit Voted(_id, msg.sender);
    }

    // Tüm fikirleri tek seferde okuma
    function getAllIdeas() public view returns (Idea[] memory) {
        return ideas;
    }
}
