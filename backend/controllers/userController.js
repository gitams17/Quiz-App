import { supabase } from '../db.js';

export const registerUser = async (req, res) => {
  const { username, email } = req.body;
  const { data, error } = await supabase.from('users').insert([{ username, email }]);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};

export const getUserScores = async (req, res) => {
  const { id } = req.params;
  const { data, error } = await supabase.from('scores').select('*').eq('user_id', id);
  if (error) return res.status(400).json({ error: error.message });
  res.json(data);
};
