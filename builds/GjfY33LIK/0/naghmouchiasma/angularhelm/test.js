const mysql = require('mysql');

const connection = mysql.createConnection({
  host: process.env.DB_HOST || 'mysql-db',  // تأكد من اسم الخدمة الصحيح
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'rootpass',
  database: process.env.DB_NAME || 'myway'
});

connection.connect(err => {
  if (err) {
    console.error("❌ Erreur connexion MySQL:", err);
  } else {
    console.log("✅ Connexion MySQL réussie !");
  }
  connection.end();
});

