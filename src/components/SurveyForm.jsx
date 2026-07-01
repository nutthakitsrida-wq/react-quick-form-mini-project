import { useState } from "react";
import { movies } from "../constants/movies";
import { validateSurveyForm } from "../utils/validation";
import TextField from "./TextField";
import MovieOption from "./MovieOption";
import Summary from "./Summary";

function SurveyForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedMovie, setSelectedMovie] = useState("");
  const [comment, setComment] = useState("");
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  function handleSubmit(event) {
    event.preventDefault();

    const newErrors = validateSurveyForm({
      name,
      email,
      selectedMovie,
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setSubmittedData({
        name,
        email,
        selectedMovie,
        comment,
      });
    }
  }

  function handleReset() {
    setName("");
    setEmail("");
    setSelectedMovie("");
    setComment("");
    setErrors({});
  }

  function handleBack() {
    setSubmittedData(null);
    handleReset();
  }

  if (submittedData) {
    return <Summary data={submittedData} onBack={handleBack} />;
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-4">
      <form
        onSubmit={handleSubmit}
        className="mx-auto max-w-xl overflow-hidden rounded-xl bg-white shadow-lg"
      >
        <header className="bg-gradient-to-r from-purple-700 to-indigo-600 px-6 py-6">
          <h1 className="text-2xl font-bold text-white">🎬 Movie Survey</h1>
        </header>

        <div className="px-6 py-6">
          <TextField
            label="ชื่อ"
            value={name}
            onChange={(event) => setName(event.target.value)}
            error={errors.name}
            placeholder="กรุณากรอกชื่อของคุณ"
          />

          <TextField
            label="อีเมล"
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            error={errors.email}
            placeholder="example@email.com"
          />

          <section className="mb-4">
            <h2 className="mb-3 text-sm font-semibold text-slate-800">
              เลือกหนังที่คุณชอบ <span className="text-red-500">*</span>
            </h2>

            <div className="space-y-3">
              {movies.map((movie) => (
                <MovieOption
                  key={movie.title}
                  movie={movie}
                  selectedMovie={selectedMovie}
                  onChange={(event) => setSelectedMovie(event.target.value)}
                />
              ))}
            </div>

            {errors.movie && (
              <p className="mt-1 text-xs text-red-500">{errors.movie}</p>
            )}
          </section>

          <section className="mb-4">
            <label className="mb-1 block text-sm font-semibold text-slate-800">
              ความคิดเห็นเกี่ยวกับหนัง
            </label>

            <textarea
              value={comment}
              onChange={(event) => setComment(event.target.value)}
              placeholder="พิมพ์ความคิดเห็นของคุณที่นี่..."
              className="h-24 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-purple-500"
            />
          </section>
        </div>

        <footer className="flex items-center justify-between border-t border-slate-200 px-6 py-4">
          <button
            type="button"
            onClick={handleReset}
            className="rounded-lg border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100"
          >
            รีเซ็ต
          </button>

          <button
            type="submit"
            className="rounded-lg bg-gradient-to-r from-purple-700 to-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:opacity-90"
          >
            ส่งแบบสำรวจ
          </button>
        </footer>
      </form>
    </main>
  );
}

export default SurveyForm;