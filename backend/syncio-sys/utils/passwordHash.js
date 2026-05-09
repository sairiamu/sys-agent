import bcypt from 'bcrypt';

export const hashPassword = async (password) => {

  const saltRounds = 10;
  const hashedPassword = await bcrypt.hash(password, saltRounds);
    return hashedPassword;
    
}

export const comparePassword = async (password, hashedPassword) => {
  const isMatch = await bcypt.compare(password, hashedPassword);
  return isMatch;
}