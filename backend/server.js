const app = require('./app');
const sequelize = require('./config/database');
const { User } = require('./models');

const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", async () => {
  try {
    await sequelize.authenticate();
    console.log('Kết nối MySQL OK!');
    await sequelize.sync({ force: true });  
    console.log(`Server chạy tại http://localhost:${PORT}`);
  } catch (error) {
    console.error('Lỗi start server:', error);
  }
});