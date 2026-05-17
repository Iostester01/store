const variants = {
  success: 'border-emerald-400/40 bg-emerald-400/10 text-emerald-100',
  error: 'border-rose-500/40 bg-rose-500/10 text-rose-100',
  info: 'border-sky-400/40 bg-sky-400/10 text-sky-100'
};

function AuthAlert({ type = 'info', message, details = [] }) {
  if (!message) return null;

  return (
    <div className={`rounded-lg border px-4 py-3 text-sm ${variants[type] || variants.info}`}>
      <p className="font-medium">{message}</p>
      {details.length > 0 && (
        <ul className="mt-2 list-disc pl-5 text-xs space-y-1">
          {details.map((detail) => (
            <li key={`${detail.field}-${detail.message}`}>
              <span className="font-semibold">{detail.field}:</span> {detail.message}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default AuthAlert;


