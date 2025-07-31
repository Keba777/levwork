// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract JobContract {
    uint256 public jobCount;

    function getJobCount() public view returns (uint256) {
        return jobCount;
    }

    function addJob() public {
        jobCount++;
    }
}
