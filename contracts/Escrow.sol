// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";
import "@openzeppelin/contracts/token/ERC20/utils/SafeERC20.sol";
import "@openzeppelin/contracts/utils/ReentrancyGuard.sol";

contract Escrow is ReentrancyGuard {
    using SafeERC20 for IERC20;

    IERC20 public immutable usdc;

    enum Status { Active, Released, Refunded }

    struct Job {
        address client;
        address freelancer;
        uint256 amount;
        string  description;
        Status  status;
        uint256 createdAt;
    }

    uint256 public nextJobId;
    mapping(uint256 => Job) public jobs;
    mapping(address => uint256[]) private clientJobs;
    mapping(address => uint256[]) private freelancerJobs;

    event JobCreated(
        uint256 indexed jobId,
        address indexed client,
        address indexed freelancer,
        uint256 amount,
        string  description
    );
    event PaymentReleased(uint256 indexed jobId, address indexed freelancer, uint256 amount);
    event PaymentRefunded(uint256 indexed jobId, address indexed client,    uint256 amount);

    constructor(address _usdc) {
        usdc = IERC20(_usdc);
    }

    function createJob(
        address freelancer,
        uint256 amount,
        string calldata description
    ) external nonReentrant returns (uint256 jobId) {
        require(freelancer != address(0) && freelancer != msg.sender, "Invalid freelancer");
        require(amount > 0, "Amount required");
        require(bytes(description).length > 0, "Description required");

        usdc.safeTransferFrom(msg.sender, address(this), amount);

        jobId = nextJobId++;
        jobs[jobId] = Job({
            client:      msg.sender,
            freelancer:  freelancer,
            amount:      amount,
            description: description,
            status:      Status.Active,
            createdAt:   block.timestamp
        });

        clientJobs[msg.sender].push(jobId);
        freelancerJobs[freelancer].push(jobId);

        emit JobCreated(jobId, msg.sender, freelancer, amount, description);
    }

    /// @notice Client confirms work done — releases USDC to freelancer
    function release(uint256 jobId) external nonReentrant {
        Job storage job = jobs[jobId];
        require(job.client == msg.sender, "Not client");
        require(job.status == Status.Active, "Not active");

        job.status = Status.Released;
        usdc.safeTransfer(job.freelancer, job.amount);

        emit PaymentReleased(jobId, job.freelancer, job.amount);
    }

    /// @notice Client cancels and gets USDC back (before work is done)
    function refund(uint256 jobId) external nonReentrant {
        Job storage job = jobs[jobId];
        require(job.client == msg.sender, "Not client");
        require(job.status == Status.Active, "Not active");

        job.status = Status.Refunded;
        usdc.safeTransfer(msg.sender, job.amount);

        emit PaymentRefunded(jobId, msg.sender, job.amount);
    }

    function getClientJobs(address client) external view returns (uint256[] memory) {
        return clientJobs[client];
    }

    function getFreelancerJobs(address freelancer) external view returns (uint256[] memory) {
        return freelancerJobs[freelancer];
    }
}
