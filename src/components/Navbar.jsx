function Navbar({ search, setSearch }) {
  return (
    <header className="sticky top-0 z-50 bg-background-light/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-primary/10 px-6 lg:px-20 py-4">
      <div className="max-w-[1400px] mx-auto flex items-center justify-between gap-8">
        
       
        <div className="flex items-center gap-10">
          <div className="flex items-center gap-3">
            <div className="bg-primary text-background-dark p-1.5 rounded-lg flex items-center justify-center">
              <span className="material-symbols-outlined font-bold">
                movie_filter
              </span>
            </div>
            <h2 className="text-2xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              CineRank
            </h2>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            <a className="text-primary text-sm font-bold border-b-2 border-primary pb-1" href="#">
              Home
            </a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium" href="#">
              Rankings
            </a>
            <a className="text-slate-600 dark:text-slate-400 hover:text-primary text-sm font-medium" href="#">
              Profile
            </a>
          </nav>
        </div>

        
        <div className="flex-1 max-w-xl hidden lg:block">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary">
                search
              </span>
            </div>
            <input
              value={search}
  onChange={(e) => setSearch(e.target.value)}
  placeholder="Search movie titles..."
  className="w-full bg-slate-100 dark:bg-primary/5 border border-slate-200 dark:border-primary/20 rounded-xl py-2.5 pl-11 pr-4 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
        </div>

        
        <div className="flex items-center gap-5">
          <button className="text-slate-600 dark:text-slate-400 hover:text-primary">
            <span className="material-symbols-outlined">notifications</span>
          </button>

          <div className="h-10 w-10 rounded-full border-2 border-primary p-0.5">
            <img
              className="rounded-full w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAanmfY_ZHC8etKdteC7aIW2_AUCvZ5CF1GqsGMEf0mGZluhrRCioX1wfxhI17qZIWnrdpBtoo0SociqGBKHcTljZ2AODUQQ6KhqTt6OEXdGVH6ycpZBfODfFjLyqSkzcqiJjzZhGt1j7trjP2nwOryqESbwHM7KXiZYkZgnJBkOk9i7nfK2j4FzbFvy8f45DknHWhkfnDg97PhgJD_OdLC3pw1JZrbsyRpxwSvuxJrp0jUJMtzVaQeqsBMsKWDHRl9OZNrmnqqF9rd"
              alt="User avatar"
            />
          </div>
        </div>

      </div>
    </header>
  );
}

export default Navbar;