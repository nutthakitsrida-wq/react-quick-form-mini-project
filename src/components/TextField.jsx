function TextField({ label, type = "text", value, onChange, error, placeholder }) {
  return (
    <div className="mb-4">
      <label className="mb-1 block text-sm font-semibold text-slate-800">
        {label} <span className="text-red-500">*</span>
      </label>

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-purple-500"
      />

      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}

export default TextField;