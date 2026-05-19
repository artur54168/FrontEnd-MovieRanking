function CategoryTabs() {
  const categories = [
    "All Time Top 100",
    "2024 New Releases",
    "Critics' Choice",
    "Indie Gems",
    "Hidden Classics"
  ];

  return (
    <div className="flex overflow-x-auto gap-4 pb-4 no-scrollbar border-b border-slate-200 dark:border-primary/10 mb-8">
      {categories.map((cat, idx) => (
        <button
          key={idx}
          className={`whitespace-nowrap px-6 py-2 rounded-full ${
            idx === 0
              ? "bg-primary text-background-dark font-bold"
              : "bg-slate-200 dark:bg-primary/5 text-slate-600 dark:text-slate-400 font-bold hover:bg-primary/20"
          } text-sm`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}

export default CategoryTabs;