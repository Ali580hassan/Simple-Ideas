import Idea from "../model/Idea.js";

export const getIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find();
    res.status(200).json(ideas);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const createIdea = async (req, res) => {
  try {
    console.log("BODY =>", req.body);
    console.log("FILE =>", req.file);

    const idea = await Idea.create({
      title: req.body.title,
      description: req.body.description,
      image: req.file ? req.file.path : "",
    });

    res.status(201).json(idea);
  } catch (error) {
    console.log("ERROR =>", error);
    res.status(500).json({
      message: error.message,
    });
  }
};
