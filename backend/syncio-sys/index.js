import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import router from './routes/Upload.js';


import landPageRouter from './routes/landPage.js'; 


dotenv.config();
const app = express();
app.use(express.json());

const PORT = process.env.PORT || 8989;

app.use(cors());
app.use(helmet());
app.use(morgan('combined'));

app.use('/api', router);

app.use('/', landPageRouter);

app.listen(PORT, () => {
  console.log(`Syncio service running on port ${PORT}`);
});