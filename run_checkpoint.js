/**
 * ============================================================
 *   GoMyCode MongoDB CRUD Checkpoint
 *   Database: contact | Collection: contactlist
 * ============================================================
 * Run: npm install && npm start
 */

const { MongoClient } = require("mongodb");

const URI = "mongodb://127.0.0.1:27017"; // default local MongoDB

async function main() {
  const client = new MongoClient(URI);

  try {
    await client.connect();
    console.log("✅ Connected to MongoDB\n");

    // ── Select / Create the "contact" database ──────────────
    const db = client.db("contact");

    // ── Select / Create the "contactlist" collection ────────
    const col = db.collection("contactlist");

    // Fresh start: drop existing data
    await col.drop().catch(() => {}); // ignore error if collection doesn't exist

    // ============================================================
    //  INSERT DOCUMENTS
    // ============================================================
    console.log("════════════════════════════════════════");
    console.log("  INSERTING 5 DOCUMENTS INTO contactlist");
    console.log("════════════════════════════════════════");

    await col.insertMany([
      { lastName: "Ben",    firstName: "Moris",      email: "ben@gmail.com",      age: 26 },
      { lastName: "Kefi",   firstName: "Seif",       email: "kefi@gmail.com",     age: 15 },
      { lastName: "Emilie", firstName: "Brouge",     email: "emilie.b@gmail.com", age: 40 },
      { lastName: "Alex",   firstName: "Brown",                                    age:  4 },
      { lastName: "Denzel", firstName: "Washington",                               age:  3 },
    ]);
    console.log("✅ 5 documents inserted!\n");

    // ============================================================
    //  TASK 1 – Display ALL contacts
    // ============================================================
    console.log("════════════════════════════════════════");
    console.log("  TASK 1 ▸ All Contacts");
    console.log("════════════════════════════════════════");
    const allContacts = await col.find({}).toArray();
    allContacts.forEach((c) => console.log(JSON.stringify(c, null, 2)));

    // ============================================================
    //  TASK 2 – Display ONE contact by _id
    // ============================================================
    console.log("\n════════════════════════════════════════");
    console.log("  TASK 2 ▸ One Contact by _id (Ben Moris)");
    console.log("════════════════════════════════════════");
    const benDoc   = await col.findOne({ lastName: "Ben" });
    const byId     = await col.findOne({ _id: benDoc._id });
    console.log("Query used: db.contactlist.findOne({ _id: ObjectId('" + benDoc._id + "') })");
    console.log(JSON.stringify(byId, null, 2));

    // ============================================================
    //  TASK 3 – Contacts with age > 18
    // ============================================================
    console.log("\n════════════════════════════════════════");
    console.log("  TASK 3 ▸ Contacts with age > 18");
    console.log("════════════════════════════════════════");
    const olderThan18 = await col.find({ age: { $gt: 18 } }).toArray();
    olderThan18.forEach((c) => console.log(JSON.stringify(c, null, 2)));

    // ============================================================
    //  TASK 4 – age > 18 AND name contains "ah"
    // ============================================================
    console.log("\n════════════════════════════════════════");
    console.log('  TASK 4 ▸ age > 18 AND name contains "ah"');
    console.log("════════════════════════════════════════");
    const task4 = await col.find({
      age: { $gt: 18 },
      $or: [
        { firstName: { $regex: "ah", $options: "i" } },
        { lastName:  { $regex: "ah", $options: "i" } },
      ],
    }).toArray();
    if (task4.length === 0) {
      console.log('  → No contacts found with age > 18 AND name containing "ah"');
      console.log('    (Washington has "ah" but age=3; none qualify)');
    } else {
      task4.forEach((c) => console.log(JSON.stringify(c, null, 2)));
    }

    // ============================================================
    //  TASK 5 – Update: Kefi Seif → Kefi Anis
    // ============================================================
    console.log("\n════════════════════════════════════════");
    console.log("  TASK 5 ▸ Update Kefi Seif → Kefi Anis");
    console.log("════════════════════════════════════════");
    const updateRes = await col.updateOne(
      { lastName: "Kefi", firstName: "Seif" },
      { $set: { firstName: "Anis" } }
    );
    console.log(`  Matched: ${updateRes.matchedCount} | Modified: ${updateRes.modifiedCount}`);
    const updatedKefi = await col.findOne({ lastName: "Kefi" });
    console.log("  Updated doc:", JSON.stringify(updatedKefi, null, 2));

    // ============================================================
    //  TASK 6 – Delete contacts with age < 5
    // ============================================================
    console.log("\n════════════════════════════════════════");
    console.log("  TASK 6 ▸ Delete contacts with age < 5");
    console.log("════════════════════════════════════════");
    const deleteRes = await col.deleteMany({ age: { $lt: 5 } });
    console.log(`  Deleted ${deleteRes.deletedCount} document(s) (Alex age=4, Denzel age=3)`);

    // ============================================================
    //  TASK 7 – Display ALL contacts (final state)
    // ============================================================
    console.log("\n════════════════════════════════════════");
    console.log("  TASK 7 ▸ Final Contact List");
    console.log("════════════════════════════════════════");
    const finalList = await col.find({}).toArray();
    finalList.forEach((c) => console.log(JSON.stringify(c, null, 2)));

    console.log("\n✅ All CRUD tasks completed!");
    console.log(`   Total contacts remaining: ${finalList.length}`);
  } catch (err) {
    console.error("❌ Error:", err.message);
  } finally {
    await client.close();
    console.log("\nConnection closed.");
  }
}

main();
