import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { teams } from './data/teams';
import { matches } from './data/matches';

function App() {
    const { t, i18n } = useTranslation();
    const isZh = i18n.language === 'zh';

    const topTeams = teams.slice(0, 6);
    const upcomingMatches = matches.slice(0, 3);
    const starPlayers = [
        { name: 'Lionel Messi', nameCn: '利昂内尔·梅西', team: 'Argentina', teamCn: '阿根廷', flag: '🇦🇷', position: 'Forward', positionCn: '前锋' },
        { name: 'Kylian Mbappé', nameCn: '基利安·姆巴佩', team: 'France', teamCn: '法国', flag: '🇫🇷', position: 'Forward', positionCn: '前锋' },
        { name: 'Cristiano Ronaldo', nameCn: '克里斯蒂亚诺·罗纳尔多', team: 'Portugal', teamCn: '葡萄牙', flag: '🇵🇹', position: 'Forward', positionCn: '前锋' },
        { name: 'Neymar Jr', nameCn: '内马尔', team: 'Brazil', teamCn: '巴西', flag: '🇧🇷', position: 'Forward', positionCn: '前锋' },
        { name: 'Harry Kane', nameCn: '哈里·凯恩', team: 'England', teamCn: '英格兰', flag: '🏴', position: 'Forward', positionCn: '前锋' },
        { name: 'Kevin De Bruyne', nameCn: '凯文·德布劳内', team: 'Belgium', teamCn: '比利时', flag: '🇧🇪', position: 'Midfielder', positionCn: '中场' },
    ];

    const hostCities = [
        { city: 'New York', cityCn: '纽约', country: 'USA', stadium: 'MetLife Stadium', stadiumCn: '大都会人寿体育场' },
        { city: 'Los Angeles', cityCn: '洛杉矶', country: 'USA', stadium: 'SoFi Stadium', stadiumCn: 'SoFi体育场' },
        { city: 'Mexico City', cityCn: '墨西哥城', country: 'MEX', stadium: 'Estadio Azteca', stadiumCn: '阿兹台克体育场' },
        { city: 'Toronto', cityCn: '多伦多', country: 'CAN', stadium: 'BMO Field', stadiumCn: 'BMO球场' },
    ];

    const pastWinners = [
        { year: 2022, winner: 'Argentina', winnerCn: '阿根廷', flag: '🇦🇷' },
        { year: 2018, winner: 'France', winnerCn: '法国', flag: '🇫🇷' },
        { year: 2014, winner: 'Germany', winnerCn: '德国', flag: '🇩🇪' },
        { year: 2010, winner: 'Spain', winnerCn: '西班牙', flag: '🇪🇸' },
    ];

    return (
        <div className="min-h-screen">
            <Navbar />

            <header className="relative h-screen flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 opacity-90"></div>
                <div className="absolute inset-0">
                    {[...Array(50)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute w-2 h-2 bg-yellow-400 rounded-full opacity-60"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: Math.random() * window.innerHeight,
                            }}
                            animate={{
                                y: [null, Math.random() * -500],
                                opacity: [0.6, 0],
                            }}
                            transition={{
                                duration: Math.random() * 3 + 2,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                            }}
                        />
                    ))}
                </div>

                <div className="relative z-10 text-center px-6">
                    <motion.div
                        className="text-8xl mb-4 animate-bounce"
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5 }}
                    >
                        🏆
                    </motion.div>
                    <motion.h1
                        className="text-6xl md:text-8xl font-black mb-6 gradient-text"
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        2026
                    </motion.h1>
                    <motion.h2
                        className="text-4xl md:text-6xl font-bold text-white mb-4"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.3 }}
                    >
                        {t('hero.title')}
                    </motion.h2>
                    <motion.p
                        className="text-2xl md:text-3xl text-gray-300 mb-8"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.6 }}
                    >
                        {t('hero.subtitle')}
                    </motion.p>
                    <motion.p
                        className="text-xl text-yellow-400 font-semibold mb-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 0.9 }}
                    >
                        {t('hero.dates')}
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-4 justify-center"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 1, delay: 1.2 }}
                    >
                        <Link
                            to="/teams"
                            className="inline-block px-8 py-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-lg rounded-full hover:shadow-2xl hover:shadow-yellow-500/50 transition-all transform hover:scale-105 pulse-gold"
                        >
                            {t('nav.teams')} →
                        </Link>
                        <Link
                            to="/schedule"
                            className="inline-block px-8 py-4 bg-white/10 backdrop-blur text-white font-bold text-lg rounded-full border border-yellow-500/50 hover:bg-white/20 hover:border-yellow-500 transition-all"
                        >
                            {t('nav.schedule')} →
                        </Link>
                    </motion.div>
                </div>

                <motion.div
                    className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
                    animate={{ y: [0, 10, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                >
                    <div className="w-8 h-12 border-2 border-white/50 rounded-full flex justify-center pt-2">
                        <motion.div
                            className="w-2 h-2 bg-white rounded-full"
                            animate={{ y: [0, 16, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                        />
                    </div>
                </motion.div>
            </header>

            <main className="container mx-auto px-6 py-20">
                <section className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-bold text-center mb-4 gradient-text">
                            ⭐ {t('teams.title')}
                        </h2>
                        <p className="text-center text-gray-400 mb-12 text-xl">
                            {t('teams.subtitle')}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
                            {topTeams.map((team, index) => (
                                <motion.div
                                    key={team.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05, y: -5 }}
                                >
                                    <Link to={`/teams/${team.id}`}>
                                        <div className="worldcup-card rounded-2xl p-6 text-center cursor-pointer">
                                            <div className="text-6xl mb-3">{team.flag}</div>
                                            <h3 className="text-lg font-bold text-white mb-1">
                                                {isZh ? team.nameCn : team.name}
                                            </h3>
                                            <p className="text-yellow-400 text-sm">
                                                {t('teams.group')} {team.group}
                                            </p>
                                        </div>
                                    </Link>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center mt-8">
                            <Link
                                to="/teams"
                                className="inline-flex items-center text-yellow-400 hover:text-yellow-300 transition-colors"
                            >
                                {t('nav.teams')} →
                            </Link>
                        </div>
                    </motion.div>
                </section>

                <section className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-bold text-center mb-4 gradient-text">
                            ⚽ {t('players.title')}
                        </h2>
                        <p className="text-center text-gray-400 mb-12 text-xl">
                            {t('players.subtitle')}
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                            {starPlayers.map((player, index) => (
                                <motion.div
                                    key={player.name}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <div className="worldcup-card rounded-xl p-4 text-center">
                                        <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-gradient-to-br from-yellow-500 to-orange-500 flex items-center justify-center text-3xl">
                                            {player.name.charAt(0)}
                                        </div>
                                        <div className="text-2xl mb-1">{player.flag}</div>
                                        <h4 className="text-white font-semibold text-sm mb-1">
                                            {isZh ? player.nameCn : player.name}
                                        </h4>
                                        <p className="text-gray-400 text-xs">
                                            {isZh ? player.teamCn : player.team}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                <section className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-bold text-center mb-4 gradient-text">
                            📅 {t('schedule.title')}
                        </h2>
                        <p className="text-center text-gray-400 mb-12 text-xl">
                            {t('schedule.subtitle')}
                        </p>

                        <div className="space-y-4">
                            {upcomingMatches.map((match, index) => (
                                <motion.div
                                    key={match.id}
                                    className="worldcup-card rounded-2xl p-6"
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: index * 0.15 }}
                                >
                                    <div className="flex flex-col sm:flex-row items-center justify-between">
                                        <div className="flex-1 text-center sm:text-left mb-4 sm:mb-0">
                                            <span className="text-2xl font-bold text-white">{match.homeTeam}</span>
                                        </div>
                                        <div className="px-6 py-3 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-xl text-white font-bold text-xl">
                                            VS
                                        </div>
                                        <div className="flex-1 text-center sm:text-right mb-4 sm:mb-0">
                                            <span className="text-2xl font-bold text-white">{match.awayTeam}</span>
                                        </div>
                                    </div>
                                    <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-gray-400 text-sm">
                                        <span>📅 {match.date}</span>
                                        <span>⏰ {match.time}</span>
                                        <span>📍 {isZh ? match.cityCn : match.city}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        <div className="text-center mt-8">
                            <Link
                                to="/schedule"
                                className="inline-flex items-center text-yellow-400 hover:text-yellow-300 transition-colors"
                            >
                                {t('nav.schedule')} →
                            </Link>
                        </div>
                    </motion.div>
                </section>

                <section className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-bold text-center mb-4 gradient-text">
                            🏟️ Host Cities
                        </h2>
                        <p className="text-center text-gray-400 mb-12 text-xl">
                            {isZh ? '16个主办城市' : '16 Host Cities'}
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                            {hostCities.map((city, index) => (
                                <motion.div
                                    key={city.city}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="worldcup-card rounded-2xl p-6">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-4xl">🌆</span>
                                            <span className="text-lg font-bold text-yellow-400">
                                                {city.country === 'USA' ? '🇺🇸' : city.country === 'MEX' ? '🇲🇽' : '🇨🇦'}
                                            </span>
                                        </div>
                                        <h3 className="text-xl font-bold text-white mb-1">
                                            {isZh ? city.cityCn : city.city}
                                        </h3>
                                        <p className="text-gray-400 text-sm">
                                            {isZh ? city.stadiumCn : city.stadium}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>

                <section className="mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                    >
                        <h2 className="text-5xl font-bold text-center mb-4 gradient-text">
                            🏆 Past Winners
                        </h2>
                        <p className="text-center text-gray-400 mb-12 text-xl">
                            {isZh ? '往届冠军' : 'Recent Champions'}
                        </p>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                            {pastWinners.map((winner, index) => (
                                <motion.div
                                    key={winner.year}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.1 }}
                                >
                                    <div className="worldcup-card rounded-2xl p-6 text-center">
                                        <div className="text-5xl mb-3">{winner.flag}</div>
                                        <h3 className="text-xl font-bold text-yellow-400 mb-1">
                                            {winner.year}
                                        </h3>
                                        <p className="text-white">
                                            {isZh ? winner.winnerCn : winner.winner}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </section>
            </main>

            <Footer />
        </div>
    );
}

export default App;