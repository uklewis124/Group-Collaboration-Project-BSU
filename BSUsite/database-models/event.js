import mongoose from "mongoose";
import { CastError } from "mongoose";
import {sendServerError} from "../database.js";
import e from "express";

export const Event = mongoose.model(
  'Event',
  new mongoose.Schema({
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    timestamp: {
      type: Date,
      required: true,
    },
    location: {
      type: String,
      required: true,
    },
    whoBy: {
      type: String,
      required: true,
    }
  }), "events",)

export function createEvent(app) {
  app.post('/api/event', async (req, res) => {
    try {
      const { title, description, timestamp, location, whoBy } = req.body;

      const event = await Event.create({
        title: title,
        description: description,
        timestamp: timestamp,
        location: location,
        whoBy: whoBy,
      })

      return res.status(201).json({
        _id: event._id,
        title: event.title,
        description: event.description,
        timestamp: event.timestamp,
        location: event.location,
        whoBy: event.whoBy,
      })
    } catch (e) {
      if (e instanceof mongoose.Error.ValidationError) {
        return res.status(400).json({
          error: "Invalid form entry",
          details: e.stack,
        })
      }
      sendServerError(res, "An unknown error occured while creating event", e);
    }
  })
}

export function modifyEvent(app) {
  app.patch('/api/event/:id', async (req, res) => {


    try {
      let event = await Event.findById(req.params.id);

      if (!event) {
        return res.status(404).json({
          error: "Event not found",
          details: "Check the user ID and try again",
        })
      }

      const { title, description, timestamp, location, whoBy } = req.body;
      if (!title && !description && !timestamp && !location && !whoBy) {
        return res.status(400).json({
          error: "No data to change"
        })
      }



      event.title = title ? title : event.title
      event.description = description ? description : event.description
      event.timestamp = timestamp ? timestamp : event.timestamp
      event.location = location ? location : event.location
      event.whoBy = whoBy ? whoBy : event.whoBy

      await event.save()  // Commit changes to database & wait for database to confirm changes

      return res.status(201).json({
        _id: event._id,
        title: event.title,
        description: event.description,
        timestamp: event.timestamp,
        location: event.location,
        whoBy: event.whoBy,
      })
    } catch (e) {
      return res.status(500).json({
        error: "An unknown error occured while updating user",
        details: e.stack,
      })
    }
  })
}

export function deleteEvent(app) {
  app.delete('/api/event/:id', async (req, res) => {
    try {
      let event = await Event.findByIdAndDelete(req.params.id)

      if (!event) {
        return res.status(404).json({"error": "Event not found"})
      }

      return res.status(204).json({});  // .json() only to end request. i could do .end() but thats confusing to me.
    } catch (e) {
      if (e instanceof CastError) {return res.status(404).json({"error": "Event not found"}) }
      return res.status(500).json({"error": "Unknown error occured while trying to delete event"})
    }
  })
}

export function getEventById(app) {
  app.get('/api/event/:id', async (req, res) => {
    try {
      const event = await Event.findById(req.params.id);
      return res.status(200).json({
        _id: event._id,
        title: event.title,
        description: event.description,
        timestamp: event.timestamp,
        location: event.location,
        whoBy: event.whoBy,
      })
    } catch (e) {
      if (e instanceof CastError) {
        return res.status(404).json({"error": "Event not found"})
      }
      return res.status(500).json({
        "error": "Unknown error occured while trying to get event",
        "details": e.stack,
      })
    }
  })
}

// DEVELOPMENT USE ONLY, MUST BE DELETED BEFORE PRODUCTION
export function getAllEvents(app) {
  app.get('/api/events', async (req, res) => {
    try {
      return res.status(200).json(await Event.find({ timestamp: {$gte: new Date()}}).sort({ timestamp: 1, _id: 1 }))
    } catch (e) {
      return res.status(500).json({
        "error": "Unknown error occured while trying to get events",
        "details": e.stack,
      })
    }
  })
}

export function getThreeEvents(app) {
  app.get('/api/events/soonest-three', async (req, res) => {
    try {
      const events = await Event.find({
        timestamp: {$gte: new Date()}  // Only list events that are in the future
      })
        .sort({ timestamp: 1, _id: 1 })
        .limit(3);

      if (events) {
        return res.status(200).json(events);
      } else {
        return res.status(404).json({"error": "Events not found"})
      }
    } catch (e) {
      return res.status(500).json({
        "error": "Unknown error occured while trying to get events",
        "details": e.stack,
      })
    }
  })
}