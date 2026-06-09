// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract SalaryStream is ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable usdc;

    struct Stream {
        address sender;
        address recipient;
        uint256 deposit;
        uint256 ratePerSecond; // USDC base units per second (6 decimals)
        uint256 startTime;
        uint256 stopTime;
        uint256 withdrawn;
        bool isActive;
    }

    uint256 public nextStreamId;
    mapping(uint256 => Stream) public streams;
    mapping(address => uint256[]) private senderStreamIds;
    mapping(address => uint256[]) private recipientStreamIds;

    event StreamCreated(
        uint256 indexed streamId,
        address indexed sender,
        address indexed recipient,
        uint256 deposit,
        uint256 ratePerSecond,
        uint256 startTime,
        uint256 stopTime
    );

    event Withdrawal(
        uint256 indexed streamId,
        address indexed recipient,
        uint256 amount
    );

    event StreamCancelled(
        uint256 indexed streamId,
        uint256 senderRefund,
        uint256 recipientPayment
    );

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    function createStream(
        address recipient,
        uint256 ratePerSecond,
        uint256 duration
    ) external nonReentrant returns (uint256 streamId) {
        require(recipient != address(0) && recipient != msg.sender, "Invalid recipient");
        require(ratePerSecond > 0 && duration > 0, "Invalid params");

        uint256 deposit = ratePerSecond * duration;
        usdc.safeTransferFrom(msg.sender, address(this), deposit);

        streamId = nextStreamId++;
        streams[streamId] = Stream({
            sender: msg.sender,
            recipient: recipient,
            deposit: deposit,
            ratePerSecond: ratePerSecond,
            startTime: block.timestamp,
            stopTime: block.timestamp + duration,
            withdrawn: 0,
            isActive: true
        });

        senderStreamIds[msg.sender].push(streamId);
        recipientStreamIds[recipient].push(streamId);

        emit StreamCreated(
            streamId,
            msg.sender,
            recipient,
            deposit,
            ratePerSecond,
            block.timestamp,
            block.timestamp + duration
        );
    }

    function balanceOf(uint256 streamId)
        public
        view
        returns (uint256 recipientBalance, uint256 senderBalance)
    {
        Stream memory s = streams[streamId];
        if (!s.isActive) return (0, 0);

        uint256 effectiveTime = block.timestamp >= s.stopTime ? s.stopTime : block.timestamp;
        uint256 elapsed = effectiveTime - s.startTime;
        uint256 earned = elapsed * s.ratePerSecond;

        recipientBalance = earned > s.withdrawn ? earned - s.withdrawn : 0;
        senderBalance = s.deposit - s.withdrawn - recipientBalance;
    }

    function withdraw(uint256 streamId) external nonReentrant {
        Stream storage s = streams[streamId];
        require(s.recipient == msg.sender, "Not recipient");
        require(s.isActive, "Stream inactive");

        (uint256 amount, ) = balanceOf(streamId);
        require(amount > 0, "Nothing to withdraw");

        s.withdrawn += amount;
        usdc.safeTransfer(msg.sender, amount);

        emit Withdrawal(streamId, msg.sender, amount);
    }

    function cancelStream(uint256 streamId) external nonReentrant {
        Stream storage s = streams[streamId];
        require(s.sender == msg.sender, "Not sender");
        require(s.isActive, "Stream inactive");

        (uint256 recipientAmount, uint256 senderAmount) = balanceOf(streamId);
        s.isActive = false;

        if (recipientAmount > 0) usdc.safeTransfer(s.recipient, recipientAmount);
        if (senderAmount > 0) usdc.safeTransfer(msg.sender, senderAmount);

        emit StreamCancelled(streamId, senderAmount, recipientAmount);
    }

    function getSenderStreams(address sender) external view returns (uint256[] memory) {
        return senderStreamIds[sender];
    }

    function getRecipientStreams(address recipient) external view returns (uint256[] memory) {
        return recipientStreamIds[recipient];
    }
}
