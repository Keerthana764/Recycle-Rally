import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;

if (!uri) {
  throw new Error("Please add your Mongo URI to .env");
}

function createClientPromise() {
  const client = new MongoClient(uri);
  return client.connect().catch((err) => {
    // Do not cache a failed connection promise so future requests can retry
    if (process.env.NODE_ENV === "development") {
      global._mongoClientPromise = null;
    }
    throw err;
  });
}

let clientPromise;

if (process.env.NODE_ENV === "development") {
  if (!global._mongoClientPromise) {
    global._mongoClientPromise = createClientPromise();
  }
  clientPromise = global._mongoClientPromise;
} else {
  clientPromise = createClientPromise();
}

export default clientPromise;
