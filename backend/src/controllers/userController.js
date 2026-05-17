import User from '../models/User.js';

export const getUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId)
      .select('-password')
      .populate('subscription');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(user);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const updateUserProfile = async (req, res) => {
  try {
    const userId = req.userId;
    const { name, profileImage } = req.body;

    const user = await User.findByIdAndUpdate(
      userId,
      { name, profileImage },
      { new: true, runValidators: true }
    ).select('-password');

    res.json({ message: 'Profile updated', user });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCredits = async (req, res) => {
  try {
    const userId = req.userId;
    const user = await User.findById(userId).select('credits subscriptionTier');

    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json({
      credits: user.credits,
      subscriptionTier: user.subscriptionTier
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const addCredits = async (req, res) => {
  try {
    const userId = req.userId;
    const { amount } = req.body;

    if (!amount || amount <= 0) {
      return res.status(400).json({ error: 'Invalid amount' });
    }

    const user = await User.findByIdAndUpdate(
      userId,
      { $inc: { credits: amount } },
      { new: true }
    ).select('credits');

    res.json({ message: 'Credits added', credits: user.credits });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
