// ================================================================
//  EDIT THIS FILE WITH THE RIDER'S DETAILS
//  Phone numbers: use international format, e.g. +9779801234567
//  Leave any optional field as "" to hide it.
// ================================================================
window.RIDER = {
  name: "Agni jwala bk",
  photo: "",                    // optional: "photo.jpg" (put file in this folder)
  bloodGroup: "A+",
  dob: "2007-03-16",            // YYYY-MM-DD  (age is calculated automatically)
  personalPhone: "+9779767012921",
  bikeNumber: "Ba 12 Pa 3456",  // optional

  // Medical info (optional) - very useful for paramedics
  allergies: "None",
  conditions: "None",
  medications: "",
  notes: "Organ donor",

  // Emergency contacts (add or remove as many as you like)
  emergencyContacts: [
    { name: "Anuska DC", relation: "friend", phone: "+9779762101260" },
    { name: "Laxmi Poudel",  relation: "friend", phone: "+9779705544404" },
      { name: "Sneha sunar",  relation: "friend", phone: "+9779844081111" },
    { name: "Police",  relation: "Police", phone: "100" }
    
  ],

  // Public emergency numbers (Nepal defaults - change for your country)
  services: {
    ambulance: "102",
    police: "100",
    traffic: "103",
    fire: "101"
  },

  // SMS sent to emergency contacts. {name} and {location} are filled in automatically.
  smsMessage:
    "EMERGENCY: {name} may have been in a bike accident. " +
    "I am a bystander who scanned their emergency NFC tag. " +
    "Location: {location}. Please call back urgently."
};
