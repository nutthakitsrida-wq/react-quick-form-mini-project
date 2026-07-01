function MovieOption({ movie, selectedMovie, onChange }) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-3 rounded-lg border p-3 ${
        selectedMovie === movie.title
          ? "border-purple-600 bg-purple-50"
          : "border-slate-200 bg-white"
      }`}
    >
      <input
        type="radio"
        name="movie"
        value={movie.title}
        checked={selectedMovie === movie.title}
        onChange={onChange}
        className="mt-1 h-4 w-4 accent-purple-600"
      />

      <div>
        <p className="text-sm font-semibold text-slate-900">
          {movie.title} ({movie.year})
        </p>
        <p className="text-xs text-slate-500">Director: {movie.director}</p>
      </div>
    </label>
  );
}

export default MovieOption;