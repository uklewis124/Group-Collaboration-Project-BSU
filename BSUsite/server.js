import 'dotenv/config'
import express from 'express'
import ViteExpress from 'vite-express'
import {initializeDatabase, checkDatabaseHealth} from "./database.js";
import {createUser, deleteUser, modifyUser, getUserById, getAllUsers} from "./database-models/user.js";
import {
  Society,
  createSociety,
  deleteSociety,
  modifySociety,
  getSocietyById,
  getAllSocieties
} from "./database-models/society.js";
import {
  createEvent,
  getEventById,
  deleteEvent,
  modifyEvent,
  getAllEvents,
  getThreeEvents
} from "./database-models/event.js";
import morgan from 'morgan';

// I added "morgan" from an external npm repo. it will basically just say when people send requests to the server.
// sole use is debugging. zero functionality on the actual site.

const app = express()
const PORT = process.env.PORT || 3000

// convert any arriving JSON text into a usable JavaScript object
app.use(express.json())
app.use(morgan("dev"))

// User to Database Endpoints
createUser(app);  // Initialize createUser endpoint
getUserById(app);  // Initialize getUserById endpoint
getAllUsers(app);  // Initialize getAllUsers endpoint
deleteUser(app);  // Initialize deleteUser endpoint
modifyUser(app);  // Initialize modifyUser endpoint
createSociety(app);
deleteSociety(app);
modifySociety(app);
getSocietyById(app)
getAllSocieties(app);
createEvent(app);
getEventById(app);
modifyEvent(app);
getThreeEvents(app);
modifyEvent(app);
getAllEvents(app);
deleteEvent(app);

// test the route — visit /api/health to confirm
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// test the database is working /api/health/database
// Couldnt get the database to connect - Help by ChatGPT
// https://chatgpt.com/s/cx_6b0c00cdea2081918af36e66ba05ecea
// Update: Turns out my IP is blocked by mongodb for some reason, even though i whitelisted it.
// these changes were not required at all. although, they still are relevant incase the issue happens again.
// better to know the database isnt connected from the start than left to be guessing.
app.get('/api/health/database', checkDatabaseHealth)

// serve the app with hot reload in dev, or built files in production
try {
  await initializeDatabase();
  ViteExpress.listen(app, PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
  })
} catch (error) {
  console.error('Server startup failed: could not connect to MongoDB.', error);
  process.exit(1);
}
