"use client";
import { useState, useEffect, useRef } from "react";
import {
  Bell,
  MessageCircle,
  ChevronDown,
  ChevronRight,
  Plus,
  Search,
  Users,
  CalendarDays,
  Settings,
  LogOut,
  LayoutDashboard,
  Gamepad2,
  X,
  Check,
  ArrowRight,
  SlidersHorizontal,
  Send,
  UserRound,
  House,
  Info,
} from "lucide-react";
import { Logo, Crest } from "./identity";
import { roles, total, count, dateKey, thaiDate, sample } from "./data";

const nav = [
  ["home", "หน้าหลัก", House],
  ["teams", "ทีมของฉัน", Users],
  ["schedule", "ตารางซ้อม", CalendarDays],
  ["about", "เกี่ยวกับเรา", Info],
];
const key = "kpparena.demo.v1";
const asset = (path) => process.env.NEXT_PUBLIC_BASE_PATH + path;
function Modal({ title, close, children }) {
  const ref = useRef();
  useEffect(() => {
    ref.current.showModal();
  }, []);
  return (
    <dialog
      ref={ref}
      onCancel={close}
      onClick={(e) => {
        if (e.target === ref.current) close();
      }}
    >
      <section className="stack">
        <div className="row">
          <h2>{title}</h2>
          <button aria-label="ปิด" onClick={close}>
            <X />
          </button>
        </div>
        {children}
      </section>
    </dialog>
  );
}
function Input({ label, ...props }) {
  return (
    <label>
      {label}
      <input required maxLength={48} {...props} />
    </label>
  );
}
function Form({ submit, button, children }) {
  const [error, setError] = useState("");
  return (
    <form
      className="stack"
      onSubmit={(e) => {
        e.preventDefault();
        setError(
          submit(Object.fromEntries(new FormData(e.currentTarget))) || "",
        );
      }}
    >
      {children}
      {error && (
        <p role="alert" className="red">
          {error}
        </p>
      )}
      <button className="primary">{button}</button>
    </form>
  );
}
export default function App() {
  const [db, set] = useState(null),
    [page, route] = useState("home"),
    [popup, open] = useState(""),
    [menu, drop] = useState(false),
    [game, filter] = useState(-1),
    [q, search] = useState(""),
    [role, choose] = useState(-1),
    [selected, pick] = useState(0),
    [gid, select] = useState(0),
    [tab, switchTab] = useState(0),
    [msg, toast] = useState(""),
    [date, day] = useState(""),
    [current, focusMatch] = useState(0);
  useEffect(() => {
    let data;
    try {
      data = JSON.parse(localStorage.getItem(key));
    } catch {}
    set(data || sample());
    function change() {
      route(location.hash.slice(1) || "home");
      open("");
      drop(false);
      window.scrollTo(0, 0);
    }
    function outside(e) {
      if (!e.target.closest(".account")) drop(false);
    }
    function esc(e) {
      if (e.key === "Escape") drop(false);
    }
    change();
    window.addEventListener("hashchange", change);
    document.addEventListener("click", outside);
    document.addEventListener("keydown", esc);
    return () => {
      window.removeEventListener("hashchange", change);
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", esc);
    };
  }, []);
  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => toast(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [msg]);
  if (!db)
    return (
      <main className="wrap py-12">
        <Logo />
        <p>กำลังโหลดทีม…</p>
      </main>
    );
  const { users, games, teams, me, sessions, notes } = db,
    u = users[me],
    admin = u?.admin;
  const mine = teams.find((t) => t.members.some((m) => m.user === me)),
    captain = mine?.owner === me,
    team = teams[selected],
    g = games[gid],
    s = sessions[current];
  const player = db.player ?? 0;
  function go(dest) {
    drop(false);
    open("");
    location.hash = dest;
  }
  function save(text, dest) {
    try {
      localStorage.setItem(key, JSON.stringify(db));
    } catch {
      toast("บันทึกไม่ได้ กรุณาตรวจสอบพื้นที่เบราว์เซอร์");
    }
    set(structuredClone(db));
    open("");
    drop(false);
    if (text) toast(text);
    if (dest) go(dest);
  }
  function show(kind, i = 0) {
    drop(false);
    pick(i);
    open(kind);
  }
  function create() {
    if (!u) return go("login");
    if (mine) return go("teams");
    select(Math.max(game, 0));
    show("create");
  }
  function view(id) {
    db.me = id;
    switchTab(0);
    save("มุมมอง " + users[id].name, id === 1 ? "dashboard" : "home");
  }
  function note(user, text) {
    notes.unshift({ user, text });
  }
  const alerts = notes.filter((n) => n.user === me);
  const vacancies = (t) => games[t.game].slots.map((v, i) => v - count(t, i));
  const found = teams.filter(
    (t) =>
      (game < 0 || game === t.game) &&
      t.name.toLowerCase().includes(q.toLowerCase().trim()) &&
      vacancies(t).some((n, i) => n > 0 && (role < 0 || role === i)),
  );
  const title = (t) => (
    <span className="identity">
      <Crest i={t.crest} />
      <span>
        <strong>{t.name}</strong>
        <small>{games[t.game].name}</small>
      </span>
    </span>
  );
  function slots(t) {
    return (
      <div className="slots">
        {roles.map(
          (r, i) =>
            games[t.game].slots[i] > 0 && (
              <span key={r}>
                {r}{" "}
                <b>
                  {count(t, i)}/{games[t.game].slots[i]}
                </b>
              </span>
            ),
        )}
      </div>
    );
  }
  function gameSelect() {
    return (
      <label>
        เกม
        <select value={gid} onChange={(e) => select(+e.target.value)}>
          {games.map((v, i) => (
            <option key={i} value={i}>
              {v.name}
            </option>
          ))}
        </select>
      </label>
    );
  }
  function roleSelect(t) {
    return (
      <label>
        ตำแหน่ง
        <select
          name="role"
          defaultValue={t && vacancies(t)[role] > 0 ? role : undefined}
        >
          {roles.map(
            (r, i) =>
              (t ? vacancies(t) : g.slots)[i] > 0 && (
                <option value={i} key={i}>
                  {r}
                </option>
              ),
          )}
        </select>
      </label>
    );
  }
  function history(t) {
    const list = sessions.filter(
      (m) => m.matches.length && [m.home, m.away].includes(teams.indexOf(t)),
    );
    return (
      <>
        <h3>ประวัติการซ้อม</h3>
        {list.length ? list.map(match) : <p>ยังไม่มีผลการซ้อม</p>}
      </>
    );
  }
  function match(m) {
    const idx = sessions.indexOf(m),
      a = teams[m.home],
      b = teams[m.away];
    return (
      <article className="panel stack" key={idx}>
        <div className="row">
          <b>
            {thaiDate(m.date)} · {m.time} น.
          </b>
          <span className={m.status === 1 ? "red" : "muted"}>
            {["รอเริ่มซ้อม", "กำลังซ้อม", "จบการซ้อม"][m.status]}
          </span>
        </div>
        <div className="versus">
          {title(a)}
          <b className="red">VS</b>
          {title(b)}
        </div>
        {m.matches.map(([x, y], i) => (
          <div className="row result" key={i}>
            <span>แมตช์ {i + 1}</span>
            <b>
              {x} – {y}
            </b>
            <span>{x === y ? "เสมอ" : (x > y ? a : b).name + " ชนะ"}</span>
          </div>
        ))}
        {admin &&
          m.status < 2 &&
          (m.status === 0 ? (
            <button
              className="primary"
              onClick={() => {
                m.status = 1;
                save("เริ่มซ้อมแล้ว");
              }}
            >
              เริ่มซ้อม
            </button>
          ) : (
            <div className="row">
              <button
                className="primary"
                onClick={() => {
                  focusMatch(idx);
                  show("score");
                }}
              >
                <Plus />
                เพิ่มแมตช์
              </button>
              <button
                className="red"
                onClick={() => {
                  focusMatch(idx);
                  show("finish");
                }}
              >
                จบการซ้อม
              </button>
            </div>
          ))}
      </article>
    );
  }
  const teamList = (
    <>
      <div className="filters">
        {["ทุกเกม", ...games.map((v) => v.short)].map((v, i) => (
          <button
            key={i}
            className={game === i - 1 ? "chosen" : ""}
            onClick={() => filter(i - 1)}
          >
            {i ? <img src={asset(games[i - 1].img)} alt="" /> : <Gamepad2 />}
            {v}
          </button>
        ))}
      </div>
      <div className="heading">
        <h2>
          ทีมที่เปิดรับสมาชิก <span>{found.length}</span>
        </h2>
        <div className="tools">
          <div className="search">
            <Search />
            <input
              type="search"
              placeholder="ค้นหาทีม"
              aria-label="ค้นหาทีม"
              value={q}
              onChange={(e) => search(e.target.value)}
            />
          </div>
          <button
            className={"secondary " + (role >= 0 ? "active" : "")}
            onClick={() => show("filter")}
          >
            <SlidersHorizontal />
            {roles[role] || "ตัวกรอง"}
          </button>
        </div>
      </div>
      <div className="cards">
        {found.map((t) => {
          const i = teams.indexOf(t),
            v = games[t.game],
            pending = t.requests.some((r) => r.user === me);
          return (
            <article className="card" key={i}>
              <div
                className="cover"
                style={{ backgroundImage: "url(" + asset(v.img) + ")" }}
              >
                <span>
                  <i />
                  เปิดรับอีก {total(v) - t.members.length} คน
                </span>
              </div>
              <div className="cardbody">
                {title(t)}
                <div className="row">
                  <span className="inline-flex gap-2 items-center">
                    <Users size={17} />
                    สมาชิก {t.members.length}/{total(v)} คน
                  </span>
                  <button className="join" onClick={() => show("team", i)}>
                    {pending ? "รออนุมัติ" : mine || admin ? "ดูทีม" : "ขอเข้าทีม"}
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {!found.length && (
        <div className="panel stack">
          <p>ไม่พบทีมที่ตรงกับเงื่อนไข</p>
          <button
            onClick={() => {
              filter(-1);
              search("");
              choose(-1);
            }}
          >
            ล้างตัวกรอง
          </button>
        </div>
      )}
    </>
  );
  const home = (
    <>
      <section className="hero">
        <div>
          <h1>
            ค้นหาทีม<span>ที่ใช่</span> แล้วไปให้สุด
          </h1>
          <p>รวมทีมอีสปอร์ต ค้นหาเพื่อนร่วมทีม และนัดซ้อมในที่เดียว</p>
          <button
            className="primary"
            onClick={admin ? () => go("dashboard") : create}
          >
            {admin || mine ? <Users /> : <Plus />}
            {admin ? "จัดการการซ้อม" : mine ? "ทีมของฉัน" : "สร้างทีม"}
          </button>
        </div>
      </section>
      {teamList}
    </>
  );
  const personal = (
    <div className="stack">
      <h1>ทีมของฉัน</h1>
      {mine ? (
        <>
          <section className="panel stack">
            <div className="row">
              {title(mine)}
              <b>{mine.ready ? "พร้อมซ้อม" : "ยังไม่พร้อม"}</b>
            </div>
            {slots(mine)}
            {mine.members.map((m) => (
              <div className="row" key={m.user}>
                <b>
                  {users[m.user].name}
                  {m.user === mine.owner ? " · หัวหน้าทีม" : ""}
                </b>
                {roles[m.role]}
              </div>
            ))}
            {captain && (
              <>
                <button
                  className="primary"
                  disabled={vacancies(mine)[0] > 0}
                  onClick={() => {
                    mine.ready = !mine.ready;
                    save("อัปเดตสถานะทีมแล้ว");
                  }}
                >
                  {mine.ready ? "ยกเลิกสถานะพร้อม" : "พร้อมซ้อม"}
                </button>
                {vacancies(mine)[0] > 0 && (
                  <p>ต้องมีผู้เล่นหลักอีก {vacancies(mine)[0]} คน จึงจะกดพร้อมซ้อมได้</p>
                )}
                <h3>คำขอเข้าทีม ({mine.requests.length})</h3>
                {mine.requests.map((r) => (
                  <div key={r.user} className="row wraprow">
                    <span>
                      {users[r.user].name} · {roles[r.role]}
                    </span>
                    <div className="flex gap-4">
                      <button
                        className="red"
                        onClick={() => {
                          mine.requests.splice(mine.requests.indexOf(r), 1);
                          note(r.user, mine.name + " ปฏิเสธคำขอ");
                          save("ปฏิเสธแล้ว");
                        }}
                      >
                        ปฏิเสธ
                      </button>
                      <button
                        className="primary"
                        disabled={!vacancies(mine)[r.role]}
                        onClick={() => {
                          mine.members.push(r);
                          teams.forEach(
                            (t) =>
                              (t.requests = t.requests.filter(
                                (x) => x.user !== r.user,
                              )),
                          );
                          note(r.user, "คุณได้เข้าร่วม " + mine.name);
                          save("อนุมัติแล้ว");
                        }}
                      >
                        อนุมัติ
                      </button>
                    </div>
                  </div>
                ))}
              </>
            )}
            <button className="secondary" onClick={() => show("chat")}>
              <MessageCircle />
              แชตทีม
            </button>
          </section>
          {history(mine)}
        </>
      ) : (
        <section className="panel stack">
          <h3>คุณยังไม่มีทีม</h3>
          {teams
            .filter((t) => t.requests.some((r) => r.user === me))
            .map((t) => (
              <div className="row" key={t.name}>
                {title(t)}รออนุมัติ
              </div>
            ))}
          <button className="primary" onClick={() => go("home")}>
            ค้นหาทีม
          </button>
          <button className="secondary" onClick={create}>
            สร้างทีม
          </button>
        </section>
      )}
    </div>
  );

  const list = sessions
    .filter((m) => !date || m.date === date)
    .sort(
      (a, b) =>
        a.status - b.status || (a.date + a.time).localeCompare(b.date + b.time),
    );
  const schedule = (
    <div className="stack">
      <div className="row wraprow">
        <h1>ตารางซ้อม</h1>
        {admin && (
          <button
            className="primary"
            onClick={() => {
              select(0);
              show("schedule");
            }}
          >
            <Plus />
            จัดตารางซ้อม
          </button>
        )}
      </div>
      <div className="flex gap-3 items-center">
        <input
          type="date"
          aria-label="วันที่ซ้อม"
          value={date}
          onChange={(e) => day(e.target.value)}
        />
        <button onClick={() => day("")}>ทุกวัน</button>
      </div>
      {list.length ? list.map(match) : <p>ยังไม่มีรายการซ้อมในวันนี้</p>}
    </div>
  );
  const dashboard = (
    <div className="stack">
      <h1>แดชบอร์ด Admin</h1>
      <div className="filters">
        {["การซ้อม", "เกม", "ทีมทั้งหมด", "ผู้ใช้ทั้งหมด"].map((v, i) => (
          <button
            key={i}
            className={tab === i ? "chosen" : ""}
            onClick={() => switchTab(i)}
          >
            {v}
          </button>
        ))}
      </div>
      {
        [
          schedule,
          <section key="games" className="panel stack">
            <button className="primary" onClick={() => show("game")}>
              <Plus />
              เพิ่มเกม
            </button>
            {games.map((v) => (
              <div className="row wraprow" key={v.name}>
                <b>{v.name}</b>
                <span>
                  {v.slots.map((n, i) => roles[i] + " " + n).join(" · ")}
                </span>
              </div>
            ))}
          </section>,
          <section key="teams" className="panel stack">
            {teams.map((t, i) => (
              <button className="row" key={i} onClick={() => show("team", i)}>
                {title(t)}
                <span>{t.ready ? "พร้อมซ้อม" : "ยังไม่พร้อม"} ›</span>
              </button>
            ))}
          </section>,
          <section key="users" className="panel stack">
            {users.map((v) => (
              <div className="row wraprow" key={v.email}>
                <strong>{v.name}</strong>
                {v.email}
              </div>
            ))}
          </section>,
        ][tab]
      }
    </div>
  );
  const register = page === "register";
  const auth = (
    <section className="panel stack">
      <h1>{register ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}</h1>
      <p>โหมดทดลอง ใช้อีเมลและรหัสผ่านสมมติ ระบบไม่เก็บหรือตรวจรหัสผ่าน</p>
      <Form
        button={register ? "สมัครสมาชิก" : "เข้าสู่ระบบ"}
        submit={(p) => {
          let id = users.findIndex((v) => v.email === p.email.toLowerCase());
          if (register) {
            if (!p.name.trim()) return "กรุณากรอกชื่อ";
            if (id >= 0) return "อีเมลนี้ถูกใช้แล้ว";
            id =
              users.push({
                email: p.email.toLowerCase(),
                name: p.name.trim(),
              }) - 1;
          }
          if (id < 0) return "ไม่พบผู้ใช้ กรุณาสมัครสมาชิก";
          db.me = id;
          if (!users[id].admin) db.player = id;
          save("ยินดีต้อนรับ " + users[id].name, "home");
        }}
      >
        {register && <Input label="ชื่อผู้เล่น" name="name" />}
        <Input
          label="อีเมล"
          name="email"
          type="email"
          placeholder="player@example.com"
        />
        <Input label="รหัสผ่านจำลอง" type="password" autoComplete="off" />
      </Form>
      <button onClick={() => go(register ? "login" : "register")}>
        {register ? "มีบัญชีแล้ว เข้าสู่ระบบ" : "ยังไม่มีบัญชี สมัครสมาชิก"}
      </button>
      <button className="secondary" onClick={() => view(player)}>
        เข้าใช้บัญชีตัวอย่าง
      </button>
    </section>
  );
  const settings = (
    <section className="panel stack">
      <h1>ตั้งค่าโปรไฟล์</h1>
      <Form
        button="บันทึก"
        submit={(p) => {
          if (!p.name.trim()) return "กรุณากรอกชื่อ";
          u.name = p.name.trim();
          save("บันทึกแล้ว", "home");
        }}
      >
        <Input label="ชื่อผู้เล่น" name="name" defaultValue={u?.name} />
        <p>{u?.email}</p>
      </Form>
    </section>
  );
  const about = (
    <section className="panel stack">
      <h1>เกี่ยวกับ KPPARENA</h1>
      <p>
        KPPARENA ช่วยให้นักเรียนที่ชอบอีสปอร์ตค้นหาเพื่อนร่วมทีมและฝึกซ้อมกับทีมอื่นได้ตามเกมที่เล่น
      </p>
      <h3>เริ่มต้นอย่างไร</h3>
      <p>
        เลือกเกมแล้วส่งคำขอตามตำแหน่งที่ว่าง หรือสร้างทีมของคุณเอง เมื่อผู้เล่นหลักครบ
        หัวหน้าทีมกดพร้อมซ้อมเพื่อให้ผู้ดูแลจัดคู่และกำหนดเวลา
      </p>
      <p>ดูวันนัดได้ที่ตารางซ้อม และย้อนดูคะแนนแต่ละแมตช์ได้ที่ทีมของฉัน</p>
      <button className="primary" onClick={() => go("home")}>
        ค้นหาทีม
        <ArrowRight />
      </button>
    </section>
  );
  const pages = {
    home,
    teams: !u ? auth : admin ? dashboard : personal,
    about,
    schedule,
    login: auth,
    register: auth,
    settings: u ? settings : auth,
    dashboard: admin ? dashboard : u ? personal : auth,
  };
  const ready = teams
    .map((t, i) => ({ ...t, i }))
    .filter((t) => t.game === gid && t.ready);
  const leader =
    teams.find((t) => t.requests.some((r) => r.user === player))?.owner ??
    teams.find((t) => t.members.some((m) => m.user === player))?.owner ??
    teams[0].owner;
  const modals = {
    filter: [
      "กรองตามตำแหน่ง",
      <div key="filter" className="stack">
        {["ทุกตำแหน่ง", ...roles].map((v, i) => (
          <button
            className="row"
            key={i}
            onClick={() => {
              choose(i - 1);
              open("");
            }}
          >
            {v}
            {role === i - 1 && <Check />}
          </button>
        ))}
      </div>,
    ],
    team: [
      "รายละเอียดทีม",
      <div className="stack" key="team">
        {title(team)}
        {slots(team)}
        <p>หัวหน้าทีม · {users[team.owner].name}</p>
        {admin ? (
          history(team)
        ) : mine ? (
          <button className="secondary" onClick={() => go("teams")}>
            ทีมของฉัน
          </button>
        ) : !u ? (
          <button className="primary" onClick={() => go("login")}>
            เข้าสู่ระบบเพื่อขอเข้าทีม
          </button>
        ) : team.requests.some((r) => r.user === me) ? (
          <button
            className="red"
            onClick={() => {
              team.requests = team.requests.filter((r) => r.user !== me);
              save("ยกเลิกคำขอแล้ว");
            }}
          >
            ยกเลิกคำขอ
          </button>
        ) : (
          <Form
            button="ส่งคำขอเข้าทีม"
            submit={(p) => {
              team.requests.push({ user: me, role: +p.role });
              note(team.owner, u.name + " ขอเข้าร่วม " + team.name);
              save("ส่งคำขอแล้ว รอหัวหน้าทีมอนุมัติ");
            }}
          >
            {roleSelect(team)}
          </Form>
        )}
      </div>,
    ],
    create: [
      "สร้างทีม",
      <Form
        key="create"
        button="สร้างทีม"
        submit={(p) => {
          if (
            !p.name.trim() ||
            teams.some(
              (t) => t.name.toLowerCase() === p.name.trim().toLowerCase(),
            )
          )
            return "กรุณาใช้ชื่อทีมอื่น";
          teams.push({
            name: p.name.trim(),
            owner: me,
            game: gid,
            ready: false,
            crest: teams.length,
            requests: [],
            chat: [],
            members: [{ role: +p.role, user: me }],
          });
          teams.forEach(
            (t) => (t.requests = t.requests.filter((r) => r.user !== me)),
          );
          save("สร้างทีมสำเร็จ", "teams");
        }}
      >
        {gameSelect()}
        <p>
          รวม {total(g)} คน ·{" "}
          {g.slots.map((n, i) => roles[i] + " " + n).join(" · ")}
        </p>
        <Input name="name" label="ชื่อทีม" maxLength={32} />
        {roleSelect()}
      </Form>,
    ],
    game: [
      "เพิ่มเกม",
      <Form
        key="game"
        button="เพิ่มเกม"
        submit={(p) => {
          const name = p.name.trim();
          if (
            !name ||
            games.some((v) => v.name.toLowerCase() === name.toLowerCase())
          )
            return "กรุณาใช้ชื่อเกมอื่น";
          games.push({
            name,
            short: name,
            img: "/arena.webp",
            slots: roles.map((r) => +p[r]),
          });
          save("เพิ่มเกมแล้ว");
        }}
      >
        <Input label="ชื่อเกม" name="name" />
        {roles.map((r, i) => (
          <Input
            key={r}
            label={r}
            name={r}
            type="number"
            min={i ? 0 : 1}
            max={50}
            defaultValue={i ? 1 : 5}
          />
        ))}
      </Form>,
    ],
    schedule: [
      "จัดตารางซ้อม",
      <Form
        key="schedule"
        button="บันทึกตารางซ้อม"
        submit={(p) => {
          const home = +p.home,
            away = +p.away;
          if (home === away || ready.length < 2)
            return "เลือกสองทีมที่แตกต่างกันและพร้อมซ้อม";
          if (new Date(p.date + "T" + p.time + ":00+07:00") <= new Date())
            return "เลือกเวลาในอนาคต";
          if (
            sessions.some(
              (m) =>
                m.date === p.date &&
                m.time === p.time &&
                [m.home, m.away].some((id) => [home, away].includes(id)),
            )
          )
            return "ทีมมีนัดในเวลานี้แล้ว";
          sessions.push({
            home,
            away,
            date: p.date,
            time: p.time,
            status: 0,
            matches: [],
          });
          [home, away].forEach((id) =>
            teams[id].members.forEach((m) =>
              note(m.user, "นัดซ้อม " + thaiDate(p.date) + " " + p.time + " น."),
            ),
          );
          day("");
          save("จัดตารางซ้อมแล้ว");
        }}
      >
        {gameSelect()}
        {ready.length < 2 && <p>เกมนี้มีทีมพร้อมซ้อมไม่ถึง 2 ทีม</p>}
        {["home", "away"].map((v, i) => (
          <label key={v + gid}>
            ทีม {i + 1}
            <select required name={v} defaultValue={ready[i]?.i}>
              {ready.map((t) => (
                <option key={t.i} value={t.i}>
                  {t.name}
                </option>
              ))}
            </select>
          </label>
        ))}
        <Input label="วันที่" type="date" name="date" min={dateKey()} />
        <Input label="เวลาไทย" type="time" name="time" />
      </Form>,
    ],
    score: [
      "แมตช์ที่ " + (s.matches.length + 1),
      <Form
        key="score"
        button="บันทึกคะแนน"
        submit={(p) => {
          s.matches.push([+p.a, +p.b]);
          save("บันทึกผลแล้ว");
        }}
      >
        <Input
          label={teams[s.home].name}
          name="a"
          type="number"
          min="0"
          max="9999"
        />
        <Input
          label={teams[s.away].name}
          name="b"
          type="number"
          min="0"
          max="9999"
        />
        <p>ทีมที่ได้คะแนนมากกว่าจะเป็นผู้ชนะ คะแนนเท่ากันถือว่าเสมอ</p>
      </Form>,
    ],
    finish: [
      "จบการซ้อม?",
      <button
        key="end"
        className="primary"
        onClick={() => {
          s.status = 2;
          save("จบการซ้อมแล้ว");
        }}
      >
        ยืนยันจบการซ้อม
      </button>,
    ],
    notices: [
      "การแจ้งเตือน",
      alerts.length ? (
        alerts.map((n, i) => <p key={i}>{n.text}</p>)
      ) : (
        <p key="empty">ยังไม่มีการแจ้งเตือน</p>
      ),
    ],
    chat: [
      "แชตทีม",
      mine ? (
        <div key="chat" className="stack">
          <h3>{mine.name}</h3>
          {mine.chat.slice(-30).map((m, i) => (
            <p key={i}>
              <b>{users[m.user].name}</b> {m.text}
            </p>
          ))}
          <form
            className="flex gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              const text = e.target.message.value.trim();
              if (text) {
                mine.chat.push({ user: me, text });
                save();
                open("chat");
                e.target.reset();
              }
            }}
          >
            <input
              name="message"
              aria-label="ข้อความ"
              placeholder="ส่งข้อความ"
              maxLength={300}
            />
            <button aria-label="ส่ง" className="primary">
              <Send />
            </button>
          </form>
        </div>
      ) : (
        <p key="none">แชตสำหรับสมาชิกทีม กรุณาเข้าร่วมทีมก่อน</p>
      ),
    ],
  };
  return (
    <>
      <header>
        <div className="wrap row">
          <Logo />
          <nav>
            {nav.map(([id, label, Icon]) => (
              <a key={id} className={page === id ? "here" : ""} href={"#" + id}>
                <Icon />
                {label}
              </a>
            ))}
          </nav>
          {u ? (
            <div className="actions">
              <button aria-label="แชต" onClick={() => show("chat")}>
                <MessageCircle />
              </button>
              <button
                className="relative"
                aria-label="แจ้งเตือน"
                onClick={() => show("notices")}
              >
                <Bell />
                {!!alerts.length && <i />}
              </button>
              <div className="account">
                <button
                  aria-label="โปรไฟล์"
                  aria-expanded={menu}
                  onClick={() => drop(!menu)}
                >
                  <span className="avatar" />
                  <ChevronDown size={16} />
                </button>
                {menu && (
                  <div className="dropdown">
                    <strong>{u.name}</strong>
                    <button onClick={() => go("dashboard")}>
                      <LayoutDashboard />
                      แดชบอร์ด
                    </button>
                    <button onClick={() => go("settings")}>
                      <Settings />
                      ตั้งค่า
                    </button>
                    <small>สลับมุมมองทดลอง</small>
                    {[
                      [player, "ผู้เล่น"],
                      [leader, "หัวหน้าทีม"],
                      [1, "Admin"],
                    ].map(([id, label]) => (
                      <button key={label} onClick={() => view(id)}>
                        <UserRound />
                        {label}
                        {me === id && <Check />}
                      </button>
                    ))}
                    <button
                      className="red"
                      onClick={() => {
                        db.me = null;
                        save("", "login");
                      }}
                    >
                      <LogOut />
                      ออกจากระบบ
                    </button>
                  </div>
                )}
              </div>
            </div>
          ) : (
            <button className="primary" onClick={() => go("login")}>
              เข้าสู่ระบบ
            </button>
          )}
        </div>
      </header>
      <main className={"wrap " + (page === "home" ? "" : "inside")} key={page}>
        {pages[page] || home}
      </main>
      <footer>
        <div className="wrap row wraprow">
          <Logo />
          <span>โหมดทดลอง · ข้อมูลเก็บในเบราว์เซอร์นี้</span>
          <a href="#about">เกี่ยวกับเรา</a>
        </div>
      </footer>
      {popup && (
        <Modal key={popup} title={modals[popup][0]} close={() => open("")}>
          {modals[popup][1]}
        </Modal>
      )}
      {msg && (
        <div className="toast" role="status">
          {msg}
        </div>
      )}
    </>
  );
}
