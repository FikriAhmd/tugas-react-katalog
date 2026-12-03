export default function StatusMessage({ type, message }) {
  return (
    <div className={`status-box ${type}`}>
      <p>{message}</p>
    </div>
  );
}