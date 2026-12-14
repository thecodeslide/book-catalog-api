const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  username: String,
  email: String,
  password: String
});

userSchema.statics.findByCredentials = async (email, password) => {
  const user = await Users.findOne({ email });
  if (!user) throw new Error("Unable to login");
  const matched = await bcrypt.compare(password, user.password);
  if (!matched) throw new Error("Unable to login");
  return user;
};

userSchema.pre('save', async function(next) {
  const user = this;
  if(user.isModified('password')) {
    user.password = await bcrypt.hash(user.password, 8);
  }
  // console.log(' ~~~ user ~~~');
  next();
});

// runs whenever a user is sent with res.send()
// Remove the password hash from every JSON response
userSchema.methods.toJSON = function () {
  const user = this.toObject();
  delete user.password;
  return user;
};

const Users = mongoose.model('Users', userSchema);

module.exports = Users;
