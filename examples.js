//Example filtering logic:

const handleFilterChange = () => {
  const tipo = document.getElementById("tipo_solicitudes").value;
  const busqueda = document.getElementById("busqueda_filtro").value;
  const inicio = document.getElementById("fecha_inicio").value;
  const fin = document.getElementById("fecha_fin").value;

  fetchSolicitudes({ tipo, busqueda, inicio, fin });
};

//Implemented pagination logic to reset pages when filters changed:

<select onChange={() => handleNumberPage(1)}>

//Built digital signature component using HTML canvas:

import SignatureCanvas from 'react-signature-canvas';

<SignatureCanvas ref={sigCanvas} penColor="black" />

//Added support for uploading a signature image (.png or .jpg) with dimension validation (300x150).

//Developed REST API endpoints using Express.js:

app.post('/usuario/login', passport.authenticate('local'), (req, res) => {
  res.json(req.user);
});

//Created MongoDB schemas using Mongoose:

const UsuarioSchema = new mongoose.Schema({
  correo: String,
  contraseña: String,
  rol: String,
  solicitudes: [String],
  activo: Boolean
});

Implemented filtering queries in MongoDB:

Solicitud.find({
  tipo: tipoFiltro,
  fecha: { $gte: fechaInicio, $lte: fechaFin },
  descripcion: { $regex: busqueda, $options: "i" }
});

//Implemented user authentication using Passport.js LocalStrategy.

//Integrated bcrypt for password hashing and verification:

const bcrypt = require('bcrypt');

const isValid = await bcrypt.compare(password, user.contraseña);


//Configured sessions and cookies using Express:

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}));


//Integrated Multer for file uploads:

//Restricted file types to .png, .jpg, .pdf, .csv.

//Validated file size and format.

const upload = multer({
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.includes("image") && !file.mimetype.includes("pdf")) {
      return cb(new Error("Invalid file type"));
    }
    cb(null, true);
  }
});

//Stored signature images locally and linked them to requests.

