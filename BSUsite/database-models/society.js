import mongoose, {Schema} from "mongoose";
import { CastError } from "mongoose";
import {sendServerError} from "../database.js";
import e from "express";
import {User} from "./user.js";

export const Society = mongoose.model(
  'Society',
  new mongoose.Schema({
    name: {
      type: String,
      required: true,
    },
    users: {
      type: [{ type: Schema.Types.ObjectId, ref: "User" }],
      required: true,
    },
    events: {
      type: Array,
      required: true,
      default: [],
    },
    visible: {
      type: Boolean,
      required: true,
      default: false,
    }
  }), "societies",)

const schemaOptions = ["name", "bar"]

export function createSociety(app) {
  app.post('/api/society', async (req, res) => {
    try {
      const { name, users } = req.body;
      const visible = false;  // Established incase i decide to make these dynamic or a toggle etc
      const events = [];  // Established incase i decide to make these dynamic or a toggle etc

      // check users is an array
      if (!Array.isArray(users)) {  //
        return res.status(400).json({
          error: "Invalid form entry",
          details: "Missing valid users array"
        })
      }

      // Loop through each user. Confirm each user actually exists. If any do not exist, return error and do not continue
      // If all users are valid, process continues after for loop
      for (let i = 0; i < users.length; i++) {
        // Check for duplicates
        // This ones a bit of a weird one, but in short
        // It checks for the index of the first matching item in the array that matches what im searching for
        // If the findIndex returns 1, while im at index 6, then that means that the id in index 6 has already been mentioned before.
        // if it matches the index, then its (so far) unique
        if (users.findIndex(user => user._id === users[i]._id) !== i) {
          return res.status(400).json({
            error: "Invalid form entry",
            details: "Duplicate user ID in users"
          })
        }

        try {
          const currentUser = User.findById(users[i]._id);
          if (!currentUser) {
            return res.status(400).json({
              error: "Invalid form entry",
              details: `User ID ${users[i]._id} is not a valid or active user`
            })
          }
        } catch (e) {
          if (e instanceof mongoose.Error.ValidationError) {
            return res.status(400).json({
              error: "Invalid form entry",
              details: `User ID ${users[i]._id} is not a valid or active user`
            })
          }
          return res.status(500).json({
            error: "Unexpected error occured while creating society",
            details: e
          })
        }
      }

      // Create Society Entry
      const society = await Society.create({
        name: name,
        users: users,
        events: events,
        visible: visible,
      })

      return res.status(201).json({
        _id: society._id,
        name: society.name,
      })
    } catch (e) {
      if (e instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({
          error: "Invalid form entry",
          details: "Invalid User ID Provided",
        })
      }
      sendServerError(res, "An unknown error occured while creating user", e);
    }
  })
}

export function modifySociety(app) {
  app.patch('/api/society/:id', async (req, res) => {


    try {
      let society = await Society.findById(req.params.id);

      if (!society) {
        return res.status(404).json({
          error: "Society not found",
          details: "Check the society ID and try again",
        })
      }

      const { name, visible } = req.body;

      if (!name && !visible ) {
        return res.status(400).json({
          error: "No data to change"
        })
      }

      society.name = name ? name : society.name
      society.visible = visible ? visible : society.visible

      await society.save()  // Commit changes to database & wait for database to confirm changes

      return res.status(201).json({
        _id: society._id,
        name: society.name,
        visible: society.visible,
      })
    } catch (e) {
      return res.status(500).json({
        error: "An unknown error occured while updating society",
        details: e.stack,
      })
    }
  })
}

export function deleteSociety(app) {
  app.delete('/api/society/:id', async (req, res) => {
    try {
      let user = await Society.findByIdAndDelete(req.params.id)

      if (!user) {
        return res.status(404).json({"error": "Society not found"})
      }

      return res.status(204).json({});  // .json() only to end request. i could do .end() but thats confusing to me.
    } catch (e) {
      if (e instanceof CastError) {return res.status(404).json({"error": "Society not found"}) }
      return res.status(500).json({"error": "Unknown error occured while trying to delete society"})
    }
  })
}

export function getSocietyById(app) {
  app.get('/api/society/:id', async (req, res) => {
    try {
      const society = await Society.findById(req.params.id);

      if (!society) {
        return res.status(404).json({"error": "Society not found"})
      }

      let societyUsers = [];
      for (let i = 0; i < society.users.length; i++) {
        const currentSocietyUser = await User.findById(society.users[i]);
        if (!currentSocietyUser) continue;  // If the user doesnt exist, it will cause errors later, so do not include the dleted user

        societyUsers.push({
          _id: society.users[i]._id,
          username: currentSocietyUser.username,
        })
      }

      return res.status(200).json({
        _id: society._id,
        name: society.name,
        users: societyUsers,
        events: society.events,
        visible: society.visible,
      })
    } catch (e) {
      if (e instanceof CastError) {
        return res.status(404).json({"error": "Society not found"})
      }
      return res.status(500).json({
        "error": "Unknown error occured while trying to get society",
        "details": e.stack,
      })
    }
  })
}

// DEVELOPMENT USE ONLY, MUST BE DELETED BEFORE PRODUCTION
export function getAllSocieties(app) {
  app.get('/api/societies', async (req, res) => {
    try {
      return res.status(200).json(["WARNING: You should not use this endpoint for production. This endpoint will be disabled. This endpoint is dangerous.", await Society.find()])
    } catch (e) {
      return res.status(500).json({
        "error": "Unknown error occured while trying to get societies",
        "details": e.stack,
      })
    }
  })
}