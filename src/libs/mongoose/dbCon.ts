import mongoose from "mongoose";



let cached: any = null;

if (!cached) {
  cached = { conn: null, promise: null };
}

function getDbURI(dbname: string) {
  const user = process.env.NEXT_PUBLIC_MONGODB_USER;
  const pwd = process.env.NEXT_PUBLIC_MONGODB_PWD;
  const MONGO_DB_URI_DEV = `mongodb://127.0.0.1:27017/${dbname}?retryWrites=true&w=majority`;
  const ENV = process.env.NODE_ENV || "development";

  // If credentials are missing in production/build environment, return local DB or a dummy to avoid MongoParseError
  if (!user || !pwd) {
    if (ENV === "production") {
      console.warn("MongoDB credentials missing. Falling back to local/development URI to avoid build error.");
    }
    return MONGO_DB_URI_DEV;
  }

  const encodedUser = encodeURIComponent(user);
  const encodedPwd = encodeURIComponent(pwd);
  const LIVE_URI = `mongodb+srv://${encodedUser}:${encodedPwd}@cluster0.2f29nts.mongodb.net/${dbname}?retryWrites=true&w=majority`;

  // Use local MongoDB when not in production to avoid attempting Atlas auth during local development.
  if (ENV === "production") {
    return LIVE_URI;
  }

  return MONGO_DB_URI_DEV;
}

function maskUri(uri: string) {
  try {
    return uri.replace(/:(.*)@/, ':***@');
  } catch (e) {
    return uri;
  }
}

export async function dbCon() {
  const dbName =
    process.env.APP_NAME || process.env.DARAJA_API_APP_NAME || "test-db";
  const MONGO_DB_URI = getDbURI(dbName);

  try {
    // Log which URI type is being used (mask sensitive info)
    const masked = maskUri(MONGO_DB_URI);
    console.log("Attempting MongoDB connection using:", masked);

    await mongoose.connect(MONGO_DB_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    throw error;
  }
}

// db connect
export async function dbConnect() {
  const dbName =
    process.env.APP_NAME || process.env.DARAJA_API_APP_NAME || "test-db";
  const MONGO_DB_URI = getDbURI(dbName);
  if (cached.conn) {
    return cached.conn;
  }

  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };

    cached.promise = mongoose.connect(MONGO_DB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }

  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }

  return cached.conn;
}
