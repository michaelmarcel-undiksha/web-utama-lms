"use client";

import { useMemo, useState } from "react";
import {
  LEARNING_MODULES,
  type TopicCategory,
  type DifficultyLevel,
} from "@/data/modules";
import { CodeBlock } from "@/components/CodeBlock";
import {
  BookOpen,
  Clock,
  ExternalLink,
  Filter,
  Search,
  CheckCircle2,
} from "lucide-react";

const TOPIC_OPTIONS: ("Semua" | TopicCategory)[] = [
  "Semua",
  "OOP",
  "UML/ERD",
  "Git & GitHub",
  "Web Tim",
];

const LEVEL_OPTIONS: ("Semua" | DifficultyLevel)[] = [
  "Semua",
  "Konsep",
  "Prinsip",
  "Prosedural",
];

const LEVEL_BADGE: Record<DifficultyLevel, string> = {
  Konsep: "border-cyan-400/35 bg-cyan-500/10 text-cyan-300",
  Prinsip: "border-violet-400/35 bg-violet-500/10 text-violet-300",
  Prosedural: "border-emerald-400/35 bg-emerald-500/10 text-emerald-300",
};

interface ModulesClientProps {
  initialTopic?: string;
}

export function ModulesClient({ initialTopic }: ModulesClientProps) {
  const validInitialTopic = TOPIC_OPTIONS.includes(
    initialTopic as "Semua" | TopicCategory
  )
    ? (initialTopic as "Semua" | TopicCategory)
    : "Semua";

  const [selectedTopic, setSelectedTopic] = useState<"Semua" | TopicCategory>(
    validInitialTopic
  );
  const [selectedLevel, setSelectedLevel] = useState<"Semua" | DifficultyLevel>(
    "Semua"
  );
  const [searchQuery, setSearchQuery] = useState("");

  const filteredModules = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return LEARNING_MODULES.filter(
      (mod) => selectedTopic === "Semua" || mod.topic === selectedTopic
    )
      .map((mod) => {
        const filteredLessons = mod.lessons.filter((lesson) => {
          const matchesLevel =
            selectedLevel === "Semua" || lesson.level === selectedLevel;
          const matchesQuery =
            !query ||
            lesson.title.toLowerCase().includes(query) ||
            lesson.summary.toLowerCase().includes(query) ||
            lesson.code.toLowerCase().includes(query);
          return matchesLevel && matchesQuery;
        });

        return {
          ...mod,
          lessons: filteredLessons,
        };
      })
      .filter((mod) => mod.lessons.length > 0);
  }, [selectedTopic, selectedLevel, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Filter Controls */}
      <div className="neon-card rounded-2xl p-5 space-y-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 text-sm font-semibold text-white">
            <Filter className="h-4 w-4 text-cyan-400" />
            <span>Filter Materi &amp; Tingkat Kesulitan</span>
          </div>

          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari topik atau snippet kode..."
              className="w-full rounded-xl border border-slate-700 bg-slate-900/90 py-2 pl-9 pr-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {/* Topic Filter */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Topik Materi
            </p>
            <div className="flex flex-wrap gap-2">
              {TOPIC_OPTIONS.map((topic) => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setSelectedTopic(topic)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    selectedTopic === topic
                      ? "bg-cyan-400 text-slate-950 font-bold shadow-[0_0_14px_rgba(34,211,238,0.3)]"
                      : "border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-cyan-400/40 hover:text-white"
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>

          {/* Difficulty Level Filter */}
          <div className="space-y-2">
            <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
              Tingkat Kesulitan
            </p>
            <div className="flex flex-wrap gap-2">
              {LEVEL_OPTIONS.map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setSelectedLevel(level)}
                  className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all cursor-pointer ${
                    selectedLevel === level
                      ? "bg-violet-400 text-slate-950 font-bold shadow-[0_0_14px_rgba(167,139,250,0.3)]"
                      : "border border-slate-700 bg-slate-900/80 text-slate-300 hover:border-violet-400/40 hover:text-white"
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Modules List */}
      {filteredModules.length === 0 ? (
        <div className="neon-card rounded-2xl p-10 text-center space-y-3">
          <p className="text-lg font-semibold text-white">
            Tidak ada materi yang cocok dengan filter saat ini.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedTopic("Semua");
              setSelectedLevel("Semua");
              setSearchQuery("");
            }}
            className="rounded-lg border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs font-mono text-cyan-300 hover:bg-cyan-500/20 cursor-pointer"
          >
            Reset Filter
          </button>
        </div>
      ) : (
        <div className="space-y-10">
          {filteredModules.map((mod) => (
            <section
              key={mod.id}
              className="neon-card rounded-2xl p-6 sm:p-8 space-y-6"
            >
              <div className="flex flex-col gap-4 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-start lg:justify-between">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="rounded-md border border-cyan-400/30 bg-cyan-500/10 px-2.5 py-0.5 text-xs font-mono font-bold text-cyan-300">
                      MODUL {mod.number}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-mono text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      {mod.estimatedTime}
                    </span>
                  </div>
                  <h2 className="text-2xl font-bold text-white">{mod.title}</h2>
                  <p className="text-sm font-medium text-cyan-300/90">
                    {mod.subtitle}
                  </p>
                  <p className="max-w-3xl text-sm text-slate-300 leading-relaxed">
                    {mod.description}
                  </p>
                </div>

                <a
                  href={mod.lmsTaskUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/10 px-4 py-2.5 text-xs font-mono font-semibold text-emerald-300 transition-all hover:bg-emerald-500/20"
                >
                  <BookOpen className="h-4 w-4" />
                  <span>{mod.lmsTaskTitle}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="grid gap-6">
                {mod.lessons.map((lesson) => (
                  <article
                    key={lesson.id}
                    className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 space-y-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-bold text-white">
                        {lesson.title}
                      </h3>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-mono ${
                          LEVEL_BADGE[lesson.level]
                        }`}
                      >
                        {lesson.level}
                      </span>
                    </div>

                    <p className="text-sm text-slate-300 leading-relaxed">
                      {lesson.summary}
                    </p>

                    <ul className="space-y-1.5">
                      {lesson.points.map((pt) => (
                        <li
                          key={pt}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-cyan-400 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <CodeBlock
                      code={lesson.code}
                      language={lesson.codeLanguage}
                      title={lesson.codeTitle}
                    />
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
