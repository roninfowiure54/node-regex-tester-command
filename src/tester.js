const regex = /\\d+/;
const input = "User ID: 101";
const match = regex.exec(input);
console.log("Regex: \\d+ | Input: User ID: 101");
console.log("Match found:", match ? match[0] : "None");
