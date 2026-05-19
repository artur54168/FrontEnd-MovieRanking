function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-background-dark border-t border-slate-200 dark:border-primary/10 py-12 px-6 lg:px-20 mt-12">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        
       
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-primary text-background-dark p-1 rounded flex items-center justify-center">
              <span className="material-symbols-outlined font-bold text-[18px]">
                movie_filter
              </span>
            </div>
            <h2 className="text-xl font-black tracking-tighter text-slate-900 dark:text-white uppercase">
              CineRank
            </h2>
          </div>
          <p className="text-slate-500 text-sm leading-relaxed">
            The ultimate destination for film enthusiasts to discover, rank, and
            discuss the world's greatest cinematic achievements.
          </p>
        </div>

      
        <div>
          <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-6 uppercase tracking-wider">
            Platform
          </h4>
          <ul className="space-y-3 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Browse Movies</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Top 250</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Member Stats</a></li>
          </ul>
        </div>

      
        <div>
          <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-6 uppercase tracking-wider">
            Community
          </h4>
          <ul className="space-y-3 text-slate-500 text-sm">
            <li><a href="#" className="hover:text-primary transition-colors">Reviewers</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Discussion Forums</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Events</a></li>
            <li><a href="#" className="hover:text-primary transition-colors">Pro Members</a></li>
          </ul>
        </div>

        
        <div>
          <h4 className="text-slate-900 dark:text-white font-bold text-sm mb-6 uppercase tracking-wider">
            Connect
          </h4>
          <div className="flex gap-4 mb-6">
            <a href="#" className="h-10 w-10 rounded-lg bg-slate-200 dark:bg-primary/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-background-dark transition-all">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a href="#" className="h-10 w-10 rounded-lg bg-slate-200 dark:bg-primary/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-background-dark transition-all">
              <span className="material-symbols-outlined">alternate_email</span>
            </a>
            <a href="#" className="h-10 w-10 rounded-lg bg-slate-200 dark:bg-primary/5 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:bg-primary hover:text-background-dark transition-all">
              <span className="material-symbols-outlined">share</span>
            </a>
          </div>
          <p className="text-xs text-slate-500">
            © 2024 CineRank Media. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}

export default Footer;