const Entry = require("../models/financialEntry");

exports.dashboard = async (req, res) => {
  const entries = await Entry.find({ user: req.user._id }).sort({ date: -1 });
  res.render("dashboard", { user: req.user, entries });
};

exports.showForm = (req, res) => {
  res.render("entry/new");
};

exports.create = async (req, res) => {
  const { category, type, amount, date, description } = req.body;
  await Entry.create({
    user: req.user._id,
    category,
    type,
    amount,
    date,
    description,
  });
  res.redirect("/dashboard");
};

exports.editForm = async (req, res) => {
  const entry = await Entry.findOne({ _id: req.params.id, user: req.user._id });
  res.render("entry/edit", { entry });
};

exports.update = async (req, res) => {
  const { category, type, amount, date, description } = req.body;
  await Entry.updateOne(
    { _id: req.params.id, user: req.user._id },
    {
      category,
      type,
      amount,
      date,
      description,
    }
  );
  res.redirect("/dashboard");
};

exports.delete = async (req, res) => {
  await Entry.deleteOne({ _id: req.params.id, user: req.user._id });
  res.redirect("/dashboard");
};
