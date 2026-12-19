export const roles = ["ผู้เล่นหลัก", "ตัวสำรอง", "โค้ช"];
export const total = (g) => g.slots.reduce((a, b) => a + b, 0);
export const count = (t, i) => t.members.filter((m) => m.role === i).length;
export const dateKey = (offset = 0) =>
  new Date(Date.now() + 7 * 3600000 + offset * 86400000)
    .toISOString()
    .slice(0, 10);
export const thaiDate = (d) =>
  new Date(d + "T12:00:00").toLocaleDateString("th-TH", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export function sample() {
  const games = [
    {
      name: "Mobile Legends: Bang Bang",
      short: "MLBB",
      img: "/mlbb.webp",
      slots: [5, 1, 1],
    },
    {
      name: "eFootball Mobile",
      short: "eFootball",
      img: "/efootball-mobile.webp",
      slots: [1, 1, 1],
    },
    {
      name: "Street Fighter 6",
      short: "Street Fighter 6",
      img: "/streetfighter6.webp",
      slots: [1, 1, 1],
    },
    {
      name: "Assetto Corsa",
      short: "Assetto Corsa",
      img: "/assettocorsa.webp",
      slots: [2, 1, 1],
    },
  ];
  const users = [
    { name: "Krit", email: "player@example.com" },
    { name: "Admin", email: "admin@example.com", admin: true },
  ];
  const names = [
    "Night Wolves",
    "Blue Phoenix",
    "Crimson Fang",
    "Apex Racing",
    "Nova Esports",
    "Storm United",
    "KPP Titans",
    "Sky Breakers",
  ];
  const teams = names.map((name, i) => {
    const game = [0, 1, 2, 3, 0, 1, 0, 0][i];
    const members = [
      [0, 0, 0, 0, 1],
      [0, 2],
      [0],
      [0, 0],
      [0, 0, 0, 2],
      [0],
      [0, 0, 0, 0, 0, 1],
      [0, 0, 0, 0, 0, 2],
    ][i].map((role, j) => {
      const user = users.length;
      users.push({
        name:
          ["Ryu", "Jin", "Moss", "Ice", "Win", "Beam", "Max", "Aom"][i] +
          ["", "Z", "X", "Pro", "GG", "One"][j],
        email: "p" + user + "@example.com",
      });
      return { user, role };
    });
    return {
      name,
      game,
      members,
      owner: members[0].user,
      ready: i >= 6,
      requests: [],
      chat: [],
      crest: i,
    };
  });
  return {
    games,
    users,
    teams,
    me: 0,
    sessions: [
      {
        home: 6,
        away: 7,
        date: dateKey(1),
        time: "18:00",
        status: 0,
        matches: [],
      },
      {
        home: 0,
        away: 7,
        date: dateKey(-2),
        time: "17:00",
        status: 2,
        matches: [
          [12, 8],
          [9, 15],
        ],
      },
    ],
    notes: [],
  };
}
