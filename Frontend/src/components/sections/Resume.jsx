import MyDocument from "../components/MyDocument.jsx";
import { PDFViewer } from '@react-pdf/renderer';

const Resume = () => (
  <PDFViewer className="w-full h-screen">
    <MyDocument className='w-full h-screen' />
  </PDFViewer>
);

export default Resume;