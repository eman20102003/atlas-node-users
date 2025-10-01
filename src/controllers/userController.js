const User = require('../models/User');


exports.createUser = async (req, res) => {
  const { username, age, isActive } = req.body;

  if (!username || age === undefined) {
    res.status(400);
    throw new Error('username and age are required');
  }

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    res.status(409);
    throw new Error('username already exists');
  }
 const user = await User.create({ username, age, isActive });
  //const user = new User({ username, age, isActive });
  //await user.save();
  res.status(201).json(user);
};


exports.getUsers = async (req, res, next) => {
  const users = await User.find().sort({ createdAt: -1 });
  res.json(users);
};



exports.getUserById = async (req, res, next) => {
  const user = await User.findById(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user);
};



exports.updateUser = async (req, res, next) => {
  const updates = req.body;
  const user = await User.findByIdAndUpdate(
    req.params.id,
    updates,
    { new: true, runValidators: true }
  );

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json(user);
};



exports.deleteUser = async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.id);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.json({ message: 'User deleted' });
};
