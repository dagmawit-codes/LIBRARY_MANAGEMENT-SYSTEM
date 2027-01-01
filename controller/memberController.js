const Member = require("../models/Member");

const notFound = (res) => res.status(404).json({ message: "Member not found" });

exports.createMember = async (req, res) => {
  const member = await Member.create(req.body);
  res.status(201).json(member);
};

exports.getMembers = async (req, res) => {
  res.json(await Member.find());
};

exports.getMember = async (req, res) => {
  const member = await Member.findById(req.params.id);
  if (!member) return notFound(res);
  res.json(member);
};

exports.updateMember = async (req, res) => {
  const member = await Member.findById(req.params.id);
  if (!member) return notFound(res);
  member.set(req.body);
  await member.save();
  res.json(member);
};

exports.deleteMember = async (req, res) => {
  const member = await Member.findByIdAndDelete(req.params.id);
  if (!member) return notFound(res);
  res.json({ message: "Member deleted successfully" });
};
