import './Loader.css';

export default function Loader({ isLoading }) {
  return (
    <div className={`loader-overlay ${!isLoading ? 'hidden' : ''}`}>
      <div className="loader-content">
        <div className="loader-spinner">
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
          <div className="loader-ring"></div>
        </div>
        <span className="loader-text">Loading</span>
        <div className="loader-bar">
          <div className="loader-bar-fill"></div>
        </div>
      </div>
    </div>
  );
}
