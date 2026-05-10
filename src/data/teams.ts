import { Team } from '../types';

export const teams: Team[] = [
    {
        id: 'united-states',
        name: 'United States',
        nameCn: '美国',
        flag: '🇺🇸',
        group: 'A',
        coach: 'Gregg Berhalter',
        ranking: 9,
        players: [
            {
                id: 'pulisic',
                name: 'Christian Pulisic',
                nameCn: '克里斯蒂安·普利西奇',
                position: 'Winger',
                positionCn: '边锋',
                age: 26,
                club: 'AC Milan',
                clubCn: 'AC米兰',
                number: 10
            },
            {
                id: 'adams',
                name: 'Tyler Adams',
                nameCn: '泰勒·亚当斯',
                position: 'Midfielder',
                positionCn: '中场',
                age: 25,
                club: 'Bournemouth',
                clubCn: '伯恩茅斯',
                number: 4
            },
            {
                id: 'turner',
                name: 'Matt Turner',
                nameCn: '马特·特纳',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 30,
                club: 'Crystal Palace',
                clubCn: '水晶宫',
                number: 1
            },
        ]
    },
    {
        id: 'mexico',
        name: 'Mexico',
        nameCn: '墨西哥',
        flag: '🇲🇽',
        group: 'A',
        coach: 'Jaime Lozano',
        ranking: 14,
        players: [
            {
                id: 'lozano',
                name: 'Hirving Lozano',
                nameCn: '埃尔文·洛萨诺',
                position: 'Winger',
                positionCn: '边锋',
                age: 29,
                club: 'PSV Eindhoven',
                clubCn: '埃因霍温',
                number: 22
            },
            {
                id: 'alvarez',
                name: 'Edson Álvarez',
                nameCn: '埃德森·阿尔瓦雷斯',
                position: 'Midfielder',
                positionCn: '中场',
                age: 26,
                club: 'West Ham',
                clubCn: '西汉姆联',
                number: 4
            },
            {
                id: 'ochoa',
                name: 'Guillermo Ochoa',
                nameCn: '吉列尔莫·奥乔亚',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 38,
                club: 'Salernitana',
                clubCn: '萨勒尼塔纳',
                number: 1
            },
        ]
    },
    {
        id: 'canada',
        name: 'Canada',
        nameCn: '加拿大',
        flag: '🇨🇦',
        group: 'A',
        coach: 'John Herdman',
        ranking: 21,
        players: [
            {
                id: 'davies',
                name: 'Alphonso Davies',
                nameCn: '阿方索·戴维斯',
                position: 'Defender',
                positionCn: '后卫',
                age: 23,
                club: 'Bayern Munich',
                clubCn: '拜仁慕尼黑',
                number: 19
            },
            {
                id: 'david',
                name: 'Jonathan David',
                nameCn: '乔纳森·大卫',
                position: 'Forward',
                positionCn: '前锋',
                age: 24,
                club: 'Lille',
                clubCn: '里尔',
                number: 18
            },
            {
                id: 'buchanan',
                name: 'Tajon Buchanan',
                nameCn: '泰昂·布坎南',
                position: 'Winger',
                positionCn: '边锋',
                age: 25,
                club: 'Celtic',
                clubCn: '凯尔特人',
                number: 11
            },
        ]
    },
    {
        id: 'brazil',
        name: 'Brazil',
        nameCn: '巴西',
        flag: '🇧🇷',
        group: 'B',
        coach: 'Dorival Júnior',
        ranking: 3,
        players: [
            {
                id: 'neymar',
                name: 'Neymar Jr',
                nameCn: '内马尔·达席尔瓦',
                position: 'Forward',
                positionCn: '前锋',
                age: 33,
                club: 'Al-Hilal',
                clubCn: '利雅得新月',
                number: 10
            },
            {
                id: 'vinicius',
                name: 'Vinícius Jr',
                nameCn: '小维尼修斯',
                position: 'Winger',
                positionCn: '边锋',
                age: 24,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 7
            },
            {
                id: 'alisson',
                name: 'Alisson Becker',
                nameCn: '阿利松·贝克尔',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 31,
                club: 'Liverpool',
                clubCn: '利物浦',
                number: 1
            },
        ]
    },
    {
        id: 'argentina',
        name: 'Argentina',
        nameCn: '阿根廷',
        flag: '🇦🇷',
        group: 'B',
        coach: 'Lionel Scaloni',
        ranking: 1,
        players: [
            {
                id: 'messi',
                name: 'Lionel Messi',
                nameCn: '利昂内尔·梅西',
                position: 'Forward',
                positionCn: '前锋',
                age: 38,
                club: 'Inter Miami',
                clubCn: '迈阿密国际',
                number: 10
            },
            {
                id: 'alvarez',
                name: 'Julián Álvarez',
                nameCn: '胡利安·阿尔瓦雷斯',
                position: 'Forward',
                positionCn: '前锋',
                age: 24,
                club: 'Manchester City',
                clubCn: '曼城',
                number: 9
            },
            {
                id: 'martinez',
                name: 'Emiliano Martínez',
                nameCn: '埃米利亚诺·马丁内斯',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 32,
                club: 'Aston Villa',
                clubCn: '阿斯顿维拉',
                number: 23
            },
        ]
    },
    {
        id: 'uruguay',
        name: 'Uruguay',
        nameCn: '乌拉圭',
        flag: '🇺🇾',
        group: 'B',
        coach: 'Marcelo Bielsa',
        ranking: 11,
        players: [
            {
                id: 'nunez',
                name: 'Darwin Núñez',
                nameCn: '达尔文·努涅斯',
                position: 'Forward',
                positionCn: '前锋',
                age: 24,
                club: 'Liverpool',
                clubCn: '利物浦',
                number: 9
            },
            {
                id: 'valverde',
                name: 'Federico Valverde',
                nameCn: '费德里科·巴尔韦德',
                position: 'Midfielder',
                positionCn: '中场',
                age: 25,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 8
            },
            {
                id: 'muslera',
                name: 'Fernando Muslera',
                nameCn: '费尔南多·穆斯莱拉',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 37,
                club: 'Galatasaray',
                clubCn: '加拉塔萨雷',
                number: 1
            },
        ]
    },
    {
        id: 'france',
        name: 'France',
        nameCn: '法国',
        flag: '🇫🇷',
        group: 'C',
        coach: 'Didier Deschamps',
        ranking: 2,
        players: [
            {
                id: 'mbappe',
                name: 'Kylian Mbappé',
                nameCn: '基利安·姆巴佩',
                position: 'Forward',
                positionCn: '前锋',
                age: 26,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 7
            },
            {
                id: 'griezmann',
                name: 'Antoine Griezmann',
                nameCn: '安托万·格里兹曼',
                position: 'Forward',
                positionCn: '前锋',
                age: 33,
                club: 'Atlético Madrid',
                clubCn: '马德里竞技',
                number: 17
            },
            {
                id: 'lloris',
                name: 'Hugo Lloris',
                nameCn: '雨果·洛里斯',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 37,
                club: 'Tottenham',
                clubCn: '托特纳姆热刺',
                number: 1
            },
        ]
    },
    {
        id: 'germany',
        name: 'Germany',
        nameCn: '德国',
        flag: '🇩🇪',
        group: 'C',
        coach: 'Julian Nagelsmann',
        ranking: 16,
        players: [
            {
                id: 'neuer',
                name: 'Manuel Neuer',
                nameCn: '曼努埃尔·诺伊尔',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 38,
                club: 'Bayern Munich',
                clubCn: '拜仁慕尼黑',
                number: 1
            },
            {
                id: 'kimmich',
                name: 'Joshua Kimmich',
                nameCn: '约书亚·基米希',
                position: 'Midfielder',
                positionCn: '中场',
                age: 29,
                club: 'Bayern Munich',
                clubCn: '拜仁慕尼黑',
                number: 6
            },
            {
                id: 'sane',
                name: 'Leroy Sané',
                nameCn: '勒罗伊·萨内',
                position: 'Winger',
                positionCn: '边锋',
                age: 28,
                club: 'Bayern Munich',
                clubCn: '拜仁慕尼黑',
                number: 10
            },
        ]
    },
    {
        id: 'england',
        name: 'England',
        nameCn: '英格兰',
        flag: '🏴',
        group: 'C',
        coach: 'Gareth Southgate',
        ranking: 4,
        players: [
            {
                id: 'kane',
                name: 'Harry Kane',
                nameCn: '哈里·凯恩',
                position: 'Forward',
                positionCn: '前锋',
                age: 31,
                club: 'Bayern Munich',
                clubCn: '拜仁慕尼黑',
                number: 9
            },
            {
                id: 'bellingham',
                name: 'Jude Bellingham',
                nameCn: '裘德·贝林厄姆',
                position: 'Midfielder',
                positionCn: '中场',
                age: 21,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 22
            },
            {
                id: 'foden',
                name: 'Phil Foden',
                nameCn: '菲尔·福登',
                position: 'Midfielder',
                positionCn: '中场',
                age: 24,
                club: 'Manchester City',
                clubCn: '曼城',
                number: 47
            },
        ]
    },
    {
        id: 'spain',
        name: 'Spain',
        nameCn: '西班牙',
        flag: '🇪🇸',
        group: 'D',
        coach: 'Luis de la Fuente',
        ranking: 8,
        players: [
            {
                id: 'pedri',
                name: 'Pedri',
                nameCn: '佩德里',
                position: 'Midfielder',
                positionCn: '中场',
                age: 22,
                club: 'Barcelona',
                clubCn: '巴塞罗那',
                number: 8
            },
            {
                id: 'yamal',
                name: 'Lamine Yamal',
                nameCn: '拉明·亚玛尔',
                position: 'Winger',
                positionCn: '边锋',
                age: 17,
                club: 'Barcelona',
                clubCn: '巴塞罗那',
                number: 11
            },
            {
                id: 'degea',
                name: 'David de Gea',
                nameCn: '大卫·德赫亚',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 33,
                club: 'Manchester United',
                clubCn: '曼联',
                number: 1
            },
        ]
    },
    {
        id: 'portugal',
        name: 'Portugal',
        nameCn: '葡萄牙',
        flag: '🇵🇹',
        group: 'D',
        coach: 'Roberto Martínez',
        ranking: 6,
        players: [
            {
                id: 'ronaldo',
                name: 'Cristiano Ronaldo',
                nameCn: '克里斯蒂亚诺·罗纳尔多',
                position: 'Forward',
                positionCn: '前锋',
                age: 40,
                club: 'Al-Nassr',
                clubCn: '利雅得胜利',
                number: 7
            },
            {
                id: 'bruno',
                name: 'Bruno Fernandes',
                nameCn: '布鲁诺·费尔南德斯',
                position: 'Midfielder',
                positionCn: '中场',
                age: 30,
                club: 'Manchester United',
                clubCn: '曼联',
                number: 8
            },
            {
                id: 'dias',
                name: 'Rúben Dias',
                nameCn: '鲁本·迪亚斯',
                position: 'Defender',
                positionCn: '后卫',
                age: 27,
                club: 'Manchester City',
                clubCn: '曼城',
                number: 3
            },
        ]
    },
    {
        id: 'netherlands',
        name: 'Netherlands',
        nameCn: '荷兰',
        flag: '🇳🇱',
        group: 'D',
        coach: 'Ronald Koeman',
        ranking: 7,
        players: [
            {
                id: 'vandijk',
                name: 'Virgil van Dijk',
                nameCn: '维吉尔·范戴克',
                position: 'Defender',
                positionCn: '后卫',
                age: 33,
                club: 'Liverpool',
                clubCn: '利物浦',
                number: 4
            },
            {
                id: 'dejong',
                name: 'Frenkie de Jong',
                nameCn: '弗伦基·德容',
                position: 'Midfielder',
                positionCn: '中场',
                age: 27,
                club: 'Barcelona',
                clubCn: '巴塞罗那',
                number: 21
            },
            {
                id: 'depay',
                name: 'Memphis Depay',
                nameCn: '孟菲斯·德佩',
                position: 'Forward',
                positionCn: '前锋',
                age: 30,
                club: 'Atlético Madrid',
                clubCn: '马德里竞技',
                number: 10
            },
        ]
    },
    {
        id: 'italy',
        name: 'Italy',
        nameCn: '意大利',
        flag: '🇮🇹',
        group: 'E',
        coach: 'Roberto Mancini',
        ranking: 13,
        players: [
            {
                id: 'chiesa',
                name: 'Federico Chiesa',
                nameCn: '费德里科·基耶萨',
                position: 'Winger',
                positionCn: '边锋',
                age: 26,
                club: 'Juventus',
                clubCn: '尤文图斯',
                number: 7
            },
            {
                id: 'barella',
                name: 'Nicolò Barella',
                nameCn: '尼科洛·巴雷拉',
                position: 'Midfielder',
                positionCn: '中场',
                age: 26,
                club: 'Inter Milan',
                clubCn: '国际米兰',
                number: 18
            },
            {
                id: 'donnarumma',
                name: 'Gianluigi Donnarumma',
                nameCn: '吉安路易吉·多纳鲁马',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 25,
                club: 'Paris Saint-Germain',
                clubCn: '巴黎圣日耳曼',
                number: 1
            },
        ]
    },
    {
        id: 'belgium',
        name: 'Belgium',
        nameCn: '比利时',
        flag: '🇧🇪',
        group: 'E',
        coach: 'Domenico Tedesco',
        ranking: 5,
        players: [
            {
                id: 'debruyne',
                name: 'Kevin De Bruyne',
                nameCn: '凯文·德布劳内',
                position: 'Midfielder',
                positionCn: '中场',
                age: 32,
                club: 'Manchester City',
                clubCn: '曼城',
                number: 7
            },
            {
                id: 'lukaku',
                name: 'Romelu Lukaku',
                nameCn: '罗梅卢·卢卡库',
                position: 'Forward',
                positionCn: '前锋',
                age: 30,
                club: 'Roma',
                clubCn: '罗马',
                number: 9
            },
            {
                id: 'courtois',
                name: 'Thibaut Courtois',
                nameCn: '蒂博·库尔图瓦',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 31,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 1
            },
        ]
    },
    {
        id: 'switzerland',
        name: 'Switzerland',
        nameCn: '瑞士',
        flag: '🇨🇭',
        group: 'E',
        coach: 'Murad Musa',
        ranking: 15,
        players: [
            {
                id: 'sommer',
                name: 'Yann Sommer',
                nameCn: '扬·索默',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 35,
                club: 'Borussia Mönchengladbach',
                clubCn: '门兴格拉德巴赫',
                number: 1
            },
            {
                id: 'embolo',
                name: 'Breel Embolo',
                nameCn: '布里尔·恩博洛',
                position: 'Forward',
                positionCn: '前锋',
                age: 26,
                club: 'AS Monaco',
                clubCn: '摩纳哥',
                number: 11
            },
            {
                id: 'schar',
                name: 'Nicolas Schär',
                nameCn: '尼古拉·沙尔',
                position: 'Defender',
                positionCn: '后卫',
                age: 32,
                club: 'Newcastle United',
                clubCn: '纽卡斯尔联',
                number: 3
            },
        ]
    },
    {
        id: 'denmark',
        name: 'Denmark',
        nameCn: '丹麦',
        flag: '🇩🇰',
        group: 'F',
        coach: 'Kaspar Hjulmand',
        ranking: 12,
        players: [
            {
                id: 'eriksen',
                name: 'Christian Eriksen',
                nameCn: '克里斯蒂安·埃里克森',
                position: 'Midfielder',
                positionCn: '中场',
                age: 31,
                club: 'Manchester United',
                clubCn: '曼联',
                number: 14
            },
            {
                id: 'maehle',
                name: 'Joakim Mæhle',
                nameCn: '乔阿基姆·梅勒',
                position: 'Defender',
                positionCn: '后卫',
                age: 27,
                club: 'Atalanta',
                clubCn: '亚特兰大',
                number: 3
            },
            {
                id: 'schmeichel',
                name: 'Kasper Schmeichel',
                nameCn: '卡斯帕·舒梅切尔',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 36,
                club: 'Nice',
                clubCn: '尼斯',
                number: 1
            },
        ]
    },
    {
        id: 'croatia',
        name: 'Croatia',
        nameCn: '克罗地亚',
        flag: '🇭🇷',
        group: 'F',
        coach: 'Zlatko Dalić',
        ranking: 10,
        players: [
            {
                id: 'modric',
                name: 'Luka Modrić',
                nameCn: '卢卡·莫德里奇',
                position: 'Midfielder',
                positionCn: '中场',
                age: 39,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 10
            },
            {
                id: 'perisic',
                name: 'Ivan Perišić',
                nameCn: '伊万·佩里西奇',
                position: 'Winger',
                positionCn: '边锋',
                age: 35,
                club: 'Tottenham',
                clubCn: '托特纳姆热刺',
                number: 4
            },
            {
                id: 'livakovic',
                name: 'Dominik Livaković',
                nameCn: '多米尼克·利瓦科维奇',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 29,
                club: 'Dinamo Zagreb',
                clubCn: '萨格勒布迪纳摩',
                number: 1
            },
        ]
    },
    {
        id: 'sweden',
        name: 'Sweden',
        nameCn: '瑞典',
        flag: '🇸🇪',
        group: 'F',
        coach: 'Janne Andersson',
        ranking: 21,
        players: [
            {
                id: 'isak',
                name: 'Alexander Isak',
                nameCn: '亚历山大·伊萨克',
                position: 'Forward',
                positionCn: '前锋',
                age: 23,
                club: 'Newcastle United',
                clubCn: '纽卡斯尔联',
                number: 10
            },
            {
                id: 'lindelof',
                name: 'Victor Lindelöf',
                nameCn: '维克托·林德洛夫',
                position: 'Defender',
                positionCn: '后卫',
                age: 28,
                club: 'Manchester United',
                clubCn: '曼联',
                number: 2
            },
            {
                id: 'olsen',
                name: 'Robin Olsen',
                nameCn: '罗宾·奥尔森',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 34,
                club: 'Atalanta',
                clubCn: '亚特兰大',
                number: 1
            },
        ]
    },
    {
        id: 'japan',
        name: 'Japan',
        nameCn: '日本',
        flag: '🇯🇵',
        group: 'G',
        coach: 'Hajime Moriyasu',
        ranking: 17,
        players: [
            {
                id: 'minamino',
                name: 'Takumi Minamino',
                nameCn: '南野拓实',
                position: 'Forward',
                positionCn: '前锋',
                age: 29,
                club: 'Monaco',
                clubCn: '摩纳哥',
                number: 10
            },
            {
                id: 'tomiyasu',
                name: 'Takehiro Tomiyasu',
                nameCn: '富安健洋',
                position: 'Defender',
                positionCn: '后卫',
                age: 26,
                club: 'Arsenal',
                clubCn: '阿森纳',
                number: 15
            },
            {
                id: 'endo',
                name: 'Wataru Endō',
                nameCn: '远藤航',
                position: 'Midfielder',
                positionCn: '中场',
                age: 31,
                club: 'Liverpool',
                clubCn: '利物浦',
                number: 6
            },
        ]
    },
    {
        id: 'south-korea',
        name: 'South Korea',
        nameCn: '韩国',
        flag: '🇰🇷',
        group: 'G',
        coach: 'Jürgen Klinsmann',
        ranking: 23,
        players: [
            {
                id: 'son',
                name: 'Son Heung-min',
                nameCn: '孙兴慜',
                position: 'Forward',
                positionCn: '前锋',
                age: 31,
                club: 'Tottenham',
                clubCn: '托特纳姆热刺',
                number: 7
            },
            {
                id: 'kim',
                name: 'Kim Min-jae',
                nameCn: '金玟哉',
                position: 'Defender',
                positionCn: '后卫',
                age: 27,
                club: 'Bayern Munich',
                clubCn: '拜仁慕尼黑',
                number: 3
            },
            {
                id: 'jo',
                name: 'Jo Hyeon-woo',
                nameCn: '赵贤祐',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 32,
                club: 'Ulsan Hyundai',
                clubCn: '蔚山现代',
                number: 1
            },
        ]
    },
    {
        id: 'australia',
        name: 'Australia',
        nameCn: '澳大利亚',
        flag: '🇦🇺',
        group: 'G',
        coach: 'Graham Arnold',
        ranking: 38,
        players: [
            {
                id: 'maclaren',
                name: 'Jamie Maclaren',
                nameCn: '杰米·麦克拉伦',
                position: 'Forward',
                positionCn: '前锋',
                age: 28,
                club: 'Celtic',
                clubCn: '凯尔特人',
                number: 14
            },
            {
                id: 'mooy',
                name: 'Aaron Mooy',
                nameCn: '亚伦·穆伊',
                position: 'Midfielder',
                positionCn: '中场',
                age: 31,
                club: 'Rangers',
                clubCn: '流浪者',
                number: 8
            },
            {
                id: 'ryan',
                name: 'Mathew Ryan',
                nameCn: '马修·瑞安',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 33,
                club: 'Copenhagen',
                clubCn: '哥本哈根',
                number: 1
            },
        ]
    },
    {
        id: 'morocco',
        name: 'Morocco',
        nameCn: '摩洛哥',
        flag: '🇲🇦',
        group: 'H',
        coach: 'Walid Regragui',
        ranking: 13,
        players: [
            {
                id: 'hakimi',
                name: 'Achraf Hakimi',
                nameCn: '阿什拉夫·哈基米',
                position: 'Defender',
                positionCn: '后卫',
                age: 26,
                club: 'Paris Saint-Germain',
                clubCn: '巴黎圣日耳曼',
                number: 2
            },
            {
                id: 'ziyech',
                name: 'Hakim Ziyech',
                nameCn: '哈基姆·齐耶赫',
                position: 'Winger',
                positionCn: '边锋',
                age: 31,
                club: 'Galatasaray',
                clubCn: '加拉塔萨雷',
                number: 7
            },
            {
                id: 'bounou',
                name: 'Yassine Bounou',
                nameCn: '亚辛·布努',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 32,
                club: 'Al-Hilal',
                clubCn: '利雅得新月',
                number: 1
            },
        ]
    },
    {
        id: 'senegal',
        name: 'Senegal',
        nameCn: '塞内加尔',
        flag: '🇸🇳',
        group: 'H',
        coach: 'Aliou Cissé',
        ranking: 20,
        players: [
            {
                id: 'mane',
                name: 'Sadio Mané',
                nameCn: '萨迪奥·马内',
                position: 'Forward',
                positionCn: '前锋',
                age: 31,
                club: 'Al Nassr',
                clubCn: '利雅得胜利',
                number: 10
            },
            {
                id: 'koulibaly',
                name: 'Kalidou Koulibaly',
                nameCn: '卡利杜·库利巴利',
                position: 'Defender',
                positionCn: '后卫',
                age: 33,
                club: 'Al Hilal',
                clubCn: '利雅得新月',
                number: 5
            },
            {
                id: 'mendy',
                name: 'Édouard Mendy',
                nameCn: '爱德华·门迪',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 31,
                club: 'Al-Ahli',
                clubCn: '利雅得阿赫利',
                number: 1
            },
        ]
    },
    {
        id: 'egypt',
        name: 'Egypt',
        nameCn: '埃及',
        flag: '🇪🇬',
        group: 'H',
        coach: 'Carlos Queiroz',
        ranking: 44,
        players: [
            {
                id: 'salah',
                name: 'Mohamed Salah',
                nameCn: '穆罕默德·萨拉赫',
                position: 'Forward',
                positionCn: '前锋',
                age: 31,
                club: 'Liverpool',
                clubCn: '利物浦',
                number: 11
            },
            {
                id: 'elneny',
                name: 'Mohamed Elneny',
                nameCn: '穆罕默德·埃尔内尼',
                position: 'Midfielder',
                positionCn: '中场',
                age: 30,
                club: 'Galatasaray',
                clubCn: '加拉塔萨雷',
                number: 25
            },
            {
                id: 'hegazi',
                name: 'Ahmed Hegazi',
                nameCn: '艾哈迈德·赫加齐',
                position: 'Defender',
                positionCn: '后卫',
                age: 33,
                club: 'Al-Ittihad',
                clubCn: '吉达联合',
                number: 3
            },
        ]
    },
    {
        id: 'nigeria',
        name: 'Nigeria',
        nameCn: '尼日利亚',
        flag: '🇳🇬',
        group: 'I',
        coach: 'Jose Peseiro',
        ranking: 38,
        players: [
            {
                id: 'osimhen',
                name: 'Victor Osimhen',
                nameCn: '维克托·奥西门',
                position: 'Forward',
                positionCn: '前锋',
                age: 25,
                club: 'Napoli',
                clubCn: '那不勒斯',
                number: 9
            },
            {
                id: 'ndidi',
                name: 'Wilfred Ndidi',
                nameCn: '威尔弗雷德·恩迪迪',
                position: 'Midfielder',
                positionCn: '中场',
                age: 27,
                club: 'Chelsea',
                clubCn: '切尔西',
                number: 25
            },
            {
                id: 'ekong',
                name: 'William Troost-Ekong',
                nameCn: '威廉·特罗斯特-埃孔',
                position: 'Defender',
                positionCn: '后卫',
                age: 30,
                club: 'Watford',
                clubCn: '沃特福德',
                number: 3
            },
        ]
    },
    {
        id: 'algeria',
        name: 'Algeria',
        nameCn: '阿尔及利亚',
        flag: '🇩🇿',
        group: 'I',
        coach: 'Djamel Belmadi',
        ranking: 34,
        players: [
            {
                id: 'mahmrez',
                name: 'Riyad Mahrez',
                nameCn: '里亚德·马赫雷斯',
                position: 'Winger',
                positionCn: '边锋',
                age: 33,
                club: 'Al-Ahli',
                clubCn: '利雅得阿赫利',
                number: 7
            },
            {
                id: 'ouar',
                name: 'Youcef Atal',
                nameCn: '优瑟夫·阿塔尔',
                position: 'Defender',
                positionCn: '后卫',
                age: 27,
                club: 'OGC Nice',
                clubCn: '尼斯',
                number: 24
            },
            {
                id: 'mendy',
                name: 'Rais M’Bohli',
                nameCn: '赖斯·梅博利',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 30,
                club: 'Nice',
                clubCn: '尼斯',
                number: 16
            },
        ]
    },
    {
        id: 'ivory-coast',
        name: 'Ivory Coast',
        nameCn: '科特迪瓦',
        flag: '🇨🇮',
        group: 'I',
        coach: 'Jean-Louis Gasset',
        ranking: 45,
        players: [
            {
                id: 'kessie',
                name: 'Franck Kessié',
                nameCn: '弗兰克·凯西',
                position: 'Midfielder',
                positionCn: '中场',
                age: 26,
                club: 'Barcelona',
                clubCn: '巴塞罗那',
                number: 8
            },
            {
                id: 'male',
                name: 'Nicolas Pépé',
                nameCn: '尼古拉·佩佩',
                position: 'Winger',
                positionCn: '边锋',
                age: 28,
                club: 'Arsenal',
                clubCn: '阿森纳',
                number: 19
            },
            {
                id: 'konan',
                name: 'Serge Aurier',
                nameCn: '塞尔日·奥里耶',
                position: 'Defender',
                positionCn: '后卫',
                age: 31,
                club: 'Villarreal',
                clubCn: '比利亚雷亚尔',
                number: 24
            },
        ]
    },
    {
        id: 'ghana',
        name: 'Ghana',
        nameCn: '加纳',
        flag: '🇬🇭',
        group: 'J',
        coach: 'Chris Hughton',
        ranking: 54,
        players: [
            {
                id: 'partey',
                name: 'Thomas Partey',
                nameCn: '托马斯·帕尔特伊',
                position: 'Midfielder',
                positionCn: '中场',
                age: 30,
                club: 'Arsenal',
                clubCn: '阿森纳',
                number: 5
            },
            {
                id: 'ayew',
                name: 'André Ayew',
                nameCn: '安德烈·阿尤',
                position: 'Forward',
                positionCn: '前锋',
                age: 33,
                club: 'Al Sadd',
                clubCn: '阿尔萨德',
                number: 10
            },
            {
                id: 'djiku',
                name: 'Alexander Djiku',
                nameCn: '亚历山大·迪基',
                position: 'Defender',
                positionCn: '后卫',
                age: 26,
                club: 'Strasbourg',
                clubCn: '斯特拉斯堡',
                number: 4
            },
        ]
    },
    {
        id: 'cameroon',
        name: 'Cameroon',
        nameCn: '喀麦隆',
        flag: '🇨🇲',
        group: 'J',
        coach: 'Rigobert Song',
        ranking: 45,
        players: [
            {
                id: 'aboubakar',
                name: 'Vincent Aboubakar',
                nameCn: '文森特·阿布巴卡尔',
                position: 'Forward',
                positionCn: '前锋',
                age: 31,
                club: 'Al Nassr',
                clubCn: '利雅得胜利',
                number: 9
            },
            {
                id: 'onana',
                name: 'Andre Onana',
                nameCn: '安德烈·奥纳纳',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 28,
                club: 'Manchester United',
                clubCn: '曼联',
                number: 24
            },
            {
                id: 'toko-ekambi',
                name: 'Karl Toko Ekambi',
                nameCn: '卡尔·托科·埃坎比',
                position: 'Forward',
                positionCn: '前锋',
                age: 31,
                club: 'Lyon',
                clubCn: '里昂',
                number: 7
            },
        ]
    },
    {
        id: 'tunisia',
        name: 'Tunisia',
        nameCn: '突尼斯',
        flag: '🇹🇳',
        group: 'J',
        coach: 'Mondher Kebaier',
        ranking: 28,
        players: [
            {
                id: 'khazri',
                name: 'Wahbi Khazri',
                nameCn: '瓦希比·哈兹里',
                position: 'Midfielder',
                positionCn: '中场',
                age: 33,
                club: 'Stade Brestois',
                clubCn: '布雷斯特',
                number: 10
            },
            {
                id: 'msakni',
                name: 'Youssef Msakni',
                nameCn: '优素福·姆萨克尼',
                position: 'Forward',
                positionCn: '前锋',
                age: 34,
                club: 'Al-Duhail',
                clubCn: '阿尔杜海勒',
                number: 11
            },
            {
                id: 'alowais',
                name: 'Mohammed Al-Owais',
                nameCn: '穆罕默德·奥瓦伊斯',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 31,
                club: 'Al Hilal',
                clubCn: '利雅得新月',
                number: 1
            },
        ]
    },
    {
        id: 'colombia',
        name: 'Colombia',
        nameCn: '哥伦比亚',
        flag: '🇨🇴',
        group: 'K',
        coach: 'Néstor Lorenzo',
        ranking: 31,
        players: [
            {
                id: 'james',
                name: 'James Rodríguez',
                nameCn: '哈梅斯·罗德里格斯',
                position: 'Midfielder',
                positionCn: '中场',
                age: 32,
                club: 'São Paulo',
                clubCn: '圣保罗',
                number: 10
            },
            {
                id: 'quintero',
                name: 'Juan Quintero',
                nameCn: '胡安·奎因特罗',
                position: 'Midfielder',
                positionCn: '中场',
                age: 31,
                club: 'Porto',
                clubCn: '波尔图',
                number: 10
            },
            {
                id: 'ospina',
                name: 'David Ospina',
                nameCn: '大卫·奥斯皮纳',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 35,
                club: 'Al Nassr',
                clubCn: '利雅得胜利',
                number: 1
            },
        ]
    },
    {
        id: 'ecuador',
        name: 'Ecuador',
        nameCn: '厄瓜多尔',
        flag: '🇪🇨',
        group: 'K',
        coach: 'Felipe Caicedo',
        ranking: 40,
        players: [
            {
                id: 'valencia',
                name: 'Enner Valencia',
                nameCn: '恩纳尔·瓦伦西亚',
                position: 'Forward',
                positionCn: '前锋',
                age: 33,
                club: 'Fenerbahçe',
                clubCn: '费内巴切',
                number: 13
            },
            {
                id: 'estupinan',
                name: 'Pervis Estupiñán',
                nameCn: '佩尔维斯·埃斯图皮尼安',
                position: 'Defender',
                positionCn: '后卫',
                age: 25,
                club: 'Brighton',
                clubCn: '布莱顿',
                number: 3
            },
            {
                id: 'caicedo',
                name: 'Moisés Caicedo',
                nameCn: '莫伊塞斯·凯塞多',
                position: 'Midfielder',
                positionCn: '中场',
                age: 22,
                club: 'Chelsea',
                clubCn: '切尔西',
                number: 5
            },
        ]
    },
    {
        id: 'peru',
        name: 'Peru',
        nameCn: '秘鲁',
        flag: '🇵🇪',
        group: 'K',
        coach: 'Ricardo Gareca',
        ranking: 52,
        players: [
            {
                id: 'guerrero',
                name: 'Paolo Guerrero',
                nameCn: '保罗·格雷罗',
                position: 'Forward',
                positionCn: '前锋',
                age: 39,
                club: 'Internacional',
                clubCn: '国际',
                number: 9
            },
            {
                id: 'trauco',
                name: 'Miguel Trauco',
                nameCn: '米格尔·特劳科',
                position: 'Defender',
                positionCn: '后卫',
                age: 31,
                club: 'Fluminense',
                clubCn: '弗鲁米嫩塞',
                number: 17
            },
            {
                id: 'gallese',
                name: 'Pedro Gallese',
                nameCn: '佩德罗·加列塞',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 34,
                club: 'Orlando City',
                clubCn: '奥兰多城',
                number: 1
            },
        ]
    },
    {
        id: 'chile',
        name: 'Chile',
        nameCn: '智利',
        flag: '🇨🇱',
        group: 'L',
        coach: 'Martín Lasarte',
        ranking: 44,
        players: [
            {
                id: 'sanchez',
                name: 'Alexis Sánchez',
                nameCn: '亚历克西斯·桑切斯',
                position: 'Forward',
                positionCn: '前锋',
                age: 34,
                club: 'Inter Milan',
                clubCn: '国际米兰',
                number: 7
            },
            {
                id: 'vidal',
                name: 'Arturo Vidal',
                nameCn: '阿图罗·比达尔',
                position: 'Midfielder',
                positionCn: '中场',
                age: 36,
                club: 'Flamengo',
                clubCn: '弗拉门戈',
                number: 8
            },
            {
                id: 'bravo',
                name: 'Claudio Bravo',
                nameCn: '克劳迪奥·布拉沃',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 40,
                club: 'Real Betis',
                clubCn: '皇家贝蒂斯',
                number: 1
            },
        ]
    },
    {
        id: 'paraguay',
        name: 'Paraguay',
        nameCn: '巴拉圭',
        flag: '🇵🇾',
        group: 'L',
        coach: 'Fernando Jubero',
        ranking: 57,
        players: [
            {
                id: 'almiron',
                name: 'Miguel Almirón',
                nameCn: '米格尔·阿尔米隆',
                position: 'Midfielder',
                positionCn: '中场',
                age: 30,
                club: 'Newcastle United',
                clubCn: '纽卡斯尔联',
                number: 10
            },
            {
                id: 'romero',
                name: 'Óscar Romero',
                nameCn: '奥斯卡·罗梅罗',
                position: 'Midfielder',
                positionCn: '中场',
                age: 33,
                club: 'Boca Juniors',
                clubCn: '博卡青年',
                number: 16
            },
            {
                id: 'ortiz',
                name: 'Miguel Ángel Ortiz',
                nameCn: '米格尔·安赫尔·奥尔蒂斯',
                position: 'Defender',
                positionCn: '后卫',
                age: 24,
                club: 'Olimpia',
                clubCn: '奥林匹亚',
                number: 2
            },
        ]
    },
    {
        id: 'venezuela',
        name: 'Venezuela',
        nameCn: '委内瑞拉',
        flag: '🇻🇪',
        group: 'L',
        coach: 'Lionel Scaloni',
        ranking: 62,
        players: [
            {
                id: 'ron',
                name: 'Salomón Rondón',
                nameCn: '萨洛蒙·隆东',
                position: 'Forward',
                positionCn: '前锋',
                age: 34,
                club: 'CSKA Moscow',
                clubCn: '莫斯科中央陆军',
                number: 9
            },
            {
                id: 'gonzalez',
                name: 'Óscar González',
                nameCn: '奥斯卡·冈萨雷斯',
                position: 'Midfielder',
                positionCn: '中场',
                age: 23,
                club: 'Boca Juniors',
                clubCn: '博卡青年',
                number: 8
            },
            {
                id: 'farinez',
                name: 'Wuilker Faríñez',
                nameCn: '维尔克·法里涅斯',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 25,
                club: 'Millonarios',
                clubCn: '百万富翁',
                number: 1
            },
        ]
    },
    {
        id: 'austria',
        name: 'Austria',
        nameCn: '奥地利',
        flag: '🇦🇹',
        group: 'M',
        coach: 'Ralf Rangnick',
        ranking: 18,
        players: [
            {
                id: 'alaba',
                name: 'David Alaba',
                nameCn: '大卫·阿拉巴',
                position: 'Defender',
                positionCn: '后卫',
                age: 31,
                club: 'Real Madrid',
                clubCn: '皇家马德里',
                number: 4
            },
            {
                id: 'gregoritsch',
                name: 'Michael Gregoritsch',
                nameCn: '迈克尔·格雷戈里奇',
                position: 'Forward',
                positionCn: '前锋',
                age: 30,
                club: 'SC Freiburg',
                clubCn: '弗赖堡',
                number: 10
            },
            {
                id: 'bachmann',
                name: 'Daniel Bachmann',
                nameCn: '丹尼尔·巴赫曼',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 31,
                club: 'Watford',
                clubCn: '沃特福德',
                number: 1
            },
        ]
    },
    {
        id: 'poland',
        name: 'Poland',
        nameCn: '波兰',
        flag: '🇵🇱',
        group: 'M',
        coach: 'Paulo Sousa',
        ranking: 27,
        players: [
            {
                id: 'svr',
                name: 'Wojciech Szczęsny',
                nameCn: '沃伊切赫·什琴斯尼',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 33,
                club: 'Juventus',
                clubCn: '尤文图斯',
                number: 1
            },
            {
                id: 'mil',
                name: 'Arkadiusz Milik',
                nameCn: '阿尔卡迪乌什·米利克',
                position: 'Forward',
                positionCn: '前锋',
                age: 30,
                club: 'Juventus',
                clubCn: '尤文图斯',
                number: 9
            },
            {
                id: 'zielinski',
                name: 'Piotr Zieliński',
                nameCn: '彼得·齐林斯基',
                position: 'Midfielder',
                positionCn: '中场',
                age: 29,
                club: 'Napoli',
                clubCn: '那不勒斯',
                number: 20
            },
        ]
    },
    {
        id: 'czech-republic',
        name: 'Czech Republic',
        nameCn: '捷克',
        flag: '🇨🇿',
        group: 'M',
        coach: 'Pavel Vrba',
        ranking: 33,
        players: [
            {
                id: 'petr',
                name: 'Petr Čech',
                nameCn: '彼得·切赫',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 41,
                club: 'Retired',
                clubCn: '退役',
                number: 1
            },
            {
                id: 'schick',
                name: 'Patrik Schick',
                nameCn: '帕特里克·希克',
                position: 'Forward',
                positionCn: '前锋',
                age: 28,
                club: 'Leipzig',
                clubCn: '莱比锡',
                number: 14
            },
            {
                id: 'barak',
                name: 'Antonín Barák',
                nameCn: '安东宁·巴拉克',
                position: 'Midfielder',
                positionCn: '中场',
                age: 28,
                club: 'Fiorentina',
                clubCn: '佛罗伦萨',
                number: 18
            },
        ]
    },
    {
        id: 'wales',
        name: 'Wales',
        nameCn: '威尔士',
        flag: '🏴',
        group: 'N',
        coach: 'Robert Page',
        ranking: 48,
        players: [
            {
                id: 'bale',
                name: 'Gareth Bale',
                nameCn: '加雷斯·贝尔',
                position: 'Winger',
                positionCn: '边锋',
                age: 34,
                club: 'Los Angeles FC',
                clubCn: '洛杉矶足球俱乐部',
                number: 11
            },
            {
                id: 'ramsey',
                name: 'Aaron Ramsey',
                nameCn: '阿隆·拉姆齐',
                position: 'Midfielder',
                positionCn: '中场',
                age: 31,
                club: 'Nice',
                clubCn: '尼斯',
                number: 8
            },
            {
                id: 'hennessey',
                name: 'Wayne Hennessey',
                nameCn: '韦恩·亨尼西',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 36,
                club: 'Lillestrøm',
                clubCn: '利勒斯特罗姆',
                number: 1
            },
        ]
    },
    {
        id: 'scotland',
        name: 'Scotland',
        nameCn: '苏格兰',
        flag: '🏴',
        group: 'N',
        coach: 'Steve Clarke',
        ranking: 39,
        players: [
            {
                id: 'mctominay',
                name: 'Scott McTominay',
                nameCn: '斯科特·麦克托米奈',
                position: 'Midfielder',
                positionCn: '中场',
                age: 26,
                club: 'Manchester United',
                clubCn: '曼联',
                number: 8
            },
            {
                id: 'robertson',
                name: 'Andy Robertson',
                nameCn: '安迪·罗伯逊',
                position: 'Defender',
                positionCn: '后卫',
                age: 29,
                club: 'Liverpool',
                clubCn: '利物浦',
                number: 26
            },
            {
                id: 'gordon',
                name: 'Allan McGregor',
                nameCn: '艾伦·麦克格雷戈',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 40,
                club: 'Rangers',
                clubCn: '流浪者',
                number: 1
            },
        ]
    },
    {
        id: 'northern-ireland',
        name: 'Northern Ireland',
        nameCn: '北爱尔兰',
        flag: '🇬🇧',
        group: 'N',
        coach: 'Ian Baraclough',
        ranking: 84,
        players: [
            {
                id: 'mcauley',
                name: 'Kyle Lafferty',
                nameCn: '凯尔·拉弗蒂',
                position: 'Forward',
                positionCn: '前锋',
                age: 35,
                club: 'Unattached',
                clubCn: '自由球员',
                number: 9
            },
            {
                id: 'mccauley',
                name: 'Aaron Hughes',
                nameCn: '亚伦·休斯',
                position: 'Defender',
                positionCn: '后卫',
                age: 42,
                club: 'Retired',
                clubCn: '退役',
                number: 3
            },
            {
                id: 'mccook',
                name: 'Michael McGovern',
                nameCn: '迈克尔·麦戈文',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 36,
                club: 'Cardiff City',
                clubCn: '加的夫城',
                number: 1
            },
        ]
    },
    {
        id: 'romania',
        name: 'Romania',
        nameCn: '罗马尼亚',
        flag: '🇷🇴',
        group: 'O',
        coach: 'Edward Iordănescu',
        ranking: 37,
        players: [
            {
                id: 'pintili',
                name: 'George Pușcaș',
                nameCn: '乔治·普斯卡什',
                position: 'Forward',
                positionCn: '前锋',
                age: 26,
                club: 'Reading',
                clubCn: '雷丁',
                number: 9
            },
            {
                id: 'man',
                name: 'Florinel Coman',
                nameCn: '佛罗里内尔·科曼',
                position: 'Winger',
                positionCn: '边锋',
                age: 25,
                club: 'Palermo',
                clubCn: '巴勒莫',
                number: 11
            },
            {
                id: 'tatarusanu',
                name: 'Ciprian Tătărușanu',
                nameCn: '西普里安·塔塔鲁沙努',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 36,
                club: 'Lyon',
                clubCn: '里昂',
                number: 1
            },
        ]
    },
    {
        id: 'greece',
        name: 'Greece',
        nameCn: '希腊',
        flag: '🇬🇷',
        group: 'O',
        coach: 'Giorgos Donis',
        ranking: 70,
        players: [
            {
                id: 'greece1',
                name: 'Giorgos Giakoumakis',
                nameCn: '乔治·贾科马基斯',
                position: 'Forward',
                positionCn: '前锋',
                age: 27,
                club: 'Celtic',
                clubCn: '凯尔特人',
                number: 9
            },
            {
                id: 'tziolis',
                name: 'Charis Mavrias',
                nameCn: '哈里斯·马夫里亚斯',
                position: 'Midfielder',
                positionCn: '中场',
                age: 28,
                club: 'Omonia',
                clubCn: '奥莫尼亚',
                number: 8
            },
            {
                id: 'sokratis',
                name: 'Sokratis Papastathopoulos',
                nameCn: '索克拉蒂斯·帕帕斯塔索普洛斯',
                position: 'Defender',
                positionCn: '后卫',
                age: 34,
                club: 'Retired',
                clubCn: '退役',
                number: 5
            },
        ]
    },
    {
        id: 'turkey',
        name: 'Turkey',
        nameCn: '土耳其',
        flag: '🇹🇷',
        group: 'O',
        coach: 'Şenol Güneş',
        ranking: 25,
        players: [
            {
                id: 'koc',
                name: 'Hakan Çalhanoğlu',
                nameCn: '哈坎·恰尔汗奥卢',
                position: 'Midfielder',
                positionCn: '中场',
                age: 28,
                club: 'Al-Nassr',
                clubCn: '利雅得胜利',
                number: 10
            },
            {
                id: 'burak',
                name: 'Burak Yılmaz',
                nameCn: '布拉克·耶尔马兹',
                position: 'Forward',
                positionCn: '前锋',
                age: 37,
                club: 'Süper Lig',
                clubCn: '土超',
                number: 17
            },
            {
                id: 'cakir',
                name: 'Mert Günok',
                nameCn: '梅特·居诺克',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 34,
                club: 'Fenerbahçe',
                clubCn: '费内巴切',
                number: 1
            },
        ]
    },
    {
        id: 'saudi-arabia',
        name: 'Saudi Arabia',
        nameCn: '沙特阿拉伯',
        flag: '🇸🇦',
        group: 'P',
        coach: 'Herve Renard',
        ranking: 51,
        players: [
            {
                id: 'al-dawsari',
                name: 'Salem Al-Dawsari',
                nameCn: '萨利姆·阿尔-多萨里',
                position: 'Winger',
                positionCn: '边锋',
                age: 32,
                club: 'Al Hilal',
                clubCn: '利雅得新月',
                number: 11
            },
            {
                id: 'muwallad',
                name: 'Firas Al-Buraikan',
                nameCn: '菲拉斯·阿尔-布赖坎',
                position: 'Forward',
                positionCn: '前锋',
                age: 25,
                club: 'Al-Ahli',
                clubCn: '利雅得阿赫利',
                number: 9
            },
            {
                id: 'al-owais',
                name: 'Mohammed Al-Owais',
                nameCn: '穆罕默德·奥瓦伊斯',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 31,
                club: 'Al Hilal',
                clubCn: '利雅得新月',
                number: 1
            },
        ]
    },
    {
        id: 'qatar',
        name: 'Qatar',
        nameCn: '卡塔尔',
        flag: '🇶🇦',
        group: 'P',
        coach: 'Felix Sanchez',
        ranking: 56,
        players: [
            {
                id: 'almoez',
                name: 'Almoez Ali',
                nameCn: '阿尔莫兹·阿里',
                position: 'Forward',
                positionCn: '前锋',
                age: 28,
                club: 'Al Duhail',
                clubCn: '阿尔杜海勒',
                number: 9
            },
            {
                id: 'afif',
                name: 'Akram Afif',
                nameCn: '阿克拉姆·阿菲夫',
                position: 'Forward',
                positionCn: '前锋',
                age: 26,
                club: 'Qatar SC',
                clubCn: '卡塔尔体育俱乐部',
                number: 10
            },
            {
                id: 'al-sheeb',
                name: 'Saad Al Sheeb',
                nameCn: '萨德·阿尔-希布',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 33,
                club: 'Al Sadd',
                clubCn: '阿尔萨德',
                number: 1
            },
        ]
    },
    {
        id: 'united-arab-emirates',
        name: 'United Arab Emirates',
        nameCn: '阿联酋',
        flag: '🇦🇪',
        group: 'P',
        coach: 'Rodrigo Lasmar',
        ranking: 70,
        players: [
            {
                id: 'mabkhout',
                name: 'Ali Mabkhout',
                nameCn: '阿里·马布科特',
                position: 'Forward',
                positionCn: '前锋',
                age: 33,
                club: 'Al Jazira',
                clubCn: '阿尔贾兹拉',
                number: 7
            },
            {
                id: 'mubarak',
                name: 'Khalfan Mubarak',
                nameCn: '哈里发·穆巴拉克',
                position: 'Winger',
                positionCn: '边锋',
                age: 29,
                club: 'Al Jazira',
                clubCn: '阿尔贾兹拉',
                number: 11
            },
            {
                id: 'al-habsi',
                name: 'Ali Al-Habsi',
                nameCn: '阿里·阿尔哈布西',
                position: 'Goalkeeper',
                positionCn: '守门员',
                age: 40,
                club: 'Free Agent',
                clubCn: '自由球员',
                number: 1
            },
        ]
    },
];
