const Header = () => {
  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-lg font-bold text-slate-800">Liquor Management System</h1>
        <span className="text-xs font-semibold text-slate-800 bg-slate-200 py-1 px-3 rounded-full">
          Booze Inc.
        </span>
      </div>
    </header>
  );
};

export default Header;
