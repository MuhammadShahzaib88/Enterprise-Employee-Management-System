const mongoose = require("mongoose");
const AES = require("crypto-js/aes");
const User = require("./models/user");
const key = "6e97deb2f832bbaa0ceadcbd8f94abb053da76fe4f695392bf0012c646921ca3";
const enc = (v) => AES.encrypt(JSON.stringify(v), key).toString();
(async () => {
  await mongoose.connect(process.env.MONGODB_LINK);
  await User.create({
    email: "admin@example.com", password: enc(process.env.ADMIN_PASSWORD),
    name: "Admin", position: "Manager", isSuperUser: true,
    joiningDate: new Date(), dateOfBirth: new Date("1995-01-01"),
    aadhar: enc("000000000000"), panNo: enc("TEST00000T"),
    address: "Test", phone: "0000000000", githubId: "test", linkedInId: "test",
  });
  console.log("Admin ban gaya");
  await mongoose.disconnect();
})();
