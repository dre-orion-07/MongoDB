/**
 * MongoDB CRUD Checkpoint
 * Database: contact
 * Collection: contactlist
 * 
 * Run with: mongosh mongodb_checkpoint.js
 */

// Switch to the "contact" database (creates it if it doesn't exist)
use("contact");

// Drop collection if it exists (fresh start)
db.contactlist.drop();

// =============================================
// STEP 1: INSERT DOCUMENTS
// =============================================
print("\n========================================");
print("  INSERTING DOCUMENTS INTO contactlist");
print("========================================");

db.contactlist.insertMany([
  { lastName: "Ben",    firstName: "Moris",      email: "ben@gmail.com",     age: 26 },
  { lastName: "Kefi",   firstName: "Seif",       email: "kefi@gmail.com",    age: 15 },
  { lastName: "Emilie", firstName: "Brouge",     email: "emilie.b@gmail.com",age: 40 },
  { lastName: "Alex",   firstName: "Brown",                                   age: 4  },
  { lastName: "Denzel", firstName: "Washington",                              age: 3  }
]);

print("5 documents inserted successfully!");

// =============================================
// TASK 1: Display ALL contacts
// =============================================
print("\n========================================");
print("  TASK 1: All Contacts in contactlist");
print("========================================");
db.contactlist.find().forEach(doc => printjson(doc));

// =============================================
// TASK 2: Display ONE contact by ID
// =============================================
print("\n========================================");
print("  TASK 2: One Contact by ID");
print("========================================");
const firstContact = db.contactlist.findOne({ lastName: "Ben" });
print("Using ID of 'Ben Moris':");
printjson(db.contactlist.findOne({ _id: firstContact._id }));

// =============================================
// TASK 3: Contacts with age > 18
// =============================================
print("\n========================================");
print("  TASK 3: Contacts with age > 18");
print("========================================");
db.contactlist.find({ age: { $gt: 18 } }).forEach(doc => printjson(doc));

// =============================================
// TASK 4: Contacts with age > 18 AND name containing "ah"
// =============================================
print("\n========================================");
print("  TASK 4: Age > 18 AND name contains 'ah'");
print("========================================");
db.contactlist.find({
  age: { $gt: 18 },
  $or: [
    { firstName: { $regex: "ah", $options: "i" } },
    { lastName:  { $regex: "ah", $options: "i" } }
  ]
}).forEach(doc => printjson(doc));

// =============================================
// TASK 5: Update Kefi Seif -> Kefi Anis
// =============================================
print("\n========================================");
print("  TASK 5: Update Kefi Seif -> Kefi Anis");
print("========================================");
const updateResult = db.contactlist.updateOne(
  { lastName: "Kefi", firstName: "Seif" },
  { $set: { firstName: "Anis" } }
);
print("Matched: " + updateResult.matchedCount + ", Modified: " + updateResult.modifiedCount);
print("Updated document:");
printjson(db.contactlist.findOne({ lastName: "Kefi" }));

// =============================================
// TASK 6: Delete contacts aged under 5
// =============================================
print("\n========================================");
print("  TASK 6: Delete contacts with age < 5");
print("========================================");
const deleteResult = db.contactlist.deleteMany({ age: { $lt: 5 } });
print("Deleted " + deleteResult.deletedCount + " document(s) with age < 5");

// =============================================
// TASK 7: Display ALL contacts (final)
// =============================================
print("\n========================================");
print("  TASK 7: Final Contact List (after updates)");
print("========================================");
db.contactlist.find().forEach(doc => printjson(doc));

print("\nAll CRUD operations completed!");
print("Total remaining contacts: " + db.contactlist.countDocuments());
