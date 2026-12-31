import { MongoClient } from "mongodb";

const { MONGODB_URI, BETTER_AUTH_URL, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

if (!MONGODB_URI || !BETTER_AUTH_URL || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
  throw new Error("Set MONGODB_URI, BETTER_AUTH_URL, ADMIN_EMAIL and ADMIN_PASSWORD first");
}

const client = new MongoClient(MONGODB_URI);

async function main() {
  await client.connect();
  const users = client.db().collection("user");

  const existing = await users.findOne({ email: ADMIN_EMAIL });

  if (!existing) {
    // the app must be running at BETTER_AUTH_URL, sign up hashes the password for us
    const response = await fetch(`${BETTER_AUTH_URL}/api/auth/sign-up/email`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Origin: BETTER_AUTH_URL as string },
      body: JSON.stringify({ name: "DineVale Admin", email: ADMIN_EMAIL, password: ADMIN_PASSWORD, role: "customer" }),
    });

    if (!response.ok) {
      throw new Error(`Sign up failed: ${response.status} ${await response.text()}`);
    }
  }

  const result = await users.updateOne({ email: ADMIN_EMAIL }, { $set: { role: "admin", isBlocked: false } });

  if (result.matchedCount === 0) {
    throw new Error("The admin user was not found after sign up");
  }

  console.log(`${ADMIN_EMAIL} is now an admin`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => client.close());
