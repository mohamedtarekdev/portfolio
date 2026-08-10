import { BounceLoader } from 'react-spinners';
import '../styles/loading.css';
const Loading = () => <div className="Loading-container" role="status" aria-label="Loading portfolio"><BounceLoader size={72} color="#788866" /></div>;
export default Loading;
