# 2026 FIFA World Cup Website

一个炫酷的2026年世界杯双语网站，使用React + TypeScript + Vite构建。

A cool 2026 FIFA World Cup bilingual website built with React + TypeScript + Vite.

## Features / 功能特性

- 🌐 **Bilingual Support** - Chinese and English language switching
- 🏆 **Team Information** - 16 participating teams with detailed information
- ⚽ **Player Profiles** - Star players with club and position details
- 📅 **Match Schedule** - Group stage and knockout stage matches
- 📊 **Standings** - Group stage standings with points table
- 🎨 **Cool Design** - Modern UI with animations and gradients
- 📱 **Responsive** - Mobile and desktop friendly

## Tech Stack / 技术栈

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **i18next** - Internationalization

## Getting Started / 开始使用

### Prerequisites / 前置要求

- Node.js 16+ 
- npm or yarn

### Installation / 安装

```bash
npm install
```

### Development / 开发

```bash
npm run dev
```

### Build / 构建

```bash
npm run build
```

### Preview / 预览

```bash
npm run preview
```

## Project Structure / 项目结构

```
worldcup-2026/
├── src/
│   ├── components/      # Reusable components
│   ├── pages/          # Page components
│   ├── data/           # Static data (teams, matches, standings)
│   ├── locales/         # Translation files
│   ├── types/          # TypeScript types
│   └── App.tsx         # Main app component
├── public/             # Static assets
└── package.json        # Dependencies
```

## Pages / 页面

- `/` - Home page with featured teams and players
- `/teams` - All participating teams
- `/teams/:id` - Individual team details
- `/schedule` - Match schedule
- `/standings` - Group standings

## Features / 功能详情

### Teams / 球队
- 16 participating teams from 8 groups
- Team flags, names, and coaches
- FIFA rankings
- Player rosters with positions and clubs

### Players / 球员
- Star players from top teams
- Player positions and ages
- Current club information
- Bilingual names

### Schedule / 日程
- Group stage matches
- Knockout stage matches
- Match dates, times, and venues
- Host cities information

### Standings / 积分榜
- 8 groups with complete standings
- Points, goals, and goal differences
- Qualification positions highlighted

## Design / 设计

- Dark theme with blue gradients
- Gold accent colors (World Cup trophy)
- Glassmorphism effects
- Smooth animations
- Responsive grid layouts

## Browser Support / 浏览器支持

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License / 许可证

MIT License

## Author / 作者

Created for the 2026 FIFA World Cup celebration.

---

🏆 **Let's celebrate the beautiful game!**