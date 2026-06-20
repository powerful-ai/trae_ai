import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, User, LogOut, Compass } from "lucide-react";
import { useStore } from "@/store/useStore";

const navLinks = [
  { label: "首页", path: "/" },
  { label: "课程", path: "/courses" },
  { label: "仪表盘", path: "/dashboard" },
  { label: "推荐", path: "/recommend" },
  { label: "社区", path: "/community" },
];

export default function Header() {
  const { user, logout } = useStore();
  const navigate = useNavigate();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 border-b-2 border-ink/10 bg-parchment-100/90 backdrop-blur-sm">
      <div className="container flex h-16 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 text-ink">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-parchment-100">
            <Compass size={20} strokeWidth={2.5} />
          </div>
          <span className="font-display text-xl font-bold tracking-tight">LinguaJourney</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`rounded-full px-4 py-2 text-sm font-medium transition ${
                isActive(link.path)
                  ? "bg-ink text-parchment-100"
                  : "text-ink hover:bg-ink/5"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          {user ? (
            <>
              <Link
                to="/profile"
                className="flex items-center gap-2 rounded-full border-2 border-ink/10 px-4 py-2 text-sm font-medium text-ink hover:border-ink/30"
              >
                <User size={16} />
                {user.username}
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/");
                }}
                className="rounded-full p-2 text-ink hover:bg-ink/5"
                aria-label="退出登录"
              >
                <LogOut size={18} />
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="rounded-full px-4 py-2 text-sm font-medium text-ink hover:bg-ink/5"
              >
                登录
              </Link>
              <Link
                to="/register"
                className="rounded-full bg-ink px-5 py-2 text-sm font-medium text-parchment-100 shadow-paper hover:shadow-float"
              >
                注册
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="rounded-full p-2 text-ink md:hidden"
          aria-label="菜单"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {open && (
        <div className="border-t-2 border-ink/10 bg-parchment-100 px-4 py-4 md:hidden animate-fade-in">
          <nav className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setOpen(false)}
                className={`rounded-2xl px-4 py-3 text-sm font-medium ${
                  isActive(link.path)
                    ? "bg-ink text-parchment-100"
                    : "text-ink hover:bg-ink/5"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t-2 border-ink/10 pt-4">
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setOpen(false)}
                  className="flex items-center gap-2 rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-ink/5"
                >
                  <User size={16} />
                  {user.username}
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setOpen(false);
                    navigate("/");
                  }}
                  className="flex items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-medium text-terracotta hover:bg-terracotta/10"
                >
                  <LogOut size={16} />
                  退出登录
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-sm font-medium text-ink hover:bg-ink/5"
                >
                  登录
                </Link>
                <Link
                  to="/register"
                  onClick={() => setOpen(false)}
                  className="rounded-2xl bg-ink px-4 py-3 text-center text-sm font-medium text-parchment-100"
                >
                  注册
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
