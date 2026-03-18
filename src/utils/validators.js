export function validateLogin({ username, password }) {
  const errors = {};
  if (!username.trim()) errors.username = 'Username is required';
  if (!password) errors.password = 'Password is required';
  return errors;
}

export function validateSignup({ username, displayName, password, confirmPassword }) {
  const errors = {};
  if (!username.trim()) errors.username = 'Username is required';
  else if (username.length < 3) errors.username = 'Username must be at least 3 characters';
  else if (!/^[a-zA-Z0-9_]+$/.test(username)) errors.username = 'Username can only contain letters, numbers, and underscores';
  if (!displayName.trim()) errors.displayName = 'Display name is required';
  if (!password) errors.password = 'Password is required';
  else if (password.length < 6) errors.password = 'Password must be at least 6 characters';
  if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match';
  return errors;
}

export function validatePost({ dishName, description, rating, pricePoint, coordinates }) {
  const errors = {};
  if (!dishName.trim()) errors.dishName = 'Dish name is required';
  if (!description.trim()) errors.description = 'Description is required';
  if (!rating) errors.rating = 'Rating is required';
  if (!pricePoint) errors.pricePoint = 'Please select a price range';
  if (!coordinates) errors.coordinates = 'Location is required';
  return errors;
}
