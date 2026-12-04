// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract Voting {
    string public question;
    string[] public options;
    uint256[] public voteCounts;

    mapping(address => bool) public hasVoted;

    event Voted(address indexed voter, uint256 optionIndex);

    constructor(string memory _question, string[] memory _options) {
        question = _question;
        for (uint256 i = 0; i < _options.length; i++) {
            options.push(_options[i]);
            voteCounts.push(0);
        }
    }

    function vote(uint256 _optionIndex) public {
        require(!hasVoted[msg.sender], "Bu cuzdan daha once oy kullandi!");
        require(_optionIndex < options.length, "Gecersiz secenek!");

        hasVoted[msg.sender] = true;
        voteCounts[_optionIndex] += 1;

        emit Voted(msg.sender, _optionIndex);
    }

    function getResults() public view returns (uint256[] memory) {
        return voteCounts;
    }
}
