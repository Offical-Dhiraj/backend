const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/stprage.service");
const uploadFile = require("../services/stprage.service");



async function createMusic(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({
      message: "Unauthorized access",
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    if (decoded.role !== "artist") {
      return res
        .status(403)
        .json({ message: "you don't have access to ctreate music" });
    }

    const { title } = req.body;
    const file = req.file;

    const result = await uploadFile(file.buffer.toString("base64"));

    const music = await musicModel.create({
      uri: result.url,
      title,
      artist: decode.id,
    });

    res.status(201).json({
      message: "Music created successfully",
      music: {
        id: music._id,
        uri: music.uri,
        title: music.title,
        artist: music.artist,
      },
    });
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized access",
    });
  }
}

async function createAlbum(req, res) {
  const token = req.cookies.token;

  if (!token) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const decode = jwt.verify(token, process.env.JWT_SECRET);

    if (decode.role !== "artist") {
      return res
        .status(403)
        .json({ message: "You don't have access to create a albul" });
    }

    const { title, musicIds } = req.body;

    const album = await albumModel.create({
      title,
      artist: decoded.id,
      music: musicIds,
    });

    res.status(201).json({
      message: "album created successfully",
      album: {
        id: album._id,
        artist: album.artist,
        music: album.music,
      },
    });
  } catch (error) {
    console.log(error);

    res.status(401).json({ message: "Unauthorized" });
  }
}
module.exports = { createMusic };
