"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Moon, Sun, Command, Menu, X, ArrowUpRight } from "lucide-react";
import { projects, github, resume, email } from "./data";

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  const [menu, setMenu] = useState(false);
  function open() {
    setQuery("");
    setMenu(false);
    dialog.current?.showModal();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialog.current?.open) dialog.current.close();
        else open();
      }
    }
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);
  const links = [
    ["Work", "/#work"],
    ["About", "/#about"],
    ["Contact", "/#contact"],
  ];
  const results = [
    ...links,
    ["All projects", "/projects"],
    ...projects.map((p) => [p.title, "/projects/" + p.slug]),
    ["Résumé", resume],
    ["GitHub", github],
    ["Certificates", "/#certificates"],
  ].filter(([title]) =>
    title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <header id="top">
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Link href="/" aria-label="Xavier home" className="logo">
        <svg
          viewBox="0 0 92 32"
          width="75"
          fill="none"
          stroke="currentColor"
          strokeWidth="5.6"
        >
          <path
            d="M3 29 16 4 29 29M10 21H22M28 3 51 29M51 3 28 29M57 29V5L72 23 87 5V29"
            strokeLinejoin="round"
          />
        </svg>
      </Link>
      <nav className={menu ? "shown" : ""}>
        {links.map(([l, h]) => (
          <Link key={l} href={h} onClick={() => setMenu(false)}>
            {l}
          </Link>
        ))}
      </nav>
      <div className="tools flex items-center gap-2">
        <button
          aria-label="Command palette"
          title="Search (Ctrl + K)"
          onClick={open}
        >
          <Command size={16} />K
        </button>
        <button
          aria-label="Toggle color theme"
          onClick={() => {
            const el = document.documentElement;
            el.dataset.theme = el.dataset.theme === "dark" ? "light" : "dark";
            try {
              localStorage.theme = el.dataset.theme;
            } catch {}
          }}
        >
          <Sun className="sun" />
          <Moon className="moon" />
        </button>
        <button
          aria-label="Menu"
          aria-expanded={menu}
          className="menu"
          onClick={() => setMenu(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </div>
      <dialog
        ref={dialog}
        aria-label="Quick navigation"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
      >
        <div className="p-5">
          <div className="flex">
            <input
              className="grow min-w-0"
              autoFocus
              placeholder="Find a page or project"
              aria-label="Search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter")
                  dialog.current?.querySelector("a")?.click();
              }}
            />
            <button aria-label="Close" onClick={() => dialog.current?.close()}>
              <X />
            </button>
          </div>
          {results.map(([l, h]) => (
            <Link
              className="row"
              key={l}
              href={h}
              onClick={() => dialog.current?.close()}
            >
              {l}
              <ArrowUpRight />
            </Link>
          ))}
          {!results.length && <p>No matches</p>}
        </div>
      </dialog>
    </header>
  );
}
export function Clock() {
  const [time, set] = useState("");
  useEffect(() => {
    const update = () =>
      set(
        new Date().toLocaleTimeString("en-US", {
          timeZone: "Asia/Manila",
          hour: "numeric",
          minute: "2-digit",
        }),
      );
    update();
    const timer = setInterval(update, 10000);
    return () => clearInterval(timer);
  }, []);
  return <span>Manila, PH · {time}</span>;
}
export function Contact() {
  const [draft, setDraft] = useState("");
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const url =
          "mailto:" +
          email +
          "?subject=" +
          encodeURIComponent("Portfolio inquiry from " + data.get("name")) +
          "&body=" +
          encodeURIComponent(
            data.get("message") +
              "\n\n" +
              data.get("name") +
              "\n" +
              data.get("email"),
          );
        setDraft(url);
        window.location.href = url;
      }}
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <label>
          Name
          <input name="name" autoComplete="name" required maxLength={80} />
        </label>
        <label>
          Email
          <input type="email" name="email" autoComplete="email" required />
        </label>
      </div>
      <label>
        Message
        <textarea name="message" rows={3} required maxLength={1200} />
      </label>
      <button className="primary">
        Open email draft <ArrowUpRight />
      </button>
      {draft && (
        <p>
          Send the draft from your email app. If it didn’t open, email me
          directly at {email}.
        </p>
      )}
    </form>
  );
}
