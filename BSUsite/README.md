## My MERN App

Express serves a Vite + React app, with MongoDB via Mongoose.

### Setup

```bash
npm install
npm run dev
```

Then open http://localhost:3000. Check http://localhost:3000/api/health to confirm the server responds.

### Environment variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

Restart the server after changing `.env`.

### Connecting MongoDB

1. Put your connection string in `.env` as `MONGODB_URI=my_connection_string` (without quotes)
2. Run the app from the `BSUsite` directory. The server connects to MongoDB before listening for requests. If the connection fails, it prints the connection error and exits.
3. Visit `/api/health/database` to check the connection. It pings MongoDB and returns `200` when available or `503` when disconnected or the ping fails.

For MongoDB Atlas, ensure the cluster is running, your current public IP is allowed under **Network Access**, and the URI contains valid **Database Access** user credentials.

If startup reports `querySrv ETIMEOUT` or `querySrv ECONNREFUSED`, DNS cannot resolve the Atlas SRV record. Check DNS, VPN, and firewall settings, or get the standard `mongodb://` connection string from Atlas. A standard Atlas URI must preserve TLS, replica set, and authentication options. Do not disable TLS to work around a connection failure.

### Scripts

- `npm run dev`: start the server with nodemon and Vite hot reload
- `npm run build`: build the React app for production
- `npm start`: run in production mode 
