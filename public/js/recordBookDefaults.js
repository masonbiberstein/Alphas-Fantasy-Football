// Historical Record Book data for the 2019-2023 seasons, transcribed from
// the league's master spreadsheet ("Game Log" tab, 955 games). Computed
// directly from raw per-game scores - wins/losses/points/margins/H2H are
// exact; end-of-year standings for 2019-2022 come from the sheet's own
// explicit finish markers (2021's came from its placement-bracket seeding,
// since that year's sheet recorded it differently). Team names and Draft Spot
// Stats aren't in the Game Log at all, so those are left blank/empty for the
// commissioner to add over time.
//
// 2023-2025 end-of-year standings (endOfYearStandings + PAST_CHAMPIONS) were
// recovered Aug 2026 from the spreadsheet's playoff Winner's/Loser's "Final
// Standings" bracket tabs (which DO carry finishes, unlike the Game Log) -
// champion-game scores come from the week-17 Game Log rows.
//
// 2024 season stats are FULLY integrated: the "2024 Weekly Update" tab has every
// week (1-17), so per-owner records, points, season logs (teamInquiry), career
// totals (allTimeStats), weekly averages and head-to-head were computed from
// those game scores and reconcile exactly. 2025 is RECORD-ONLY: its weekly tab
// is missing the AFC games for weeks 8-12 and all of week 14, so 2025 teamInquiry
// rows carry record + finish but pointsFor/pointsAgainst === null. All-Time W/L
// includes 2025; All-Time points, weekly averages and H2H cover only years with
// full game data (2019-2024). validate-history treats null-point rows as
// "record-only" (W/L reconciles, points do not) and still passes 0/0. Backfill
// the missing 2025 AFC scores to promote it to a full year.
//
// The 2023/2024/2025 Survivor pools aren't recorded in the sheet, so those
// SURVIVOR_HISTORY winners stay TBD.
//
// Championship counts in allTimeStats are hand-confirmed as of Aug 2026:
// Mason Biberstein = 2 (2022, 2024), Mike McGrath = 1 (2025), Chance Lucas
// = 1 (2023), Michael Coghlin = 1 (2020), Alex Burtin = 1 (2021), Ross
// Wicklund = 1 (2019) - 7 titles across 2019-2025.
//
// This is the single source of truth for the Record Book - the site has
// no admin editor for it anymore (see recordbook.js). To correct or add to
// it, edit this file directly.

export const DEFAULT_RECORD_BOOK = {
  "weeklyAverages": [
    {
      "owner": "Chance Lucas",
      "avgFor": 131,
      "avgAgainst": 110.9
    },
    {
      "owner": "Mason Biberstein",
      "avgFor": 125,
      "avgAgainst": 116.8
    },
    {
      "owner": "Ross Netzel",
      "avgFor": 123,
      "avgAgainst": 116.7
    },
    {
      "owner": "Alex Burtin",
      "avgFor": 121.2,
      "avgAgainst": 115.6
    },
    {
      "owner": "TJ Clark",
      "avgFor": 119.1,
      "avgAgainst": 116.4
    },
    {
      "owner": "Ryan Stagg",
      "avgFor": 122.1,
      "avgAgainst": 121.1
    },
    {
      "owner": "Michael Albright",
      "avgFor": 122.8,
      "avgAgainst": 115.6
    },
    {
      "owner": "Jordan Cook",
      "avgFor": 120.7,
      "avgAgainst": 116.6
    },
    {
      "owner": "Matt Denning",
      "avgFor": 117.1,
      "avgAgainst": 117.8
    },
    {
      "owner": "Jacob Johnson",
      "avgFor": 119.1,
      "avgAgainst": 116.5
    },
    {
      "owner": "Michael Coghlin",
      "avgFor": 119,
      "avgAgainst": 114.1
    },
    {
      "owner": "Donald Smith",
      "avgFor": 118,
      "avgAgainst": 116.2
    },
    {
      "owner": "Jay Turnipseed",
      "avgFor": 116.5,
      "avgAgainst": 113.7
    },
    {
      "owner": "Ross Wicklund",
      "avgFor": 115.8,
      "avgAgainst": 115.5
    },
    {
      "owner": "Mike McGrath",
      "avgFor": 117.3,
      "avgAgainst": 117.5
    },
    {
      "owner": "Matt Pohlen",
      "avgFor": 116.9,
      "avgAgainst": 122.3
    },
    {
      "owner": "Gavin Rudoll",
      "avgFor": 116.4,
      "avgAgainst": 119.7
    },
    {
      "owner": "Nash O'Fallon",
      "avgFor": 116.1,
      "avgAgainst": 118.3
    },
    {
      "owner": "Johnny Saliba",
      "avgFor": 114.8,
      "avgAgainst": 113.2
    },
    {
      "owner": "Alex Hines",
      "avgFor": 117.1,
      "avgAgainst": 118.1
    },
    {
      "owner": "Chris Bernosky",
      "avgFor": 114.4,
      "avgAgainst": 120.7
    },
    {
      "owner": "Jeremy Latronica",
      "avgFor": 116.4,
      "avgAgainst": 118.8
    },
    {
      "owner": "Greg MacDonald",
      "avgFor": 117.3,
      "avgAgainst": 115.2
    },
    {
      "owner": "Grant Earwood",
      "avgFor": 110.8,
      "avgAgainst": 121.4
    },
    {
      "owner": "Nick Janusz",
      "avgFor": 111.2,
      "avgAgainst": 119.5
    },
    {
      "owner": "Michael Riedl",
      "avgFor": 110.5,
      "avgAgainst": 115.1
    },
    {
      "owner": "Shayne Turner",
      "avgFor": 107,
      "avgAgainst": 114.3
    },
    {
      "owner": "Dustin Hejdak",
      "avgFor": 107,
      "avgAgainst": 123.5
    },
    {
      "owner": "Jackson Kurtz",
      "avgFor": 96.4,
      "avgAgainst": 115
    },
    {
      "owner": "Zach Shepherd",
      "avgFor": 118.3,
      "avgAgainst": 118.4
    }
  ],
  "allTimeStats": [
    {
      "owner": "Michael Coghlin",
      "wins": 62,
      "losses": 48,
      "ties": 0,
      "pointsFor": 11538.2,
      "pointsAgainst": 11072.4,
      "championships": 1
    },
    {
      "owner": "Mike McGrath",
      "wins": 61,
      "losses": 50,
      "ties": 0,
      "pointsFor": 11495.8,
      "pointsAgainst": 11510.3,
      "championships": 1
    },
    {
      "owner": "Alex Burtin",
      "wins": 60,
      "losses": 50,
      "ties": 0,
      "pointsFor": 11753,
      "pointsAgainst": 11208.4,
      "championships": 1
    },
    {
      "owner": "Jay Turnipseed",
      "wins": 66,
      "losses": 41,
      "ties": 0,
      "pointsFor": 10953.4,
      "pointsAgainst": 10689,
      "championships": 0
    },
    {
      "owner": "Mason Biberstein",
      "wins": 63,
      "losses": 45,
      "ties": 0,
      "pointsFor": 11870.5,
      "pointsAgainst": 11099.2,
      "championships": 2
    },
    {
      "owner": "Jordan Cook",
      "wins": 58,
      "losses": 51,
      "ties": 0,
      "pointsFor": 11584.5,
      "pointsAgainst": 11196.7,
      "championships": 0
    },
    {
      "owner": "Ryan Stagg",
      "wins": 57,
      "losses": 54,
      "ties": 0,
      "pointsFor": 11964,
      "pointsAgainst": 11866.6,
      "championships": 0
    },
    {
      "owner": "Gavin Rudoll",
      "wins": 57,
      "losses": 51,
      "ties": 0,
      "pointsFor": 11057.1,
      "pointsAgainst": 11367.3,
      "championships": 0
    },
    {
      "owner": "Johnny Saliba",
      "wins": 57,
      "losses": 52,
      "ties": 0,
      "pointsFor": 11023.6,
      "pointsAgainst": 10868.8,
      "championships": 0
    },
    {
      "owner": "TJ Clark",
      "wins": 51,
      "losses": 58,
      "ties": 0,
      "pointsFor": 11436.7,
      "pointsAgainst": 11176.5,
      "championships": 0
    },
    {
      "owner": "Ross Wicklund",
      "wins": 52,
      "losses": 56,
      "ties": 0,
      "pointsFor": 11000.7,
      "pointsAgainst": 10975.5,
      "championships": 1
    },
    {
      "owner": "Matt Denning",
      "wins": 47,
      "losses": 62,
      "ties": 0,
      "pointsFor": 11241.4,
      "pointsAgainst": 11312.4,
      "championships": 0
    },
    {
      "owner": "Jacob Johnson",
      "wins": 55,
      "losses": 53,
      "ties": 0,
      "pointsFor": 11311.7,
      "pointsAgainst": 11066.4,
      "championships": 0
    },
    {
      "owner": "Greg MacDonald",
      "wins": 58,
      "losses": 51,
      "ties": 0,
      "pointsFor": 11256.1,
      "pointsAgainst": 11056.2,
      "championships": 0
    },
    {
      "owner": "Donald Smith",
      "wins": 52,
      "losses": 58,
      "ties": 0,
      "pointsFor": 11448.2,
      "pointsAgainst": 11275.6,
      "championships": 0
    },
    {
      "owner": "Chris Bernosky",
      "wins": 51,
      "losses": 57,
      "ties": 0,
      "pointsFor": 10863.9,
      "pointsAgainst": 11468.3,
      "championships": 0
    },
    {
      "owner": "Nash O'Fallon",
      "wins": 54,
      "losses": 55,
      "ties": 0,
      "pointsFor": 11147.4,
      "pointsAgainst": 11357.7,
      "championships": 0
    },
    {
      "owner": "Jeremy Latronica",
      "wins": 51,
      "losses": 58,
      "ties": 0,
      "pointsFor": 11174.5,
      "pointsAgainst": 11402.9,
      "championships": 0
    },
    {
      "owner": "Michael Albright",
      "wins": 53,
      "losses": 40,
      "ties": 0,
      "pointsFor": 9820.2,
      "pointsAgainst": 9248.4,
      "championships": 0
    },
    {
      "owner": "Grant Earwood",
      "wins": 42,
      "losses": 68,
      "ties": 0,
      "pointsFor": 10747.8,
      "pointsAgainst": 11777,
      "championships": 0
    },
    {
      "owner": "Michael Riedl",
      "wins": 46,
      "losses": 61,
      "ties": 0,
      "pointsFor": 10387.6,
      "pointsAgainst": 10816.6,
      "championships": 0
    },
    {
      "owner": "Nick Janusz",
      "wins": 40,
      "losses": 54,
      "ties": 0,
      "pointsFor": 9004.4,
      "pointsAgainst": 9682.2,
      "championships": 0
    },
    {
      "owner": "Chance Lucas",
      "wins": 25,
      "losses": 7,
      "ties": 0,
      "pointsFor": 4190.5,
      "pointsAgainst": 3548.2,
      "championships": 1
    },
    {
      "owner": "Alex Hines",
      "wins": 35,
      "losses": 43,
      "ties": 0,
      "pointsFor": 7613.8,
      "pointsAgainst": 7676.1,
      "championships": 0
    },
    {
      "owner": "Dustin Hejdak",
      "wins": 17,
      "losses": 30,
      "ties": 0,
      "pointsFor": 5028,
      "pointsAgainst": 5803.5,
      "championships": 0
    },
    {
      "owner": "Ross Netzel",
      "wins": 8,
      "losses": 8,
      "ties": 0,
      "pointsFor": 1967.6,
      "pointsAgainst": 1867.7,
      "championships": 0
    },
    {
      "owner": "Matt Pohlen",
      "wins": 6,
      "losses": 9,
      "ties": 0,
      "pointsFor": 1753.5,
      "pointsAgainst": 1834.6,
      "championships": 0
    },
    {
      "owner": "Shayne Turner",
      "wins": 6,
      "losses": 9,
      "ties": 0,
      "pointsFor": 1604.7,
      "pointsAgainst": 1714.5,
      "championships": 0
    },
    {
      "owner": "Jackson Kurtz",
      "wins": 5,
      "losses": 11,
      "ties": 0,
      "pointsFor": 1541.8,
      "pointsAgainst": 1840.6,
      "championships": 0
    },
    {
      "owner": "Zach Shepherd",
      "wins": 12,
      "losses": 17,
      "ties": 0,
      "pointsFor": 1892.8,
      "pointsAgainst": 1894.1,
      "championships": 0
    }
  ],
  "endOfYearStandings": [
    {
      "year": 2025,
      "champion": "Mike McGrath",
      "runnerUp": "Jay Turnipseed",
      "third": "Jacob Johnson",
      "last": "Ryan Stagg"
    },
    {
      "year": 2024,
      "champion": "Mason Biberstein",
      "runnerUp": "Greg MacDonald",
      "third": "Nash O'Fallon",
      "last": "Ross Wicklund"
    },
    {
      "year": 2023,
      "champion": "Chance Lucas",
      "runnerUp": "Michael Riedl",
      "third": "Mason Biberstein",
      "last": "Alex Hines"
    },
    {
      "year": 2022,
      "champion": "Mason Biberstein",
      "runnerUp": "Mike McGrath",
      "third": "Jay Turnipseed",
      "last": "Jordan Cook"
    },
    {
      "year": 2021,
      "champion": "Alex Burtin",
      "runnerUp": "Johnny Saliba",
      "third": "Chris Bernosky",
      "last": "Jacob Johnson"
    },
    {
      "year": 2020,
      "champion": "Michael Coghlin",
      "runnerUp": "Michael Albright",
      "third": "Jacob Johnson",
      "last": "Michael Riedl"
    },
    {
      "year": 2019,
      "champion": "Ross Wicklund",
      "runnerUp": "Jacob Johnson",
      "third": "Johnny Saliba",
      "last": "Nash O'Fallon"
    }
  ],
  "teamInquiry": [
    {
      "year": 2019,
      "owner": "Alex Burtin",
      "team": "",
      "record": "8-7",
      "pointsFor": 1826.4,
      "pointsAgainst": 1857.5,
      "finish": 10
    },
    {
      "year": 2020,
      "owner": "Alex Burtin",
      "team": "",
      "record": "10-6",
      "pointsFor": 1888.8,
      "pointsAgainst": 1836.3,
      "finish": 5
    },
    {
      "year": 2021,
      "owner": "Alex Burtin",
      "team": "",
      "record": "12-5",
      "pointsFor": 2320.1,
      "pointsAgainst": 1905.5,
      "finish": 1
    },
    {
      "year": 2022,
      "owner": "Alex Burtin",
      "team": "",
      "record": "11-5",
      "pointsFor": 2065.7,
      "pointsAgainst": 1736,
      "finish": 12
    },
    {
      "year": 2023,
      "owner": "Alex Burtin",
      "team": "",
      "record": "4-13",
      "pointsFor": 1749.2,
      "pointsAgainst": 1917.1,
      "finish": ""
    },
    {
      "year": 2021,
      "owner": "Alex Hines",
      "team": "",
      "record": "5-11",
      "pointsFor": 1864,
      "pointsAgainst": 1971.6,
      "finish": 23
    },
    {
      "year": 2022,
      "owner": "Alex Hines",
      "team": "",
      "record": "10-6",
      "pointsFor": 1814,
      "pointsAgainst": 1797.6,
      "finish": 9
    },
    {
      "year": 2023,
      "owner": "Alex Hines",
      "team": "",
      "record": "5-11",
      "pointsFor": 1852.6,
      "pointsAgainst": 1866.1,
      "finish": ""
    },
    {
      "year": 2022,
      "owner": "Chance Lucas",
      "team": "",
      "record": "12-4",
      "pointsFor": 2043.5,
      "pointsAgainst": 1823.3,
      "finish": 4
    },
    {
      "year": 2023,
      "owner": "Chance Lucas",
      "team": "",
      "record": "13-3",
      "pointsFor": 2147,
      "pointsAgainst": 1724.9,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "8-7",
      "pointsFor": 1717.6,
      "pointsAgainst": 1758.8,
      "finish": 12
    },
    {
      "year": 2020,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "6-9",
      "pointsFor": 1697.9,
      "pointsAgainst": 1910.5,
      "finish": 21
    },
    {
      "year": 2021,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "12-4",
      "pointsFor": 2098.9,
      "pointsAgainst": 1963.6,
      "finish": 3
    },
    {
      "year": 2022,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "5-12",
      "pointsFor": 1704.6,
      "pointsAgainst": 1952.7,
      "finish": 18
    },
    {
      "year": 2023,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "6-10",
      "pointsFor": 1871.3,
      "pointsAgainst": 1993,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Donald Smith",
      "team": "",
      "record": "8-7",
      "pointsFor": 1819.9,
      "pointsAgainst": 1727.8,
      "finish": 11
    },
    {
      "year": 2020,
      "owner": "Donald Smith",
      "team": "",
      "record": "8-9",
      "pointsFor": 2096.6,
      "pointsAgainst": 2022,
      "finish": 7
    },
    {
      "year": 2021,
      "owner": "Donald Smith",
      "team": "",
      "record": "10-6",
      "pointsFor": 2003.2,
      "pointsAgainst": 1841,
      "finish": 9
    },
    {
      "year": 2022,
      "owner": "Donald Smith",
      "team": "",
      "record": "7-9",
      "pointsFor": 1772.1,
      "pointsAgainst": 1887.3,
      "finish": 16
    },
    {
      "year": 2023,
      "owner": "Donald Smith",
      "team": "",
      "record": "5-11",
      "pointsFor": 1739.1,
      "pointsAgainst": 1902.4,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Dustin Hejdak",
      "team": "",
      "record": "8-7",
      "pointsFor": 1748.7,
      "pointsAgainst": 1902.5,
      "finish": 17
    },
    {
      "year": 2020,
      "owner": "Dustin Hejdak",
      "team": "",
      "record": "3-12",
      "pointsFor": 1486.4,
      "pointsAgainst": 1875,
      "finish": 22
    },
    {
      "year": 2021,
      "owner": "Dustin Hejdak",
      "team": "",
      "record": "6-11",
      "pointsFor": 1792.9,
      "pointsAgainst": 2026,
      "finish": 13
    },
    {
      "year": 2019,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "11-4",
      "pointsFor": 1889.7,
      "pointsAgainst": 1647.1,
      "finish": 6
    },
    {
      "year": 2020,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "7-8",
      "pointsFor": 1771.2,
      "pointsAgainst": 1890.1,
      "finish": 15
    },
    {
      "year": 2021,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "7-10",
      "pointsFor": 1821.2,
      "pointsAgainst": 1976.1,
      "finish": 14
    },
    {
      "year": 2022,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "8-8",
      "pointsFor": 1802.5,
      "pointsAgainst": 1937.7,
      "finish": 15
    },
    {
      "year": 2023,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "9-7",
      "pointsFor": 1902.9,
      "pointsAgainst": 1920.7,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Grant Earwood",
      "team": "",
      "record": "5-10",
      "pointsFor": 1710.8,
      "pointsAgainst": 1790,
      "finish": 20
    },
    {
      "year": 2020,
      "owner": "Grant Earwood",
      "team": "",
      "record": "5-10",
      "pointsFor": 1669.4,
      "pointsAgainst": 1955.4,
      "finish": 23
    },
    {
      "year": 2021,
      "owner": "Grant Earwood",
      "team": "",
      "record": "6-10",
      "pointsFor": 1757,
      "pointsAgainst": 1894.5,
      "finish": 21
    },
    {
      "year": 2022,
      "owner": "Grant Earwood",
      "team": "",
      "record": "6-11",
      "pointsFor": 1847.1,
      "pointsAgainst": 2091.7,
      "finish": 19
    },
    {
      "year": 2023,
      "owner": "Grant Earwood",
      "team": "",
      "record": "10-7",
      "pointsFor": 1989.2,
      "pointsAgainst": 1877.7,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "10-5",
      "pointsFor": 1797.8,
      "pointsAgainst": 1722.7,
      "finish": 7
    },
    {
      "year": 2020,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "9-6",
      "pointsFor": 1844.8,
      "pointsAgainst": 1632.1,
      "finish": 9
    },
    {
      "year": 2021,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "5-12",
      "pointsFor": 1878.4,
      "pointsAgainst": 2162,
      "finish": 16
    },
    {
      "year": 2022,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "9-7",
      "pointsFor": 1809.1,
      "pointsAgainst": 1750.7,
      "finish": 7
    },
    {
      "year": 2023,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "6-11",
      "pointsFor": 1795.4,
      "pointsAgainst": 1971.5,
      "finish": ""
    },
    {
      "year": 2020,
      "owner": "Jackson Kurtz",
      "team": "",
      "record": "5-11",
      "pointsFor": 1541.8,
      "pointsAgainst": 1840.6,
      "finish": 14
    },
    {
      "year": 2019,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "9-7",
      "pointsFor": 2012.2,
      "pointsAgainst": 1820.7,
      "finish": 2
    },
    {
      "year": 2020,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "10-5",
      "pointsFor": 1962.5,
      "pointsAgainst": 1819.2,
      "finish": 3
    },
    {
      "year": 2021,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "3-13",
      "pointsFor": 1713.8,
      "pointsAgainst": 1998.9,
      "finish": 24
    },
    {
      "year": 2022,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "7-9",
      "pointsFor": 1740,
      "pointsAgainst": 1738,
      "finish": 10
    },
    {
      "year": 2023,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "10-6",
      "pointsFor": 1990,
      "pointsAgainst": 1873.9,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "9-6",
      "pointsFor": 1795,
      "pointsAgainst": 1711.2,
      "finish": 9
    },
    {
      "year": 2020,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "6-9",
      "pointsFor": 1634,
      "pointsAgainst": 1756,
      "finish": 19
    },
    {
      "year": 2021,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "11-5",
      "pointsFor": 1990,
      "pointsAgainst": 1786.7,
      "finish": 8
    },
    {
      "year": 2022,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "13-3",
      "pointsFor": 2061.2,
      "pointsAgainst": 1783.5,
      "finish": 3
    },
    {
      "year": 2023,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "6-10",
      "pointsFor": 1699.6,
      "pointsAgainst": 1876.2,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "3-12",
      "pointsFor": 1476.5,
      "pointsAgainst": 1767.8,
      "finish": 23
    },
    {
      "year": 2020,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "5-11",
      "pointsFor": 1862.7,
      "pointsAgainst": 1901.9,
      "finish": 20
    },
    {
      "year": 2021,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "11-5",
      "pointsFor": 1947.8,
      "pointsAgainst": 1849.9,
      "finish": 7
    },
    {
      "year": 2022,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "8-9",
      "pointsFor": 1987.2,
      "pointsAgainst": 1940.1,
      "finish": 6
    },
    {
      "year": 2023,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "8-8",
      "pointsFor": 1861,
      "pointsAgainst": 2057.4,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "10-5",
      "pointsFor": 1817.1,
      "pointsAgainst": 1560,
      "finish": 3
    },
    {
      "year": 2020,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "6-9",
      "pointsFor": 1661.3,
      "pointsAgainst": 1744.8,
      "finish": 18
    },
    {
      "year": 2021,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "9-7",
      "pointsFor": 1831.5,
      "pointsAgainst": 1894.5,
      "finish": 2
    },
    {
      "year": 2022,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "9-8",
      "pointsFor": 1942.7,
      "pointsAgainst": 1812.5,
      "finish": 14
    },
    {
      "year": 2023,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "8-8",
      "pointsFor": 1850.2,
      "pointsAgainst": 1834.5,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Jordan Cook",
      "team": "",
      "record": "9-7",
      "pointsFor": 2076.2,
      "pointsAgainst": 1931.1,
      "finish": 8
    },
    {
      "year": 2020,
      "owner": "Jordan Cook",
      "team": "",
      "record": "10-5",
      "pointsFor": 1655.8,
      "pointsAgainst": 1566.8,
      "finish": 8
    },
    {
      "year": 2021,
      "owner": "Jordan Cook",
      "team": "",
      "record": "12-5",
      "pointsFor": 2226.8,
      "pointsAgainst": 1973.8,
      "finish": 5
    },
    {
      "year": 2022,
      "owner": "Jordan Cook",
      "team": "",
      "record": "5-11",
      "pointsFor": 1828.7,
      "pointsAgainst": 1966.7,
      "finish": 24
    },
    {
      "year": 2023,
      "owner": "Jordan Cook",
      "team": "",
      "record": "7-9",
      "pointsFor": 1873.8,
      "pointsAgainst": 1938.4,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "6-9",
      "pointsFor": 1807,
      "pointsAgainst": 1952.6,
      "finish": 22
    },
    {
      "year": 2020,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "8-7",
      "pointsFor": 1871.7,
      "pointsAgainst": 1822.6,
      "finish": 13
    },
    {
      "year": 2021,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "8-8",
      "pointsFor": 1953.1,
      "pointsAgainst": 1837.6,
      "finish": 17
    },
    {
      "year": 2022,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "10-7",
      "pointsFor": 1902.1,
      "pointsAgainst": 1735.2,
      "finish": 1
    },
    {
      "year": 2023,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "11-5",
      "pointsFor": 2207.3,
      "pointsAgainst": 1982.3,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Matt Denning",
      "team": "",
      "record": "8-9",
      "pointsFor": 2057.8,
      "pointsAgainst": 2041.9,
      "finish": 4
    },
    {
      "year": 2020,
      "owner": "Matt Denning",
      "team": "",
      "record": "9-6",
      "pointsFor": 1922.9,
      "pointsAgainst": 1763.9,
      "finish": 10
    },
    {
      "year": 2021,
      "owner": "Matt Denning",
      "team": "",
      "record": "7-9",
      "pointsFor": 1880.1,
      "pointsAgainst": 1870.6,
      "finish": 22
    },
    {
      "year": 2022,
      "owner": "Matt Denning",
      "team": "",
      "record": "9-7",
      "pointsFor": 1959.3,
      "pointsAgainst": 1901.3,
      "finish": 5
    },
    {
      "year": 2023,
      "owner": "Matt Denning",
      "team": "",
      "record": "7-9",
      "pointsFor": 1773.7,
      "pointsAgainst": 1831.7,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Matt Pohlen",
      "team": "",
      "record": "6-9",
      "pointsFor": 1753.5,
      "pointsAgainst": 1834.6,
      "finish": 18
    },
    {
      "year": 2020,
      "owner": "Michael Albright",
      "team": "",
      "record": "11-4",
      "pointsFor": 2084.8,
      "pointsAgainst": 1680.6,
      "finish": 2
    },
    {
      "year": 2021,
      "owner": "Michael Albright",
      "team": "",
      "record": "7-9",
      "pointsFor": 1766.2,
      "pointsAgainst": 1778.8,
      "finish": 12
    },
    {
      "year": 2022,
      "owner": "Michael Albright",
      "team": "",
      "record": "8-8",
      "pointsFor": 1902.1,
      "pointsAgainst": 1894.3,
      "finish": 11
    },
    {
      "year": 2023,
      "owner": "Michael Albright",
      "team": "",
      "record": "9-7",
      "pointsFor": 1869.8,
      "pointsAgainst": 1893.2,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "6-9",
      "pointsFor": 1816.3,
      "pointsAgainst": 1844.7,
      "finish": 16
    },
    {
      "year": 2020,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "12-4",
      "pointsFor": 2028.8,
      "pointsAgainst": 1805,
      "finish": 1
    },
    {
      "year": 2021,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "11-5",
      "pointsFor": 1864.1,
      "pointsAgainst": 1759.6,
      "finish": 11
    },
    {
      "year": 2022,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "9-7",
      "pointsFor": 1748.4,
      "pointsAgainst": 1743.6,
      "finish": 13
    },
    {
      "year": 2023,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "11-6",
      "pointsFor": 2082.1,
      "pointsAgainst": 1953.6,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Michael Riedl",
      "team": "",
      "record": "4-11",
      "pointsFor": 1442.5,
      "pointsAgainst": 1799.6,
      "finish": 21
    },
    {
      "year": 2020,
      "owner": "Michael Riedl",
      "team": "",
      "record": "5-10",
      "pointsFor": 1589.4,
      "pointsAgainst": 1729,
      "finish": 24
    },
    {
      "year": 2021,
      "owner": "Michael Riedl",
      "team": "",
      "record": "9-7",
      "pointsFor": 1839.9,
      "pointsAgainst": 1819.1,
      "finish": 10
    },
    {
      "year": 2022,
      "owner": "Michael Riedl",
      "team": "",
      "record": "3-12",
      "pointsFor": 1545.4,
      "pointsAgainst": 1684.2,
      "finish": 23
    },
    {
      "year": 2023,
      "owner": "Michael Riedl",
      "team": "",
      "record": "11-5",
      "pointsFor": 1968.4,
      "pointsAgainst": 1765.4,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Mike McGrath",
      "team": "",
      "record": "9-7",
      "pointsFor": 1881.5,
      "pointsAgainst": 1943.2,
      "finish": 14
    },
    {
      "year": 2020,
      "owner": "Mike McGrath",
      "team": "",
      "record": "8-7",
      "pointsFor": 1585.2,
      "pointsAgainst": 1694.2,
      "finish": 16
    },
    {
      "year": 2021,
      "owner": "Mike McGrath",
      "team": "",
      "record": "9-8",
      "pointsFor": 2119.6,
      "pointsAgainst": 2068.3,
      "finish": 4
    },
    {
      "year": 2022,
      "owner": "Mike McGrath",
      "team": "",
      "record": "11-6",
      "pointsFor": 1919.3,
      "pointsAgainst": 1789.2,
      "finish": 2
    },
    {
      "year": 2023,
      "owner": "Mike McGrath",
      "team": "",
      "record": "9-8",
      "pointsFor": 2106.1,
      "pointsAgainst": 2072.3,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "4-11",
      "pointsFor": 1648.2,
      "pointsAgainst": 1899.1,
      "finish": 24
    },
    {
      "year": 2020,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "10-5",
      "pointsFor": 2099,
      "pointsAgainst": 1675.4,
      "finish": 11
    },
    {
      "year": 2021,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "9-8",
      "pointsFor": 1928,
      "pointsAgainst": 1931.1,
      "finish": 6
    },
    {
      "year": 2022,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "6-10",
      "pointsFor": 1740.4,
      "pointsAgainst": 1926.9,
      "finish": 22
    },
    {
      "year": 2023,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "7-10",
      "pointsFor": 1884.1,
      "pointsAgainst": 2083.8,
      "finish": ""
    },
    {
      "year": 2020,
      "owner": "Nick Janusz",
      "team": "",
      "record": "6-10",
      "pointsFor": 1983.1,
      "pointsAgainst": 2037.4,
      "finish": 17
    },
    {
      "year": 2021,
      "owner": "Nick Janusz",
      "team": "",
      "record": "6-10",
      "pointsFor": 1741.6,
      "pointsAgainst": 1965.6,
      "finish": 19
    },
    {
      "year": 2022,
      "owner": "Nick Janusz",
      "team": "",
      "record": "7-9",
      "pointsFor": 1652.2,
      "pointsAgainst": 1708.4,
      "finish": 21
    },
    {
      "year": 2023,
      "owner": "Nick Janusz",
      "team": "",
      "record": "7-10",
      "pointsFor": 1722.7,
      "pointsAgainst": 1974.8,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Ross Netzel",
      "team": "",
      "record": "8-8",
      "pointsFor": 1967.6,
      "pointsAgainst": 1867.7,
      "finish": 13
    },
    {
      "year": 2019,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "12-3",
      "pointsFor": 2165,
      "pointsAgainst": 1748.2,
      "finish": 1
    },
    {
      "year": 2020,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "9-7",
      "pointsFor": 1843.2,
      "pointsAgainst": 1847.8,
      "finish": 6
    },
    {
      "year": 2021,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "7-9",
      "pointsFor": 1762.5,
      "pointsAgainst": 1795.7,
      "finish": 18
    },
    {
      "year": 2022,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "6-10",
      "pointsFor": 1813,
      "pointsAgainst": 1860.1,
      "finish": 20
    },
    {
      "year": 2023,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "7-9",
      "pointsFor": 1696,
      "pointsAgainst": 1840,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "6-10",
      "pointsFor": 1784.8,
      "pointsAgainst": 2000.3,
      "finish": 15
    },
    {
      "year": 2020,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "8-7",
      "pointsFor": 1805.6,
      "pointsAgainst": 1889.2,
      "finish": 4
    },
    {
      "year": 2021,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "9-7",
      "pointsFor": 2068.4,
      "pointsAgainst": 1921.7,
      "finish": 15
    },
    {
      "year": 2022,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "8-9",
      "pointsFor": 1836.7,
      "pointsAgainst": 2006.1,
      "finish": 8
    },
    {
      "year": 2023,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "11-6",
      "pointsFor": 2318.2,
      "pointsAgainst": 1950.9,
      "finish": ""
    },
    {
      "year": 2019,
      "owner": "Shayne Turner",
      "team": "",
      "record": "6-9",
      "pointsFor": 1604.7,
      "pointsAgainst": 1714.5,
      "finish": 19
    },
    {
      "year": 2019,
      "owner": "TJ Clark",
      "team": "",
      "record": "11-5",
      "pointsFor": 2077.3,
      "pointsAgainst": 1850.5,
      "finish": 5
    },
    {
      "year": 2020,
      "owner": "TJ Clark",
      "team": "",
      "record": "8-7",
      "pointsFor": 1812.8,
      "pointsAgainst": 1703.9,
      "finish": 12
    },
    {
      "year": 2021,
      "owner": "TJ Clark",
      "team": "",
      "record": "5-12",
      "pointsFor": 1922.8,
      "pointsAgainst": 2099.7,
      "finish": 20
    },
    {
      "year": 2022,
      "owner": "TJ Clark",
      "team": "",
      "record": "8-8",
      "pointsFor": 1752.3,
      "pointsAgainst": 1722.5,
      "finish": 17
    },
    {
      "year": 2023,
      "owner": "TJ Clark",
      "team": "",
      "record": "9-7",
      "pointsFor": 2146.3,
      "pointsAgainst": 1994.2,
      "finish": ""
    },
    {
      "year": 2024,
      "owner": "Alex Burtin",
      "team": "",
      "record": "8-8",
      "pointsFor": 1902.8,
      "pointsAgainst": 1956,
      "finish": 9
    },
    {
      "year": 2024,
      "owner": "Alex Hines",
      "team": "",
      "record": "7-10",
      "pointsFor": 2083.2,
      "pointsAgainst": 2040.8,
      "finish": 18
    },
    {
      "year": 2024,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "8-8",
      "pointsFor": 1773.6,
      "pointsAgainst": 1889.7,
      "finish": 10
    },
    {
      "year": 2024,
      "owner": "Donald Smith",
      "team": "",
      "record": "9-8",
      "pointsFor": 2017.3,
      "pointsAgainst": 1895.1,
      "finish": 8
    },
    {
      "year": 2024,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "6-10",
      "pointsFor": 1869.6,
      "pointsAgainst": 1995.6,
      "finish": 12
    },
    {
      "year": 2024,
      "owner": "Grant Earwood",
      "team": "",
      "record": "6-11",
      "pointsFor": 1774.3,
      "pointsAgainst": 2167.7,
      "finish": 20
    },
    {
      "year": 2024,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "12-4",
      "pointsFor": 2130.6,
      "pointsAgainst": 1817.2,
      "finish": 2
    },
    {
      "year": 2024,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "8-8",
      "pointsFor": 1893.2,
      "pointsAgainst": 1815.7,
      "finish": 11
    },
    {
      "year": 2024,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "10-6",
      "pointsFor": 1773.6,
      "pointsAgainst": 1775.4,
      "finish": 4
    },
    {
      "year": 2024,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "9-7",
      "pointsFor": 2039.3,
      "pointsAgainst": 1885.8,
      "finish": 13
    },
    {
      "year": 2024,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "6-11",
      "pointsFor": 1920.8,
      "pointsAgainst": 2022.5,
      "finish": 19
    },
    {
      "year": 2024,
      "owner": "Jordan Cook",
      "team": "",
      "record": "7-9",
      "pointsFor": 1923.2,
      "pointsAgainst": 1819.9,
      "finish": 14
    },
    {
      "year": 2024,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "13-3",
      "pointsFor": 2129.3,
      "pointsAgainst": 1768.9,
      "finish": 1
    },
    {
      "year": 2024,
      "owner": "Matt Denning",
      "team": "",
      "record": "4-12",
      "pointsFor": 1647.6,
      "pointsAgainst": 1903,
      "finish": 22
    },
    {
      "year": 2024,
      "owner": "Michael Albright",
      "team": "",
      "record": "11-6",
      "pointsFor": 2197.3,
      "pointsAgainst": 2001.5,
      "finish": 5
    },
    {
      "year": 2024,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "7-10",
      "pointsFor": 1998.5,
      "pointsAgainst": 1965.9,
      "finish": 16
    },
    {
      "year": 2024,
      "owner": "Michael Riedl",
      "team": "",
      "record": "11-6",
      "pointsFor": 2002,
      "pointsAgainst": 2019.3,
      "finish": 7
    },
    {
      "year": 2024,
      "owner": "Mike McGrath",
      "team": "",
      "record": "8-8",
      "pointsFor": 1884.1,
      "pointsAgainst": 1943.1,
      "finish": 15
    },
    {
      "year": 2024,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "10-6",
      "pointsFor": 1847.7,
      "pointsAgainst": 1841.4,
      "finish": 3
    },
    {
      "year": 2024,
      "owner": "Nick Janusz",
      "team": "",
      "record": "8-8",
      "pointsFor": 1904.8,
      "pointsAgainst": 1996,
      "finish": 17
    },
    {
      "year": 2024,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "5-11",
      "pointsFor": 1721,
      "pointsAgainst": 1883.7,
      "finish": 24
    },
    {
      "year": 2024,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "10-7",
      "pointsFor": 2150.3,
      "pointsAgainst": 2098.4,
      "finish": 6
    },
    {
      "year": 2024,
      "owner": "TJ Clark",
      "team": "",
      "record": "6-10",
      "pointsFor": 1725.2,
      "pointsAgainst": 1805.7,
      "finish": 23
    },
    {
      "year": 2024,
      "owner": "Zach Shepherd",
      "team": "",
      "record": "7-9",
      "pointsFor": 1892.8,
      "pointsAgainst": 1894.1,
      "finish": 21
    },
    {
      "year": 2025,
      "owner": "Alex Burtin",
      "team": "",
      "record": "7-6",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 9
    },
    {
      "year": 2025,
      "owner": "Alex Hines",
      "team": "",
      "record": "8-5",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 4
    },
    {
      "year": 2025,
      "owner": "Chris Bernosky",
      "team": "",
      "record": "6-7",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 18
    },
    {
      "year": 2025,
      "owner": "Donald Smith",
      "team": "",
      "record": "5-8",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 22
    },
    {
      "year": 2025,
      "owner": "Gavin Rudoll",
      "team": "",
      "record": "9-4",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 5
    },
    {
      "year": 2025,
      "owner": "Grant Earwood",
      "team": "",
      "record": "4-9",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 20
    },
    {
      "year": 2025,
      "owner": "Greg MacDonald",
      "team": "",
      "record": "7-6",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 10
    },
    {
      "year": 2025,
      "owner": "Jacob Johnson",
      "team": "",
      "record": "8-5",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 3
    },
    {
      "year": 2025,
      "owner": "Jay Turnipseed",
      "team": "",
      "record": "11-2",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 2
    },
    {
      "year": 2025,
      "owner": "Jeremy Latronica",
      "team": "",
      "record": "7-6",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 12
    },
    {
      "year": 2025,
      "owner": "Johnny Saliba",
      "team": "",
      "record": "9-4",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 6
    },
    {
      "year": 2025,
      "owner": "Jordan Cook",
      "team": "",
      "record": "8-5",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 7
    },
    {
      "year": 2025,
      "owner": "Mason Biberstein",
      "team": "",
      "record": "7-6",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 17
    },
    {
      "year": 2025,
      "owner": "Matt Denning",
      "team": "",
      "record": "3-10",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 14
    },
    {
      "year": 2025,
      "owner": "Michael Albright",
      "team": "",
      "record": "7-6",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 19
    },
    {
      "year": 2025,
      "owner": "Michael Coghlin",
      "team": "",
      "record": "6-7",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 11
    },
    {
      "year": 2025,
      "owner": "Michael Riedl",
      "team": "",
      "record": "3-10",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 23
    },
    {
      "year": 2025,
      "owner": "Mike McGrath",
      "team": "",
      "record": "7-6",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 1
    },
    {
      "year": 2025,
      "owner": "Nash O'Fallon",
      "team": "",
      "record": "8-5",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 8
    },
    {
      "year": 2025,
      "owner": "Nick Janusz",
      "team": "",
      "record": "6-7",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 16
    },
    {
      "year": 2025,
      "owner": "Ross Wicklund",
      "team": "",
      "record": "6-7",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 15
    },
    {
      "year": 2025,
      "owner": "Ryan Stagg",
      "team": "",
      "record": "5-8",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 24
    },
    {
      "year": 2025,
      "owner": "TJ Clark",
      "team": "",
      "record": "4-9",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 13
    },
    {
      "year": 2025,
      "owner": "Zach Shepherd",
      "team": "",
      "record": "5-8",
      "pointsFor": null,
      "pointsAgainst": null,
      "finish": 21
    }
  ],
  "headToHeadInquiry": [
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Alex Hines",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Chance Lucas",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Chris Bernosky",
      "aWins": 6,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Donald Smith",
      "aWins": 6,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Dustin Hejdak",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Gavin Rudoll",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Grant Earwood",
      "aWins": 7,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jacob Johnson",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jeremy Latronica",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jordan Cook",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Nash O'Fallon",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Ross Wicklund",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Chance Lucas",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Chris Bernosky",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Donald Smith",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Dustin Hejdak",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Gavin Rudoll",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Grant Earwood",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jacob Johnson",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jeremy Latronica",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Mason Biberstein",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Matt Denning",
      "aWins": 4,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Chris Bernosky",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Donald Smith",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Grant Earwood",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Greg MacDonald",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jacob Johnson",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jay Turnipseed",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jeremy Latronica",
      "aWins": 5,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Johnny Saliba",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jordan Cook",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Michael Coghlin",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Nash O'Fallon",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Donald Smith",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Dustin Hejdak",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Gavin Rudoll",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Grant Earwood",
      "aWins": 3,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jacob Johnson",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jeremy Latronica",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jordan Cook",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Mason Biberstein",
      "aWins": 6,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Michael Coghlin",
      "aWins": 3,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Nash O'Fallon",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Ryan Stagg",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Dustin Hejdak",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Gavin Rudoll",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Grant Earwood",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Greg MacDonald",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jackson Kurtz",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jacob Johnson",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jay Turnipseed",
      "aWins": 5,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jeremy Latronica",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jordan Cook",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Michael Coghlin",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Nash O'Fallon",
      "aWins": 0,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Nick Janusz",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Gavin Rudoll",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Grant Earwood",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Greg MacDonald",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jackson Kurtz",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jacob Johnson",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jeremy Latronica",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Johnny Saliba",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jordan Cook",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Nick Janusz",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Grant Earwood",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Greg MacDonald",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jacob Johnson",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Mason Biberstein",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Michael Riedl",
      "aWins": 5,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Nash O'Fallon",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Ryan Stagg",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "TJ Clark",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jacob Johnson",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jordan Cook",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Michael Riedl",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Mike McGrath",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Nash O'Fallon",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jackson Kurtz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jacob Johnson",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jay Turnipseed",
      "aWins": 8,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Mason Biberstein",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Matt Denning",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Michael Coghlin",
      "aWins": 5,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Nick Janusz",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Ross Wicklund",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Jacob Johnson",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Mason Biberstein",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Matt Denning",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Mike McGrath",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Jay Turnipseed",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Michael Albright",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Mike McGrath",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "TJ Clark",
      "aWins": 4,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Jeremy Latronica",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Michael Albright",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Michael Riedl",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Mike McGrath",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Nash O'Fallon",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Nick Janusz",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Ross Netzel",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Ross Wicklund",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Jordan Cook",
      "aWins": 3,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Michael Riedl",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 6,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Ross Wicklund",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Jordan Cook",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Mason Biberstein",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Michael Albright",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Mike McGrath",
      "aWins": 4,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Nash O'Fallon",
      "aWins": 3,
      "bWins": 8,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Ryan Stagg",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Matt Denning",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Michael Albright",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Michael Coghlin",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Michael Riedl",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Mike McGrath",
      "aWins": 5,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Nash O'Fallon",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Michael Albright",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Michael Coghlin",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Michael Riedl",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Nash O'Fallon",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Nick Janusz",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Matt Pohlen",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Michael Coghlin",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Mike McGrath",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Nash O'Fallon",
      "aWins": 4,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Ross Netzel",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Shayne Turner",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Michael Coghlin",
      "aWins": 1,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Nash O'Fallon",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Nick Janusz",
      "aWins": 5,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "TJ Clark",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Nick Janusz",
      "aWins": 5,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Nash O'Fallon",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Ross Wicklund",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Ross Netzel",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Ryan Stagg",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Nick Janusz",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nick Janusz",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Ross Netzel",
      "ownerB": "Shayne Turner",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Ross Wicklund",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 10,
      "ties": 0
    },
    {
      "ownerA": "Ross Wicklund",
      "ownerB": "TJ Clark",
      "aWins": 5,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Ryan Stagg",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "TJ Clark",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Nick Janusz",
      "ownerB": "Zach Shepherd",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    }
  ],
  "regularSeasonRecords": {
    "Highest Score (Single Game)": [
      {
        "holder": "Michael Albright",
        "opponent": "Dustin Hejdak",
        "value": 227.9,
        "year": 2020,
        "week": 2
      },
      {
        "holder": "Jordan Cook",
        "opponent": "Dustin Hejdak",
        "value": 212.3,
        "year": 2019,
        "week": 6
      },
      {
        "holder": "Chris Bernosky",
        "opponent": "Mason Biberstein",
        "value": 209.9,
        "year": 2021,
        "week": 5
      },
      {
        "holder": "Ross Wicklund",
        "opponent": "TJ Clark",
        "value": 207.6,
        "year": 2019,
        "week": 8
      },
      {
        "holder": "Mason Biberstein",
        "opponent": "Alex Hines",
        "value": 204.5,
        "year": 2023,
        "week": 4
      },
      {
        "holder": "Nash O'Fallon",
        "opponent": "Chris Bernosky",
        "value": 198.1,
        "year": 2020,
        "week": 8
      },
      {
        "holder": "Michael Coghlin",
        "opponent": "Jacob Johnson",
        "value": 193.3,
        "year": 2021,
        "week": 2
      },
      {
        "holder": "Jacob Johnson",
        "opponent": "Nick Janusz",
        "value": 191.9,
        "year": 2021,
        "week": 6
      },
      {
        "holder": "Chance Lucas",
        "opponent": "Nash O'Fallon",
        "value": 189.3,
        "year": 2023,
        "week": 3
      },
      {
        "holder": "Ross Wicklund",
        "opponent": "Dustin Hejdak",
        "value": 188.8,
        "year": 2019,
        "week": 5
      }
    ],
    "Lowest Score (Single Game)": [
      {
        "holder": "Ryan Stagg",
        "opponent": "Mike McGrath",
        "value": 40.7,
        "year": 2022,
        "week": 6
      },
      {
        "holder": "Jay Turnipseed",
        "opponent": "Michael Riedl",
        "value": 48,
        "year": 2023,
        "week": 10
      },
      {
        "holder": "Jeremy Latronica",
        "opponent": "Johnny Saliba",
        "value": 50,
        "year": 2019,
        "week": 9
      },
      {
        "holder": "Michael Riedl",
        "opponent": "Gavin Rudoll",
        "value": 51.6,
        "year": 2019,
        "week": 12
      },
      {
        "holder": "Jackson Kurtz",
        "opponent": "Michael Riedl",
        "value": 52.9,
        "year": 2020,
        "week": 5
      },
      {
        "holder": "Jackson Kurtz",
        "opponent": "Ross Wicklund",
        "value": 52.9,
        "year": 2020,
        "week": 6
      },
      {
        "holder": "Nick Janusz",
        "opponent": "Michael Coghlin",
        "value": 55,
        "year": 2021,
        "week": 9
      },
      {
        "holder": "Jay Turnipseed",
        "opponent": "Shayne Turner",
        "value": 57.1,
        "year": 2019,
        "week": 9
      },
      {
        "holder": "Jordan Cook",
        "opponent": "Michael Coghlin",
        "value": 57.5,
        "year": 2020,
        "week": 8
      },
      {
        "holder": "Johnny Saliba",
        "opponent": "TJ Clark",
        "value": 58.2,
        "year": 2021,
        "week": 10
      }
    ],
    "Biggest Blowout (Margin of Victory)": [
      {
        "holder": "Johnny Saliba",
        "opponent": "Jeremy Latronica",
        "value": 129.4,
        "year": 2019,
        "week": 9
      },
      {
        "holder": "Michael Albright",
        "opponent": "Dustin Hejdak",
        "value": 125.6,
        "year": 2020,
        "week": 2
      },
      {
        "holder": "Nash O'Fallon",
        "opponent": "Chris Bernosky",
        "value": 114.2,
        "year": 2020,
        "week": 8
      },
      {
        "holder": "Michael Coghlin",
        "opponent": "Jacob Johnson",
        "value": 111.7,
        "year": 2021,
        "week": 2
      },
      {
        "holder": "Jordan Cook",
        "opponent": "Dustin Hejdak",
        "value": 110.4,
        "year": 2019,
        "week": 6
      },
      {
        "holder": "TJ Clark",
        "opponent": "Alex Burtin",
        "value": 104.3,
        "year": 2019,
        "week": 1
      },
      {
        "holder": "Ryan Stagg",
        "opponent": "Ross Wicklund",
        "value": 103.4,
        "year": 2023,
        "week": 4
      },
      {
        "holder": "Jacob Johnson",
        "opponent": "Nick Janusz",
        "value": 94.8,
        "year": 2021,
        "week": 6
      },
      {
        "holder": "Donald Smith",
        "opponent": "Jay Turnipseed",
        "value": 93.7,
        "year": 2020,
        "week": 12
      },
      {
        "holder": "Jay Turnipseed",
        "opponent": "Michael Riedl",
        "value": 91.6,
        "year": 2022,
        "week": 11
      }
    ],
    "Closest Game (Margin of Victory)": [
      {
        "holder": "TJ Clark",
        "opponent": "Dustin Hejdak",
        "value": 0.1,
        "year": 2019,
        "week": 9
      },
      {
        "holder": "Gavin Rudoll",
        "opponent": "Shayne Turner",
        "value": 0.2,
        "year": 2019,
        "week": 6
      },
      {
        "holder": "Michael Coghlin",
        "opponent": "Alex Burtin",
        "value": 0.2,
        "year": 2021,
        "week": 3
      },
      {
        "holder": "Mason Biberstein",
        "opponent": "Michael Albright",
        "value": 0.3,
        "year": 2023,
        "week": 12
      },
      {
        "holder": "Alex Burtin",
        "opponent": "Donald Smith",
        "value": 0.4,
        "year": 2023,
        "week": 2
      },
      {
        "holder": "Mike McGrath",
        "opponent": "Grant Earwood",
        "value": 0.5,
        "year": 2019,
        "week": 7
      },
      {
        "holder": "Mason Biberstein",
        "opponent": "Matt Denning",
        "value": 0.6,
        "year": 2019,
        "week": 11
      },
      {
        "holder": "Jeremy Latronica",
        "opponent": "Jacob Johnson",
        "value": 0.6,
        "year": 2023,
        "week": 10
      },
      {
        "holder": "Mike McGrath",
        "opponent": "Michael Riedl",
        "value": 0.7,
        "year": 2020,
        "week": 4
      },
      {
        "holder": "Michael Albright",
        "opponent": "Ross Wicklund",
        "value": 0.7,
        "year": 2021,
        "week": 3
      }
    ],
    "Highest Combined Score (Both Teams)": [
      {
        "holder": "Mason Biberstein vs Chris Bernosky",
        "opponent": "",
        "value": 381.6,
        "year": 2021,
        "week": 5
      },
      {
        "holder": "Ross Wicklund vs TJ Clark",
        "opponent": "",
        "value": 342.8,
        "year": 2019,
        "week": 8
      },
      {
        "holder": "Mason Biberstein vs Alex Hines",
        "opponent": "",
        "value": 341.7,
        "year": 2023,
        "week": 4
      },
      {
        "holder": "Mike McGrath vs Michael Riedl",
        "opponent": "",
        "value": 339.8,
        "year": 2021,
        "week": 5
      },
      {
        "holder": "Dustin Hejdak vs Michael Albright",
        "opponent": "",
        "value": 330.2,
        "year": 2020,
        "week": 2
      },
      {
        "holder": "Dustin Hejdak vs Ross Wicklund",
        "opponent": "",
        "value": 322.7,
        "year": 2019,
        "week": 5
      },
      {
        "holder": "Mason Biberstein vs TJ Clark",
        "opponent": "",
        "value": 322.4,
        "year": 2023,
        "week": 8
      },
      {
        "holder": "Nash O'Fallon vs Chance Lucas",
        "opponent": "",
        "value": 322.2,
        "year": 2023,
        "week": 3
      },
      {
        "holder": "Michael Albright vs Nick Janusz",
        "opponent": "",
        "value": 318.4,
        "year": 2020,
        "week": 12
      },
      {
        "holder": "Mason Biberstein vs Nash O'Fallon",
        "opponent": "",
        "value": 317.8,
        "year": 2020,
        "week": 2
      }
    ],
    "Lowest Combined Score (Both Teams)": [
      {
        "holder": "Matt Denning vs Greg MacDonald",
        "opponent": "",
        "value": 130,
        "year": 2023,
        "week": 1
      },
      {
        "holder": "Michael Riedl vs Grant Earwood",
        "opponent": "",
        "value": 143.3,
        "year": 2019,
        "week": 11
      },
      {
        "holder": "Gavin Rudoll vs Michael Riedl",
        "opponent": "",
        "value": 144.2,
        "year": 2022,
        "week": 13
      },
      {
        "holder": "Ross Wicklund vs Dustin Hejdak",
        "opponent": "",
        "value": 145.4,
        "year": 2020,
        "week": 8
      },
      {
        "holder": "Michael Riedl vs Jeremy Latronica",
        "opponent": "",
        "value": 145.9,
        "year": 2019,
        "week": 8
      },
      {
        "holder": "Michael Coghlin vs Nick Janusz",
        "opponent": "",
        "value": 148.5,
        "year": 2021,
        "week": 9
      },
      {
        "holder": "Ross Wicklund vs Jackson Kurtz",
        "opponent": "",
        "value": 153.2,
        "year": 2020,
        "week": 6
      },
      {
        "holder": "Johnny Saliba vs Jacob Johnson",
        "opponent": "",
        "value": 153.3,
        "year": 2022,
        "week": 11
      },
      {
        "holder": "Jacob Johnson vs Grant Earwood",
        "opponent": "",
        "value": 154,
        "year": 2021,
        "week": 11
      },
      {
        "holder": "Matt Denning vs Michael Riedl",
        "opponent": "",
        "value": 156.5,
        "year": 2023,
        "week": 9
      }
    ],
    "Fewest Points in a Win": [
      {
        "holder": "Matt Denning",
        "opponent": "Greg MacDonald",
        "value": 68.8,
        "year": 2023,
        "week": 1
      },
      {
        "holder": "Gavin Rudoll",
        "opponent": "Michael Riedl",
        "value": 72.8,
        "year": 2022,
        "week": 13
      },
      {
        "holder": "Michael Riedl",
        "opponent": "Jeremy Latronica",
        "value": 78.2,
        "year": 2019,
        "week": 8
      },
      {
        "holder": "Grant Earwood",
        "opponent": "Michael Riedl",
        "value": 78.4,
        "year": 2019,
        "week": 11
      },
      {
        "holder": "Ross Wicklund",
        "opponent": "Dustin Hejdak",
        "value": 79.9,
        "year": 2020,
        "week": 8
      },
      {
        "holder": "Nash O'Fallon",
        "opponent": "Johnny Saliba",
        "value": 82,
        "year": 2023,
        "week": 4
      },
      {
        "holder": "Michael Coghlin",
        "opponent": "Gavin Rudoll",
        "value": 82.1,
        "year": 2021,
        "week": 8
      },
      {
        "holder": "Michael Albright",
        "opponent": "Michael Riedl",
        "value": 84.5,
        "year": 2021,
        "week": 12
      },
      {
        "holder": "Nash O'Fallon",
        "opponent": "Grant Earwood",
        "value": 85.1,
        "year": 2021,
        "week": 9
      },
      {
        "holder": "TJ Clark",
        "opponent": "Jacob Johnson",
        "value": 87,
        "year": 2021,
        "week": 13
      }
    ],
    "Most Points in a Loss": [
      {
        "holder": "Mason Biberstein",
        "opponent": "Chris Bernosky",
        "value": 171.7,
        "year": 2021,
        "week": 5
      },
      {
        "holder": "Mike McGrath",
        "opponent": "Michael Riedl",
        "value": 161.2,
        "year": 2021,
        "week": 5
      },
      {
        "holder": "TJ Clark",
        "opponent": "Jordan Cook",
        "value": 154.9,
        "year": 2021,
        "week": 11
      },
      {
        "holder": "Michael Riedl",
        "opponent": "Gavin Rudoll",
        "value": 153.8,
        "year": 2022,
        "week": 2
      },
      {
        "holder": "Grant Earwood",
        "opponent": "Gavin Rudoll",
        "value": 153.4,
        "year": 2020,
        "week": 4
      },
      {
        "holder": "Matt Denning",
        "opponent": "Jay Turnipseed",
        "value": 153.3,
        "year": 2022,
        "week": 5
      },
      {
        "holder": "Ross Wicklund",
        "opponent": "Jordan Cook",
        "value": 149.5,
        "year": 2019,
        "week": 1
      },
      {
        "holder": "Jordan Cook",
        "opponent": "Donald Smith",
        "value": 148.3,
        "year": 2021,
        "week": 1
      },
      {
        "holder": "TJ Clark",
        "opponent": "Mason Biberstein",
        "value": 148.2,
        "year": 2023,
        "week": 8
      },
      {
        "holder": "TJ Clark",
        "opponent": "Gavin Rudoll",
        "value": 145.6,
        "year": 2023,
        "week": 12
      }
    ]
  },
  "playoffRecordBook": {
    "Highest Score (Single Game)": [
      {
        "holder": "Michael Albright",
        "opponent": "Jacob Johnson",
        "value": 194.9,
        "year": 2020,
        "week": 15
      },
      {
        "holder": "Jacob Johnson",
        "opponent": "Ryan Stagg",
        "value": 191.4,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Donald Smith",
        "opponent": "Michael Coghlin",
        "value": 185,
        "year": 2021,
        "week": 16
      },
      {
        "holder": "Nash O'Fallon",
        "opponent": "TJ Clark",
        "value": 180.6,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Jay Turnipseed",
        "opponent": "Chris Bernosky",
        "value": 178.5,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Michael Albright",
        "opponent": "TJ Clark",
        "value": 175.1,
        "year": 2023,
        "week": 16
      },
      {
        "holder": "Mason Biberstein",
        "opponent": "Ryan Stagg",
        "value": 172.5,
        "year": 2023,
        "week": 17
      },
      {
        "holder": "Greg MacDonald",
        "opponent": "Matt Denning",
        "value": 172.3,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Alex Burtin",
        "opponent": "Jay Turnipseed",
        "value": 171.6,
        "year": 2021,
        "week": 15
      },
      {
        "holder": "Mike McGrath",
        "opponent": "Ryan Stagg",
        "value": 170,
        "year": 2019,
        "week": 15
      }
    ],
    "Lowest Score (Single Game)": [
      {
        "holder": "Ryan Stagg",
        "opponent": "Greg MacDonald",
        "value": 52.4,
        "year": 2022,
        "week": 17
      },
      {
        "holder": "Michael Riedl",
        "opponent": "Jackson Kurtz",
        "value": 56.6,
        "year": 2020,
        "week": 13
      },
      {
        "holder": "Michael Riedl",
        "opponent": "Johnny Saliba",
        "value": 60.1,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Matt Denning",
        "opponent": "Dustin Hejdak",
        "value": 65.8,
        "year": 2021,
        "week": 14
      },
      {
        "holder": "Jacob Johnson",
        "opponent": "Mike McGrath",
        "value": 69.2,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Alex Burtin",
        "opponent": "Ryan Stagg",
        "value": 70.1,
        "year": 2020,
        "week": 14
      },
      {
        "holder": "Jeremy Latronica",
        "opponent": "Mike McGrath",
        "value": 70.7,
        "year": 2021,
        "week": 15
      },
      {
        "holder": "TJ Clark",
        "opponent": "Ryan Stagg",
        "value": 70.8,
        "year": 2021,
        "week": 15
      },
      {
        "holder": "Jordan Cook",
        "opponent": "Alex Burtin",
        "value": 71.6,
        "year": 2023,
        "week": 16
      },
      {
        "holder": "Michael Albright",
        "opponent": "Michael Coghlin",
        "value": 71.8,
        "year": 2021,
        "week": 17
      }
    ],
    "Biggest Blowout (Margin of Victory)": [
      {
        "holder": "Alex Burtin",
        "opponent": "Jay Turnipseed",
        "value": 90.7,
        "year": 2021,
        "week": 15
      },
      {
        "holder": "Donald Smith",
        "opponent": "Michael Coghlin",
        "value": 87.1,
        "year": 2021,
        "week": 16
      },
      {
        "holder": "Greg MacDonald",
        "opponent": "Ryan Stagg",
        "value": 87,
        "year": 2022,
        "week": 17
      },
      {
        "holder": "Michael Albright",
        "opponent": "Jacob Johnson",
        "value": 85.4,
        "year": 2020,
        "week": 15
      },
      {
        "holder": "Nash O'Fallon",
        "opponent": "TJ Clark",
        "value": 79.2,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Jacob Johnson",
        "opponent": "Ryan Stagg",
        "value": 77.8,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Donald Smith",
        "opponent": "Chris Bernosky",
        "value": 73.7,
        "year": 2019,
        "week": 16
      },
      {
        "holder": "Donald Smith",
        "opponent": "Jordan Cook",
        "value": 73,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Ross Netzel",
        "opponent": "Shayne Turner",
        "value": 72,
        "year": 2019,
        "week": 14
      },
      {
        "holder": "Michael Riedl",
        "opponent": "Jordan Cook",
        "value": 69,
        "year": 2022,
        "week": 17
      }
    ],
    "Closest Game (Margin of Victory)": [
      {
        "holder": "Michael Coghlin",
        "opponent": "Johnny Saliba",
        "value": 0.3,
        "year": 2022,
        "week": 17
      },
      {
        "holder": "Ryan Stagg",
        "opponent": "Michael Coghlin",
        "value": 0.4,
        "year": 2019,
        "week": 16
      },
      {
        "holder": "Nick Janusz",
        "opponent": "Alex Hines",
        "value": 0.5,
        "year": 2023,
        "week": 14
      },
      {
        "holder": "Alex Burtin",
        "opponent": "Nash O'Fallon",
        "value": 1.3,
        "year": 2020,
        "week": 13
      },
      {
        "holder": "Matt Denning",
        "opponent": "Jeremy Latronica",
        "value": 1.5,
        "year": 2022,
        "week": 17
      },
      {
        "holder": "Grant Earwood",
        "opponent": "TJ Clark",
        "value": 1.5,
        "year": 2023,
        "week": 14
      },
      {
        "holder": "Mike McGrath",
        "opponent": "Jackson Kurtz",
        "value": 1.8,
        "year": 2020,
        "week": 15
      },
      {
        "holder": "Jay Turnipseed",
        "opponent": "Jeremy Latronica",
        "value": 2.7,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Ryan Stagg",
        "opponent": "Michael Albright",
        "value": 2.9,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Alex Burtin",
        "opponent": "Donald Smith",
        "value": 3.3,
        "year": 2019,
        "week": 15
      }
    ],
    "Highest Combined Score (Both Teams)": [
      {
        "holder": "TJ Clark vs Michael Albright",
        "opponent": "",
        "value": 327.8,
        "year": 2023,
        "week": 16
      },
      {
        "holder": "Greg MacDonald vs Matt Denning",
        "opponent": "",
        "value": 322.1,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Ryan Stagg vs Mike McGrath",
        "opponent": "",
        "value": 315.4,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Chris Bernosky vs Jay Turnipseed",
        "opponent": "",
        "value": 314.2,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Alex Burtin vs Donald Smith",
        "opponent": "",
        "value": 308.1,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Dustin Hejdak vs Grant Earwood",
        "opponent": "",
        "value": 308.1,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Jacob Johnson vs Ryan Stagg",
        "opponent": "",
        "value": 305,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Michael Albright vs Jacob Johnson",
        "opponent": "",
        "value": 304.4,
        "year": 2020,
        "week": 15
      },
      {
        "holder": "Johnny Saliba vs Gavin Rudoll",
        "opponent": "",
        "value": 301.6,
        "year": 2020,
        "week": 14
      },
      {
        "holder": "Mike McGrath vs Jacob Johnson",
        "opponent": "",
        "value": 298.1,
        "year": 2023,
        "week": 16
      }
    ],
    "Lowest Combined Score (Both Teams)": [
      {
        "holder": "Johnny Saliba vs Michael Riedl",
        "opponent": "",
        "value": 141.9,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Michael Riedl vs Jackson Kurtz",
        "opponent": "",
        "value": 156.6,
        "year": 2020,
        "week": 13
      },
      {
        "holder": "Jeremy Latronica vs Matt Denning",
        "opponent": "",
        "value": 162.1,
        "year": 2022,
        "week": 17
      },
      {
        "holder": "Michael Albright vs Ross Wicklund",
        "opponent": "",
        "value": 163.4,
        "year": 2023,
        "week": 17
      },
      {
        "holder": "Michael Coghlin vs Michael Albright",
        "opponent": "",
        "value": 164,
        "year": 2021,
        "week": 17
      },
      {
        "holder": "Mason Biberstein vs Gavin Rudoll",
        "opponent": "",
        "value": 165.3,
        "year": 2021,
        "week": 15
      },
      {
        "holder": "Michael Coghlin vs Grant Earwood",
        "opponent": "",
        "value": 170.2,
        "year": 2023,
        "week": 16
      },
      {
        "holder": "Mike McGrath vs Jacob Johnson",
        "opponent": "",
        "value": 172.5,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Alex Burtin vs Ryan Stagg",
        "opponent": "",
        "value": 172.7,
        "year": 2020,
        "week": 14
      },
      {
        "holder": "Jeremy Latronica vs Mike McGrath",
        "opponent": "",
        "value": 172.7,
        "year": 2021,
        "week": 15
      }
    ],
    "Fewest Points in a Win": [
      {
        "holder": "Johnny Saliba",
        "opponent": "Michael Riedl",
        "value": 81.8,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Matt Denning",
        "opponent": "Jeremy Latronica",
        "value": 81.8,
        "year": 2022,
        "week": 17
      },
      {
        "holder": "Gavin Rudoll",
        "opponent": "Mason Biberstein",
        "value": 84.4,
        "year": 2021,
        "week": 15
      },
      {
        "holder": "Michael Albright",
        "opponent": "Ross Wicklund",
        "value": 85.7,
        "year": 2023,
        "week": 17
      },
      {
        "holder": "Grant Earwood",
        "opponent": "Michael Coghlin",
        "value": 87.3,
        "year": 2023,
        "week": 16
      },
      {
        "holder": "Michael Coghlin",
        "opponent": "Michael Albright",
        "value": 92.2,
        "year": 2021,
        "week": 17
      },
      {
        "holder": "Johnny Saliba",
        "opponent": "Matt Denning",
        "value": 97.3,
        "year": 2019,
        "week": 16
      },
      {
        "holder": "Grant Earwood",
        "opponent": "Michael Riedl",
        "value": 98.3,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "TJ Clark",
        "opponent": "Nash O'Fallon",
        "value": 98.9,
        "year": 2022,
        "week": 14
      },
      {
        "holder": "Jackson Kurtz",
        "opponent": "Michael Riedl",
        "value": 100,
        "year": 2020,
        "week": 13
      }
    ],
    "Most Points in a Loss": [
      {
        "holder": "TJ Clark",
        "opponent": "Michael Albright",
        "value": 152.7,
        "year": 2023,
        "week": 16
      },
      {
        "holder": "Donald Smith",
        "opponent": "Alex Burtin",
        "value": 152.4,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Grant Earwood",
        "opponent": "Dustin Hejdak",
        "value": 152.4,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "Matt Denning",
        "opponent": "Greg MacDonald",
        "value": 149.8,
        "year": 2020,
        "week": 16
      },
      {
        "holder": "Ryan Stagg",
        "opponent": "Mike McGrath",
        "value": 145.4,
        "year": 2019,
        "week": 15
      },
      {
        "holder": "TJ Clark",
        "opponent": "Grant Earwood",
        "value": 141.4,
        "year": 2023,
        "week": 14
      },
      {
        "holder": "Matt Denning",
        "opponent": "Mike McGrath",
        "value": 140.5,
        "year": 2022,
        "week": 15
      },
      {
        "holder": "Alex Hines",
        "opponent": "TJ Clark",
        "value": 138.6,
        "year": 2021,
        "week": 14
      },
      {
        "holder": "Johnny Saliba",
        "opponent": "Gavin Rudoll",
        "value": 138,
        "year": 2020,
        "week": 14
      },
      {
        "holder": "Mike McGrath",
        "opponent": "Jacob Johnson",
        "value": 137.4,
        "year": 2023,
        "week": 16
      }
    ]
  },
  "h2hMatrix": [
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Alex Hines",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Chance Lucas",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Chris Bernosky",
      "aWins": 6,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Donald Smith",
      "aWins": 6,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Dustin Hejdak",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Gavin Rudoll",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Grant Earwood",
      "aWins": 7,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jacob Johnson",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jeremy Latronica",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Jordan Cook",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Nash O'Fallon",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Ross Wicklund",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Alex Burtin",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Chance Lucas",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Chris Bernosky",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Donald Smith",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Dustin Hejdak",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Gavin Rudoll",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Grant Earwood",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jacob Johnson",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jeremy Latronica",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Mason Biberstein",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Matt Denning",
      "aWins": 4,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Alex Hines",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Chris Bernosky",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Donald Smith",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Grant Earwood",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Greg MacDonald",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jacob Johnson",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jay Turnipseed",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jeremy Latronica",
      "aWins": 5,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Johnny Saliba",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Jordan Cook",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Michael Coghlin",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Nash O'Fallon",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chance Lucas",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Donald Smith",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Dustin Hejdak",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Gavin Rudoll",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Grant Earwood",
      "aWins": 3,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jacob Johnson",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jeremy Latronica",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Jordan Cook",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Mason Biberstein",
      "aWins": 6,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Michael Coghlin",
      "aWins": 3,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Nash O'Fallon",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Ryan Stagg",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Dustin Hejdak",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Gavin Rudoll",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Grant Earwood",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Greg MacDonald",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jackson Kurtz",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jacob Johnson",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jay Turnipseed",
      "aWins": 5,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jeremy Latronica",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Jordan Cook",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Michael Coghlin",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Nash O'Fallon",
      "aWins": 0,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Nick Janusz",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Gavin Rudoll",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Grant Earwood",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Greg MacDonald",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jackson Kurtz",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jacob Johnson",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jeremy Latronica",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Johnny Saliba",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Jordan Cook",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Nick Janusz",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Dustin Hejdak",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Grant Earwood",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Greg MacDonald",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jacob Johnson",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Mason Biberstein",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Michael Riedl",
      "aWins": 5,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Nash O'Fallon",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Ryan Stagg",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "TJ Clark",
      "aWins": 4,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Greg MacDonald",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jacob Johnson",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Jordan Cook",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Michael Riedl",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Mike McGrath",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Nash O'Fallon",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jackson Kurtz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jacob Johnson",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jay Turnipseed",
      "aWins": 8,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Mason Biberstein",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Matt Denning",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Michael Coghlin",
      "aWins": 5,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Nick Janusz",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Ross Wicklund",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Jacob Johnson",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Jay Turnipseed",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Mason Biberstein",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Matt Denning",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Mike McGrath",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jackson Kurtz",
      "ownerB": "TJ Clark",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Jay Turnipseed",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Jeremy Latronica",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Jordan Cook",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Michael Albright",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Mike McGrath",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jacob Johnson",
      "ownerB": "TJ Clark",
      "aWins": 4,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Jeremy Latronica",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Michael Albright",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Michael Riedl",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Mike McGrath",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Nash O'Fallon",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Nick Janusz",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Ross Netzel",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Ross Wicklund",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jay Turnipseed",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Johnny Saliba",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Jordan Cook",
      "aWins": 3,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Mason Biberstein",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Michael Coghlin",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Michael Riedl",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 6,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Ross Wicklund",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Jordan Cook",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Mason Biberstein",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Matt Denning",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Michael Albright",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Mike McGrath",
      "aWins": 4,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Nash O'Fallon",
      "aWins": 3,
      "bWins": 8,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "Ryan Stagg",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Johnny Saliba",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Mason Biberstein",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Matt Denning",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Michael Albright",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Michael Coghlin",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Michael Riedl",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Mike McGrath",
      "aWins": 5,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Nash O'Fallon",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Matt Denning",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Matt Pohlen",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Michael Albright",
      "aWins": 3,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Michael Coghlin",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Michael Riedl",
      "aWins": 0,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Nash O'Fallon",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Nick Janusz",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Ryan Stagg",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Matt Pohlen",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Michael Albright",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Michael Coghlin",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Mike McGrath",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Nash O'Fallon",
      "aWins": 4,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Ross Netzel",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Ross Wicklund",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Michael Coghlin",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Pohlen",
      "ownerB": "Shayne Turner",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Michael Coghlin",
      "aWins": 1,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Michael Riedl",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Mike McGrath",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Nash O'Fallon",
      "aWins": 1,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Nick Janusz",
      "aWins": 5,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "TJ Clark",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Michael Riedl",
      "aWins": 1,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Nick Janusz",
      "aWins": 5,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Shayne Turner",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Mike McGrath",
      "aWins": 1,
      "bWins": 5,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Nash O'Fallon",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Ross Wicklund",
      "aWins": 3,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "Ryan Stagg",
      "aWins": 3,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Michael Riedl",
      "ownerB": "TJ Clark",
      "aWins": 1,
      "bWins": 4,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Nash O'Fallon",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Nick Janusz",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Ross Netzel",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Ross Wicklund",
      "aWins": 4,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "Ryan Stagg",
      "aWins": 5,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mike McGrath",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Nick Janusz",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Ross Netzel",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Shayne Turner",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "TJ Clark",
      "aWins": 2,
      "bWins": 3,
      "ties": 0
    },
    {
      "ownerA": "Nick Janusz",
      "ownerB": "Ross Wicklund",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nick Janusz",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Ross Netzel",
      "ownerB": "Shayne Turner",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Ross Wicklund",
      "ownerB": "Ryan Stagg",
      "aWins": 2,
      "bWins": 10,
      "ties": 0
    },
    {
      "ownerA": "Ross Wicklund",
      "ownerB": "TJ Clark",
      "aWins": 5,
      "bWins": 2,
      "ties": 0
    },
    {
      "ownerA": "Ryan Stagg",
      "ownerB": "TJ Clark",
      "aWins": 3,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Matt Denning",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "TJ Clark",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Coghlin",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Jeremy Latronica",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Nick Janusz",
      "ownerB": "Zach Shepherd",
      "aWins": 2,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Donald Smith",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Michael Albright",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Jordan Cook",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Gavin Rudoll",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Grant Earwood",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Nash O'Fallon",
      "ownerB": "Zach Shepherd",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    },
    {
      "ownerA": "Mason Biberstein",
      "ownerB": "Zach Shepherd",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Greg MacDonald",
      "ownerB": "Johnny Saliba",
      "aWins": 1,
      "bWins": 0,
      "ties": 0
    },
    {
      "ownerA": "Chris Bernosky",
      "ownerB": "Michael Albright",
      "aWins": 0,
      "bWins": 1,
      "ties": 0
    }
  ],
  "headToHeadGames": {
    "Alex Burtin|Alex Hines": [
      {
        "year": 2022,
        "week": 11,
        "scoreA": 127.2,
        "scoreB": 149.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 164.8,
        "scoreB": 80.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 101.4,
        "scoreB": 108.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 140.6,
        "scoreB": 109,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Chance Lucas": [
      {
        "year": 2022,
        "week": 6,
        "scoreA": 102.2,
        "scoreB": 124.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 59.2,
        "scoreB": 104.8,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Chris Bernosky": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 161.9,
        "scoreB": 122.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 132.5,
        "scoreB": 161.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 135.9,
        "scoreB": 118.1,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 152.5,
        "scoreB": 111.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 120.9,
        "scoreB": 90.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 114.5,
        "scoreB": 96.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 143.5,
        "scoreB": 142.3,
        "type": "Playoffs"
      }
    ],
    "Alex Burtin|Donald Smith": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 118,
        "scoreB": 169.5,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 155.7,
        "scoreB": 152.4,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 4,
        "scoreA": 131.6,
        "scoreB": 93.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 128.3,
        "scoreB": 81.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 145.7,
        "scoreB": 109.5,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 147.6,
        "scoreB": 58.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 105,
        "scoreB": 104.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 117.7,
        "scoreB": 129.2,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Dustin Hejdak": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 145.3,
        "scoreB": 74.8,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Gavin Rudoll": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 96.3,
        "scoreB": 95.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 140.8,
        "scoreB": 128.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 113.9,
        "scoreB": 138.2,
        "type": "Playoffs"
      }
    ],
    "Alex Burtin|Grant Earwood": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 146,
        "scoreB": 105.4,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 109.7,
        "scoreB": 137.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 6,
        "scoreA": 131.1,
        "scoreB": 95.4,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 129.5,
        "scoreB": 116.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 121.7,
        "scoreB": 117.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 154.9,
        "scoreB": 79.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 158.7,
        "scoreB": 111.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 145.9,
        "scoreB": 90.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 99.7,
        "scoreB": 106.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 110,
        "scoreB": 112.5,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Greg MacDonald": [
      {
        "year": 2021,
        "week": 11,
        "scoreA": 157.3,
        "scoreB": 106,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 134.9,
        "scoreB": 120.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 55.9,
        "scoreB": 115.7,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Jacob Johnson": [
      {
        "year": 2021,
        "week": 12,
        "scoreA": 110,
        "scoreB": 123.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 101.3,
        "scoreB": 131.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 129.6,
        "scoreB": 129.3,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 135.2,
        "scoreB": 127.4,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Jay Turnipseed": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 80.6,
        "scoreB": 127.6,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 110.3,
        "scoreB": 113.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 171.6,
        "scoreB": 80.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 99.5,
        "scoreB": 99.9,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Jeremy Latronica": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 107.8,
        "scoreB": 96.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 8,
        "scoreA": 97.1,
        "scoreB": 95.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 117.3,
        "scoreB": 86.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 127,
        "scoreB": 135.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 162.8,
        "scoreB": 122.3,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Johnny Saliba": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 109.2,
        "scoreB": 163.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 169.8,
        "scoreB": 123.3,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 75.2,
        "scoreB": 106,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 105.6,
        "scoreB": 112.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 115.2,
        "scoreB": 110,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Jordan Cook": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 127.6,
        "scoreB": 103.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 94.7,
        "scoreB": 111.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 132,
        "scoreB": 88.2,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 142.4,
        "scoreB": 119.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 114.7,
        "scoreB": 145.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 137,
        "scoreB": 71.6,
        "type": "Playoffs"
      }
    ],
    "Alex Burtin|Mason Biberstein": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 110.8,
        "scoreB": 136.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 142.6,
        "scoreB": 110.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 133,
        "scoreB": 124.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 84.6,
        "scoreB": 105.1,
        "type": "Playoffs"
      }
    ],
    "Alex Burtin|Matt Denning": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 113,
        "scoreB": 125.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 126.9,
        "scoreB": 103.3,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Michael Albright": [
      {
        "year": 2022,
        "week": 17,
        "scoreA": 113.2,
        "scoreB": 147,
        "type": "Playoffs"
      }
    ],
    "Alex Burtin|Michael Coghlin": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 142.5,
        "scoreB": 139.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 139.2,
        "scoreB": 139.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 122.8,
        "scoreB": 99.8,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Michael Riedl": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 162.9,
        "scoreB": 114.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 130.6,
        "scoreB": 134.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 96.5,
        "scoreB": 119.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 99.3,
        "scoreB": 111,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Mike McGrath": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 157.8,
        "scoreB": 102.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 90.2,
        "scoreB": 114.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 155.7,
        "scoreB": 140.6,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Nash O'Fallon": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 95.7,
        "scoreB": 130,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 123.1,
        "scoreB": 121.8,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 83.9,
        "scoreB": 103.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 73.3,
        "scoreB": 96.8,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Nick Janusz": [
      {
        "year": 2021,
        "week": 5,
        "scoreA": 154.1,
        "scoreB": 132.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 117.2,
        "scoreB": 98,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Ross Wicklund": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 101.4,
        "scoreB": 131.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 16,
        "scoreA": 128.6,
        "scoreB": 122.1,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 121.5,
        "scoreB": 75.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 86.1,
        "scoreB": 124.6,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 115.4,
        "scoreB": 115.8,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|Ryan Stagg": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 127,
        "scoreB": 67.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 130.8,
        "scoreB": 140.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 70.1,
        "scoreB": 102.6,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 107.9,
        "scoreB": 108.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 86.1,
        "scoreB": 162.6,
        "type": "Regular Season"
      }
    ],
    "Alex Burtin|TJ Clark": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 71.9,
        "scoreB": 176.2,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 105.5,
        "scoreB": 134.3,
        "type": "Playoffs"
      }
    ],
    "Alex Hines|Chance Lucas": [
      {
        "year": 2022,
        "week": 5,
        "scoreA": 104,
        "scoreB": 133.8,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Chris Bernosky": [
      {
        "year": 2022,
        "week": 10,
        "scoreA": 95.3,
        "scoreB": 84.2,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Donald Smith": [
      {
        "year": 2022,
        "week": 7,
        "scoreA": 150.1,
        "scoreB": 88.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 114.2,
        "scoreB": 126.8,
        "type": "Playoffs"
      }
    ],
    "Alex Hines|Dustin Hejdak": [
      {
        "year": 2021,
        "week": 5,
        "scoreA": 136,
        "scoreB": 92.9,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Gavin Rudoll": [
      {
        "year": 2023,
        "week": 3,
        "scoreA": 147.1,
        "scoreB": 92.2,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Grant Earwood": [
      {
        "year": 2022,
        "week": 1,
        "scoreA": 127.1,
        "scoreB": 101.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 94.8,
        "scoreB": 114,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Greg MacDonald": [
      {
        "year": 2022,
        "week": 4,
        "scoreA": 96.7,
        "scoreB": 104.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 142.4,
        "scoreB": 84.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 140.4,
        "scoreB": 91.6,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 110.5,
        "scoreB": 118.8,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Jacob Johnson": [
      {
        "year": 2021,
        "week": 17,
        "scoreA": 165.2,
        "scoreB": 125,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 126.2,
        "scoreB": 95.2,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 112.7,
        "scoreB": 100.7,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Jay Turnipseed": [
      {
        "year": 2023,
        "week": 9,
        "scoreA": 124.2,
        "scoreB": 114.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 75.4,
        "scoreB": 120.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 117.6,
        "scoreB": 118.9,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Jeremy Latronica": [
      {
        "year": 2021,
        "week": 4,
        "scoreA": 122.5,
        "scoreB": 149,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 113.5,
        "scoreB": 107.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 112.4,
        "scoreB": 123.6,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 131.4,
        "scoreB": 186.2,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 151.6,
        "scoreB": 130.3,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Johnny Saliba": [
      {
        "year": 2021,
        "week": 11,
        "scoreA": 101.4,
        "scoreB": 120.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 127.8,
        "scoreB": 102.2,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 106.4,
        "scoreB": 109.4,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Jordan Cook": [
      {
        "year": 2021,
        "week": 10,
        "scoreA": 87.1,
        "scoreB": 98.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 139.3,
        "scoreB": 91.7,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Mason Biberstein": [
      {
        "year": 2021,
        "week": 1,
        "scoreA": 97.5,
        "scoreB": 100.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 91.9,
        "scoreB": 130.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 137.2,
        "scoreB": 204.5,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Matt Denning": [
      {
        "year": 2021,
        "week": 3,
        "scoreA": 123,
        "scoreB": 120,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 117.6,
        "scoreB": 130.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 110.2,
        "scoreB": 127.7,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 134.4,
        "scoreB": 109.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 134.3,
        "scoreB": 137.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 93.1,
        "scoreB": 127.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 120,
        "scoreB": 51.3,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 114.6,
        "scoreB": 123.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 137.1,
        "scoreB": 124,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Michael Albright": [
      {
        "year": 2021,
        "week": 7,
        "scoreA": 94.1,
        "scoreB": 160.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 125.9,
        "scoreB": 90,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Michael Coghlin": [
      {
        "year": 2022,
        "week": 8,
        "scoreA": 73.1,
        "scoreB": 144.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 121.8,
        "scoreB": 137.9,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Michael Riedl": [
      {
        "year": 2021,
        "week": 6,
        "scoreA": 133.6,
        "scoreB": 101.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 96.8,
        "scoreB": 104.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 102.8,
        "scoreB": 114.2,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Mike McGrath": [
      {
        "year": 2021,
        "week": 2,
        "scoreA": 128.9,
        "scoreB": 152.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 132.6,
        "scoreB": 95.1,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Nick Janusz": [
      {
        "year": 2022,
        "week": 2,
        "scoreA": 112,
        "scoreB": 89.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 100.8,
        "scoreB": 107.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 112.3,
        "scoreB": 112.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 123.7,
        "scoreB": 124.6,
        "type": "Consolation"
      }
    ],
    "Alex Hines|Ross Wicklund": [
      {
        "year": 2021,
        "week": 9,
        "scoreA": 96.5,
        "scoreB": 100.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 115.9,
        "scoreB": 102.5,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|Ryan Stagg": [
      {
        "year": 2021,
        "week": 8,
        "scoreA": 132.2,
        "scoreB": 116.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 140.5,
        "scoreB": 141.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 128.9,
        "scoreB": 156.3,
        "type": "Regular Season"
      }
    ],
    "Alex Hines|TJ Clark": [
      {
        "year": 2021,
        "week": 12,
        "scoreA": 79.6,
        "scoreB": 120.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 138.6,
        "scoreB": 156.2,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 91.9,
        "scoreB": 99.4,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Chris Bernosky": [
      {
        "year": 2022,
        "week": 7,
        "scoreA": 114.1,
        "scoreB": 97.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 167.2,
        "scoreB": 103.1,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Donald Smith": [
      {
        "year": 2022,
        "week": 2,
        "scoreA": 115.5,
        "scoreB": 132.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 132,
        "scoreB": 107,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Grant Earwood": [
      {
        "year": 2022,
        "week": 4,
        "scoreA": 119.6,
        "scoreB": 118.4,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Greg MacDonald": [
      {
        "year": 2022,
        "week": 1,
        "scoreA": 101.4,
        "scoreB": 129.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 161.5,
        "scoreB": 108.2,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Jacob Johnson": [
      {
        "year": 2023,
        "week": 9,
        "scoreA": 114.1,
        "scoreB": 131.5,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Jay Turnipseed": [
      {
        "year": 2022,
        "week": 17,
        "scoreA": 128.8,
        "scoreB": 153,
        "type": "Playoffs"
      }
    ],
    "Chance Lucas|Jeremy Latronica": [
      {
        "year": 2022,
        "week": 9,
        "scoreA": 123.1,
        "scoreB": 120.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 136.4,
        "scoreB": 106.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 163.3,
        "scoreB": 113.4,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 133.8,
        "scoreB": 126.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 146.5,
        "scoreB": 105.3,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Johnny Saliba": [
      {
        "year": 2023,
        "week": 7,
        "scoreA": 94.7,
        "scoreB": 124.5,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Jordan Cook": [
      {
        "year": 2022,
        "week": 8,
        "scoreA": 153.8,
        "scoreB": 124,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 137.1,
        "scoreB": 95.2,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Mason Biberstein": [
      {
        "year": 2022,
        "week": 10,
        "scoreA": 105,
        "scoreB": 77.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 108.9,
        "scoreB": 130.8,
        "type": "Playoffs"
      }
    ],
    "Chance Lucas|Michael Coghlin": [
      {
        "year": 2022,
        "week": 11,
        "scoreA": 140.8,
        "scoreB": 110.3,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Michael Riedl": [
      {
        "year": 2023,
        "week": 17,
        "scoreA": 132.6,
        "scoreB": 101.2,
        "type": "Playoffs"
      }
    ],
    "Chance Lucas|Mike McGrath": [
      {
        "year": 2023,
        "week": 1,
        "scoreA": 77.6,
        "scoreB": 88.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 170.3,
        "scoreB": 108.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 123.7,
        "scoreB": 99.6,
        "type": "Playoffs"
      }
    ],
    "Chance Lucas|Nash O'Fallon": [
      {
        "year": 2023,
        "week": 3,
        "scoreA": 189.3,
        "scoreB": 132.9,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Nick Janusz": [
      {
        "year": 2022,
        "week": 3,
        "scoreA": 112.8,
        "scoreB": 95.4,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Ross Wicklund": [
      {
        "year": 2023,
        "week": 8,
        "scoreA": 143.2,
        "scoreB": 124.9,
        "type": "Regular Season"
      }
    ],
    "Chance Lucas|Ryan Stagg": [
      {
        "year": 2023,
        "week": 2,
        "scoreA": 136.4,
        "scoreB": 107.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 143.7,
        "scoreB": 109.8,
        "type": "Playoffs"
      }
    ],
    "Chris Bernosky|Donald Smith": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 94.6,
        "scoreB": 168.3,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 134.7,
        "scoreB": 123.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 101.1,
        "scoreB": 74.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 138.8,
        "scoreB": 130.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 125.6,
        "scoreB": 84.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 98.4,
        "scoreB": 119.3,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 89.7,
        "scoreB": 152.9,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Dustin Hejdak": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 100,
        "scoreB": 90,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 144.5,
        "scoreB": 124,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Gavin Rudoll": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 128.2,
        "scoreB": 94.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 3,
        "scoreA": 97.9,
        "scoreB": 133.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 100.3,
        "scoreB": 62.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 121.7,
        "scoreB": 108.1,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 154.5,
        "scoreB": 135.6,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Grant Earwood": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 99.7,
        "scoreB": 106.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 145.3,
        "scoreB": 94.3,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 107.3,
        "scoreB": 171.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 91,
        "scoreB": 124.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 104.9,
        "scoreB": 105.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 158.9,
        "scoreB": 118.7,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 121,
        "scoreB": 89.3,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Greg MacDonald": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 142.1,
        "scoreB": 62.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 104.6,
        "scoreB": 94.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 84.8,
        "scoreB": 111.2,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Jacob Johnson": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 68.5,
        "scoreB": 136.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 177,
        "scoreB": 116.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 69.5,
        "scoreB": 98.3,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Jay Turnipseed": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 97.5,
        "scoreB": 122.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 135.7,
        "scoreB": 178.5,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 71,
        "scoreB": 93.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 111.5,
        "scoreB": 75.9,
        "type": "Playoffs"
      }
    ],
    "Chris Bernosky|Jeremy Latronica": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 107.6,
        "scoreB": 160,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 75.4,
        "scoreB": 133.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 116.5,
        "scoreB": 126.8,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Johnny Saliba": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 131.9,
        "scoreB": 117.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 136.1,
        "scoreB": 143.2,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 95.7,
        "scoreB": 147.4,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Jordan Cook": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 82.1,
        "scoreB": 107.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 111.3,
        "scoreB": 89.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 122.5,
        "scoreB": 87.7,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 125.3,
        "scoreB": 130.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 132.5,
        "scoreB": 129.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 118.8,
        "scoreB": 112.2,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Mason Biberstein": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 135.6,
        "scoreB": 158.3,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 144.2,
        "scoreB": 85,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 6,
        "scoreA": 108.8,
        "scoreB": 101.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 134.2,
        "scoreB": 109.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 209.9,
        "scoreB": 171.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 64.6,
        "scoreB": 148.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 87.9,
        "scoreB": 140.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 89.3,
        "scoreB": 85.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 141,
        "scoreB": 159.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 109.3,
        "scoreB": 148,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 104.6,
        "scoreB": 64.9,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Matt Denning": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 76.2,
        "scoreB": 113.9,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 111.1,
        "scoreB": 115.1,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 4,
        "scoreA": 106.3,
        "scoreB": 101,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Matt Pohlen": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 141.2,
        "scoreB": 130.3,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Michael Coghlin": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 117.5,
        "scoreB": 108.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 141,
        "scoreB": 150,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 11,
        "scoreA": 126.9,
        "scoreB": 123.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 114.3,
        "scoreB": 131.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 90.4,
        "scoreB": 130.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 107.2,
        "scoreB": 82.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 90.1,
        "scoreB": 147.6,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Mike McGrath": [
      {
        "year": 2021,
        "week": 17,
        "scoreA": 164.9,
        "scoreB": 114.8,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 118.5,
        "scoreB": 155.4,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 109.1,
        "scoreB": 92.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 8,
        "scoreA": 83.9,
        "scoreB": 198.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 145.2,
        "scoreB": 117,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 135.3,
        "scoreB": 105.1,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 152,
        "scoreB": 129.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 98.6,
        "scoreB": 77.5,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Nick Janusz": [
      {
        "year": 2021,
        "week": 3,
        "scoreA": 133.4,
        "scoreB": 129.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 75.7,
        "scoreB": 109.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 127.6,
        "scoreB": 108.2,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Ross Netzel": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 119.1,
        "scoreB": 115.7,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Ross Wicklund": [
      {
        "year": 2023,
        "week": 1,
        "scoreA": 134.9,
        "scoreB": 70,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Ryan Stagg": [
      {
        "year": 2020,
        "week": 11,
        "scoreA": 101,
        "scoreB": 136.8,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 119,
        "scoreB": 153.4,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Shayne Turner": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 97,
        "scoreB": 77,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|TJ Clark": [
      {
        "year": 2022,
        "week": 17,
        "scoreA": 104.1,
        "scoreB": 147.6,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 100.8,
        "scoreB": 119.5,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Dustin Hejdak": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 102.4,
        "scoreB": 95.7,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 9,
        "scoreA": 159.1,
        "scoreB": 73.2,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Gavin Rudoll": [
      {
        "year": 2021,
        "week": 9,
        "scoreA": 122.2,
        "scoreB": 70.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 110.6,
        "scoreB": 115.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 169.8,
        "scoreB": 137.3,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Grant Earwood": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 70.1,
        "scoreB": 103.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 136.1,
        "scoreB": 76,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 129.8,
        "scoreB": 142.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 114,
        "scoreB": 93.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 122.1,
        "scoreB": 61.4,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Greg MacDonald": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 109.9,
        "scoreB": 107.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 130.8,
        "scoreB": 119.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 99.2,
        "scoreB": 85.7,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Jackson Kurtz": [
      {
        "year": 2020,
        "week": 11,
        "scoreA": 105.1,
        "scoreB": 110,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Jacob Johnson": [
      {
        "year": 2020,
        "week": 4,
        "scoreA": 120.7,
        "scoreB": 158.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 101,
        "scoreB": 154.5,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 104.4,
        "scoreB": 103.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 122.9,
        "scoreB": 112.5,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Jay Turnipseed": [
      {
        "year": 2019,
        "week": 12,
        "scoreA": 103.6,
        "scoreB": 102.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 1,
        "scoreA": 142.3,
        "scoreB": 140.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 153.1,
        "scoreB": 59.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 105.8,
        "scoreB": 118.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 118.3,
        "scoreB": 166.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 172.6,
        "scoreB": 137.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 102.9,
        "scoreB": 130.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 121.2,
        "scoreB": 115.8,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Jeremy Latronica": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 145.9,
        "scoreB": 79.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 134.3,
        "scoreB": 96.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 89.6,
        "scoreB": 114.8,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Johnny Saliba": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 116.1,
        "scoreB": 97.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 122.5,
        "scoreB": 77.9,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Jordan Cook": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 89.2,
        "scoreB": 118.9,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 91.4,
        "scoreB": 122.5,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 16,
        "scoreA": 149.4,
        "scoreB": 76.4,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 162.4,
        "scoreB": 148.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 135,
        "scoreB": 131.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 119.5,
        "scoreB": 157.6,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 102,
        "scoreB": 92.4,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Mason Biberstein": [
      {
        "year": 2021,
        "week": 10,
        "scoreA": 115.4,
        "scoreB": 97.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 100.5,
        "scoreB": 112.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 151.2,
        "scoreB": 174.6,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 112.3,
        "scoreB": 115.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 98.6,
        "scoreB": 130.4,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Michael Albright": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 114.7,
        "scoreB": 136.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 120.2,
        "scoreB": 124.6,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 111.4,
        "scoreB": 128.4,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Michael Coghlin": [
      {
        "year": 2021,
        "week": 4,
        "scoreA": 155.2,
        "scoreB": 127.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 185,
        "scoreB": 97.9,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 99.6,
        "scoreB": 117.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 109.4,
        "scoreB": 133.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 88.2,
        "scoreB": 105.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 121.9,
        "scoreB": 110.8,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Michael Riedl": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 95.7,
        "scoreB": 68.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 8,
        "scoreA": 125.3,
        "scoreB": 91.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 123.6,
        "scoreB": 89.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 89.3,
        "scoreB": 139.9,
        "type": "Playoffs"
      }
    ],
    "Donald Smith|Mike McGrath": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 123.2,
        "scoreB": 132.7,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 153.5,
        "scoreB": 105.8,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 104.6,
        "scoreB": 86.3,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Nash O'Fallon": [
      {
        "year": 2021,
        "week": 11,
        "scoreA": 114.3,
        "scoreB": 133,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 87.4,
        "scoreB": 89.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 128.9,
        "scoreB": 142.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 112.7,
        "scoreB": 114.7,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Nick Janusz": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 130.4,
        "scoreB": 175.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 115.2,
        "scoreB": 84.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 124.7,
        "scoreB": 101.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 119,
        "scoreB": 67.8,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Ross Wicklund": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 97.8,
        "scoreB": 160.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 5,
        "scoreA": 103.2,
        "scoreB": 131.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 120.4,
        "scoreB": 133.7,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 95.9,
        "scoreB": 109.1,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Ryan Stagg": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 166.6,
        "scoreB": 116.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 82.7,
        "scoreB": 148,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|TJ Clark": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 127.7,
        "scoreB": 162.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 3,
        "scoreA": 102.5,
        "scoreB": 147.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 112.1,
        "scoreB": 88.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 92.7,
        "scoreB": 76.9,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Gavin Rudoll": [
      {
        "year": 2021,
        "week": 17,
        "scoreA": 112.6,
        "scoreB": 102,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|Grant Earwood": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 177.8,
        "scoreB": 120.9,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 155.7,
        "scoreB": 152.4,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|Greg MacDonald": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 118.6,
        "scoreB": 111.5,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Jackson Kurtz": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 86.3,
        "scoreB": 100,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Jacob Johnson": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 118.6,
        "scoreB": 126.4,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Jay Turnipseed": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 112.8,
        "scoreB": 87.2,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Jeremy Latronica": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 117.8,
        "scoreB": 102.5,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 91.5,
        "scoreB": 88.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 127.1,
        "scoreB": 158.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 97.2,
        "scoreB": 104.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 118.7,
        "scoreB": 132.7,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Johnny Saliba": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 78.7,
        "scoreB": 152.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 104,
        "scoreB": 155.7,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Jordan Cook": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 101.9,
        "scoreB": 212.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 121.4,
        "scoreB": 151.1,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Matt Denning": [
      {
        "year": 2021,
        "week": 9,
        "scoreA": 65.3,
        "scoreB": 115.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 126.5,
        "scoreB": 65.8,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|Matt Pohlen": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 168.3,
        "scoreB": 116.9,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|Michael Albright": [
      {
        "year": 2020,
        "week": 2,
        "scoreA": 102.3,
        "scoreB": 227.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 11,
        "scoreA": 69,
        "scoreB": 105.8,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Michael Riedl": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 124.1,
        "scoreB": 94,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 3,
        "scoreA": 106.2,
        "scoreB": 104.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 90,
        "scoreB": 104.8,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 104.8,
        "scoreB": 79.7,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Mike McGrath": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 101.1,
        "scoreB": 98,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 110.4,
        "scoreB": 117.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 103.6,
        "scoreB": 137,
        "type": "Regular Season"
      }
    ],
    "Dustin Hejdak|Nick Janusz": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 101.9,
        "scoreB": 127.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 110.1,
        "scoreB": 118.1,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|Ross Wicklund": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 133.9,
        "scoreB": 188.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 8,
        "scoreA": 65.5,
        "scoreB": 79.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 75.9,
        "scoreB": 147.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 122,
        "scoreB": 88.5,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|Ryan Stagg": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 118.7,
        "scoreB": 94.4,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 109.3,
        "scoreB": 134.2,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 83.5,
        "scoreB": 159.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 153.7,
        "scoreB": 106.2,
        "type": "Playoffs"
      }
    ],
    "Dustin Hejdak|TJ Clark": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 99.4,
        "scoreB": 99.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 4,
        "scoreA": 73.4,
        "scoreB": 151.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 117.8,
        "scoreB": 94.1,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Grant Earwood": [
      {
        "year": 2020,
        "week": 4,
        "scoreA": 155.3,
        "scoreB": 153.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 117.1,
        "scoreB": 130.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 122.3,
        "scoreB": 106.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 113,
        "scoreB": 124,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Greg MacDonald": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 129.6,
        "scoreB": 81,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 118.5,
        "scoreB": 93.1,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 145,
        "scoreB": 81.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 125.1,
        "scoreB": 95.1,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 144.3,
        "scoreB": 93.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 108.3,
        "scoreB": 127.6,
        "type": "Playoffs"
      }
    ],
    "Gavin Rudoll|Jacob Johnson": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 156.3,
        "scoreB": 124.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 103.7,
        "scoreB": 101,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 120.4,
        "scoreB": 99.2,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 75.2,
        "scoreB": 134.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 96.7,
        "scoreB": 130.3,
        "type": "Playoffs"
      }
    ],
    "Gavin Rudoll|Jay Turnipseed": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 117.4,
        "scoreB": 144.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 11,
        "scoreA": 119.1,
        "scoreB": 173.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 97.2,
        "scoreB": 113.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 147.7,
        "scoreB": 102.3,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Jeremy Latronica": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 120,
        "scoreB": 102.8,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Johnny Saliba": [
      {
        "year": 2020,
        "week": 2,
        "scoreA": 74.8,
        "scoreB": 134,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 163.6,
        "scoreB": 138,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 119.2,
        "scoreB": 113.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 116.6,
        "scoreB": 147.9,
        "type": "Playoffs"
      }
    ],
    "Gavin Rudoll|Jordan Cook": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 85.7,
        "scoreB": 121,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 139.9,
        "scoreB": 116.9,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Mason Biberstein": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 142.6,
        "scoreB": 110.4,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 7,
        "scoreA": 143.5,
        "scoreB": 138.9,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 132.5,
        "scoreB": 163.2,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 132.7,
        "scoreB": 122.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 84.4,
        "scoreB": 80.9,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 137,
        "scoreB": 142.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 97.2,
        "scoreB": 104.9,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Matt Denning": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 133,
        "scoreB": 122.2,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 108,
        "scoreB": 122,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 136.4,
        "scoreB": 156.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 129,
        "scoreB": 128.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 107.7,
        "scoreB": 174,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 118.4,
        "scoreB": 99.4,
        "type": "Playoffs"
      }
    ],
    "Gavin Rudoll|Matt Pohlen": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 130.6,
        "scoreB": 115.2,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Michael Albright": [
      {
        "year": 2022,
        "week": 11,
        "scoreA": 127.5,
        "scoreB": 145.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 98.6,
        "scoreB": 107.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 135.5,
        "scoreB": 162.3,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 113.7,
        "scoreB": 158.3,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Michael Coghlin": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 153.1,
        "scoreB": 97,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 5,
        "scoreA": 87.7,
        "scoreB": 132.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 77.7,
        "scoreB": 82.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 117.7,
        "scoreB": 103.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 95.9,
        "scoreB": 127.1,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Michael Riedl": [
      {
        "year": 2019,
        "week": 12,
        "scoreA": 125.7,
        "scoreB": 51.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 150.4,
        "scoreB": 88.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 72.8,
        "scoreB": 137.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 159,
        "scoreB": 153.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 72.8,
        "scoreB": 71.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 120.8,
        "scoreB": 138.8,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 115.8,
        "scoreB": 65.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 119.7,
        "scoreB": 156.1,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Mike McGrath": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 112.2,
        "scoreB": 108.9,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 104.9,
        "scoreB": 146.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 105.9,
        "scoreB": 119.6,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 143.8,
        "scoreB": 111.4,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 9,
        "scoreA": 77.6,
        "scoreB": 152.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 121.7,
        "scoreB": 100.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 171.9,
        "scoreB": 137.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 118.6,
        "scoreB": 77.3,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Nick Janusz": [
      {
        "year": 2021,
        "week": 12,
        "scoreA": 133.5,
        "scoreB": 150.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 110.2,
        "scoreB": 94.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 127.4,
        "scoreB": 113.6,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Ross Netzel": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 142.2,
        "scoreB": 130.8,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Ross Wicklund": [
      {
        "year": 2022,
        "week": 10,
        "scoreA": 105.4,
        "scoreB": 94.8,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Ryan Stagg": [
      {
        "year": 2020,
        "week": 8,
        "scoreA": 103.2,
        "scoreB": 105.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 85.2,
        "scoreB": 106.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 105.3,
        "scoreB": 135.8,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Shayne Turner": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 94.8,
        "scoreB": 94.6,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|TJ Clark": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 99.5,
        "scoreB": 120.3,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 95.3,
        "scoreB": 122.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 121.1,
        "scoreB": 102.4,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 76.1,
        "scoreB": 159.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 147.6,
        "scoreB": 145.6,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 109.6,
        "scoreB": 93,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 104.7,
        "scoreB": 75.3,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Greg MacDonald": [
      {
        "year": 2021,
        "week": 8,
        "scoreA": 134.5,
        "scoreB": 147.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 121.4,
        "scoreB": 143,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 108.3,
        "scoreB": 106,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 156.6,
        "scoreB": 77.1,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Jacob Johnson": [
      {
        "year": 2021,
        "week": 11,
        "scoreA": 92.3,
        "scoreB": 61.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 103.8,
        "scoreB": 85,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 135.8,
        "scoreB": 122.2,
        "type": "Playoffs"
      }
    ],
    "Grant Earwood|Jay Turnipseed": [
      {
        "year": 2021,
        "week": 3,
        "scoreA": 87.8,
        "scoreB": 141,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 147.4,
        "scoreB": 99.5,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Jeremy Latronica": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 99.5,
        "scoreB": 130.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 141,
        "scoreB": 129.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 72.2,
        "scoreB": 141.1,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 121.6,
        "scoreB": 156.8,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Johnny Saliba": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 115.2,
        "scoreB": 132,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 8,
        "scoreA": 104.8,
        "scoreB": 93.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 99.4,
        "scoreB": 150.3,
        "type": "Consolation"
      }
    ],
    "Grant Earwood|Jordan Cook": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 169.2,
        "scoreB": 131.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 7,
        "scoreA": 91.9,
        "scoreB": 120.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 107.2,
        "scoreB": 112.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 91.3,
        "scoreB": 165.1,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 138.3,
        "scoreB": 106.6,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 65.6,
        "scoreB": 123.2,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Mason Biberstein": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 96.8,
        "scoreB": 133.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 151,
        "scoreB": 120.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 122.6,
        "scoreB": 146.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 113.4,
        "scoreB": 126.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 87.2,
        "scoreB": 155.3,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 103.4,
        "scoreB": 97,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Matt Denning": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 128.1,
        "scoreB": 186.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 110.2,
        "scoreB": 101.6,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 157.8,
        "scoreB": 92.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 122.7,
        "scoreB": 84.4,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Michael Albright": [
      {
        "year": 2023,
        "week": 6,
        "scoreA": 111.7,
        "scoreB": 94.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 88.5,
        "scoreB": 146.7,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Michael Coghlin": [
      {
        "year": 2020,
        "week": 11,
        "scoreA": 109.1,
        "scoreB": 113.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 98.3,
        "scoreB": 101.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 82.4,
        "scoreB": 98.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 121,
        "scoreB": 139,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 87.3,
        "scoreB": 82.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 124.4,
        "scoreB": 102.5,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Michael Riedl": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 78.4,
        "scoreB": 64.9,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 16,
        "scoreA": 98.3,
        "scoreB": 87.1,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 125.5,
        "scoreB": 142.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 98.5,
        "scoreB": 124.5,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Mike McGrath": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 89.2,
        "scoreB": 89.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 115.5,
        "scoreB": 133.3,
        "type": "Playoffs"
      }
    ],
    "Grant Earwood|Nash O'Fallon": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 118.8,
        "scoreB": 174.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 76.1,
        "scoreB": 85.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 103.6,
        "scoreB": 147.5,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Nick Janusz": [
      {
        "year": 2021,
        "week": 4,
        "scoreA": 81.4,
        "scoreB": 129.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 65.1,
        "scoreB": 105.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 108.7,
        "scoreB": 102,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 90.6,
        "scoreB": 97.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 138.1,
        "scoreB": 145.7,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 109.9,
        "scoreB": 134.9,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Ross Wicklund": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 79.6,
        "scoreB": 112.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 123.3,
        "scoreB": 114.3,
        "type": "Playoffs"
      }
    ],
    "Grant Earwood|Ryan Stagg": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 121.7,
        "scoreB": 132.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 10,
        "scoreA": 142.8,
        "scoreB": 114.2,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Shayne Turner": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 92.2,
        "scoreB": 108.9,
        "type": "Playoffs"
      }
    ],
    "Grant Earwood|TJ Clark": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 130.8,
        "scoreB": 94.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 89.9,
        "scoreB": 124.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 142.9,
        "scoreB": 141.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 140,
        "scoreB": 117.6,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 100.6,
        "scoreB": 125.5,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Jackson Kurtz": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 109.6,
        "scoreB": 100,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Jacob Johnson": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 147.6,
        "scoreB": 109.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 89.8,
        "scoreB": 121.5,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 150.9,
        "scoreB": 96.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 127.7,
        "scoreB": 137.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 97.2,
        "scoreB": 132.6,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Jay Turnipseed": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 131.1,
        "scoreB": 127.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 123.5,
        "scoreB": 99.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 110.5,
        "scoreB": 108,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 135.3,
        "scoreB": 112.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 140.5,
        "scoreB": 94.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 140.8,
        "scoreB": 110.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 87.8,
        "scoreB": 78.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 168.1,
        "scoreB": 106.2,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Jeremy Latronica": [
      {
        "year": 2022,
        "week": 8,
        "scoreA": 135.6,
        "scoreB": 119,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 73.4,
        "scoreB": 122.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 123.1,
        "scoreB": 142.8,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Jordan Cook": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 113.7,
        "scoreB": 91,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 82.4,
        "scoreB": 154.9,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Mason Biberstein": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 155,
        "scoreB": 139.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 101.8,
        "scoreB": 149.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 105.9,
        "scoreB": 103.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 82.2,
        "scoreB": 116,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 145.7,
        "scoreB": 94.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 126.1,
        "scoreB": 169.9,
        "type": "Playoffs"
      }
    ],
    "Greg MacDonald|Matt Denning": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 128.5,
        "scoreB": 140.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 16,
        "scoreA": 172.3,
        "scoreB": 149.8,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 103.2,
        "scoreB": 135.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 61.2,
        "scoreB": 68.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 171.2,
        "scoreB": 127.3,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Matt Pohlen": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 105.3,
        "scoreB": 92.5,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Michael Albright": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 100.4,
        "scoreB": 104.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 92.2,
        "scoreB": 101.9,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Michael Coghlin": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 159.7,
        "scoreB": 106.1,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 117.7,
        "scoreB": 109.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 122.5,
        "scoreB": 124.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 112.5,
        "scoreB": 129.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 67.8,
        "scoreB": 123.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 161.4,
        "scoreB": 113.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 118,
        "scoreB": 82.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 94.8,
        "scoreB": 103.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 92.3,
        "scoreB": 143.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 135.2,
        "scoreB": 120,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Michael Riedl": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 85.2,
        "scoreB": 104,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 108.5,
        "scoreB": 130,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 173.5,
        "scoreB": 113.3,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Mike McGrath": [
      {
        "year": 2020,
        "week": 8,
        "scoreA": 127.7,
        "scoreB": 101.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 117.6,
        "scoreB": 122.9,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 113.2,
        "scoreB": 103.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 124.3,
        "scoreB": 114.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 99,
        "scoreB": 107.1,
        "type": "Playoffs"
      }
    ],
    "Greg MacDonald|Nick Janusz": [
      {
        "year": 2020,
        "week": 4,
        "scoreA": 122.3,
        "scoreB": 86.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 107.5,
        "scoreB": 117.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 129.4,
        "scoreB": 106.6,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 144.7,
        "scoreB": 100.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 100.6,
        "scoreB": 75.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 110,
        "scoreB": 118.8,
        "type": "Playoffs"
      }
    ],
    "Greg MacDonald|Ross Netzel": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 171.1,
        "scoreB": 103.5,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Ross Wicklund": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 163,
        "scoreB": 96,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 110.9,
        "scoreB": 116.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 103.5,
        "scoreB": 95.1,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Ryan Stagg": [
      {
        "year": 2021,
        "week": 17,
        "scoreA": 106.7,
        "scoreB": 120.9,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 139.4,
        "scoreB": 52.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 139,
        "scoreB": 137.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 146,
        "scoreB": 108.7,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Shayne Turner": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 128.6,
        "scoreB": 87.9,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|TJ Clark": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 120.7,
        "scoreB": 118,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 116.8,
        "scoreB": 106.3,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 140.9,
        "scoreB": 128.5,
        "type": "Regular Season"
      }
    ],
    "Jackson Kurtz|Jacob Johnson": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 106.2,
        "scoreB": 157.3,
        "type": "Regular Season"
      }
    ],
    "Jackson Kurtz|Jay Turnipseed": [
      {
        "year": 2020,
        "week": 2,
        "scoreA": 107.3,
        "scoreB": 93,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 79.2,
        "scoreB": 118.9,
        "type": "Playoffs"
      }
    ],
    "Jackson Kurtz|Mason Biberstein": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 100,
        "scoreB": 111.3,
        "type": "Playoffs"
      }
    ],
    "Jackson Kurtz|Matt Denning": [
      {
        "year": 2020,
        "week": 12,
        "scoreA": 100,
        "scoreB": 151.9,
        "type": "Regular Season"
      }
    ],
    "Jackson Kurtz|Michael Albright": [
      {
        "year": 2020,
        "week": 4,
        "scoreA": 75.7,
        "scoreB": 131.6,
        "type": "Regular Season"
      }
    ],
    "Jackson Kurtz|Michael Riedl": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 52.9,
        "scoreB": 113.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 100,
        "scoreB": 56.6,
        "type": "Playoffs"
      }
    ],
    "Jackson Kurtz|Mike McGrath": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 101.4,
        "scoreB": 105.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 100,
        "scoreB": 101.8,
        "type": "Playoffs"
      }
    ],
    "Jackson Kurtz|Nick Janusz": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 156.2,
        "scoreB": 140.8,
        "type": "Regular Season"
      }
    ],
    "Jackson Kurtz|Ross Wicklund": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 52.9,
        "scoreB": 100.3,
        "type": "Regular Season"
      }
    ],
    "Jackson Kurtz|TJ Clark": [
      {
        "year": 2020,
        "week": 8,
        "scoreA": 100,
        "scoreB": 157.3,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Jay Turnipseed": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 130.8,
        "scoreB": 58.6,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 132.2,
        "scoreB": 92.3,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 9,
        "scoreA": 134,
        "scoreB": 82,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 81.7,
        "scoreB": 120.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 86.7,
        "scoreB": 113.6,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 143.5,
        "scoreB": 102.3,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Jeremy Latronica": [
      {
        "year": 2023,
        "week": 10,
        "scoreA": 116.5,
        "scoreB": 117.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 134.4,
        "scoreB": 109.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 108.4,
        "scoreB": 123.8,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Johnny Saliba": [
      {
        "year": 2022,
        "week": 11,
        "scoreA": 65.1,
        "scoreB": 88.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 121.4,
        "scoreB": 98.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 113.6,
        "scoreB": 102.1,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Jordan Cook": [
      {
        "year": 2023,
        "week": 7,
        "scoreA": 140.9,
        "scoreB": 126.2,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Mason Biberstein": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 149.5,
        "scoreB": 110.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 100.8,
        "scoreB": 119.3,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Matt Denning": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 119.4,
        "scoreB": 149.3,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 130.7,
        "scoreB": 109.9,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 115.3,
        "scoreB": 142,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 83.3,
        "scoreB": 92.6,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Matt Pohlen": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 140.5,
        "scoreB": 116,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Michael Albright": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 117.9,
        "scoreB": 158.7,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 109.5,
        "scoreB": 194.9,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 132.5,
        "scoreB": 119.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 134.2,
        "scoreB": 98.3,
        "type": "Playoffs"
      }
    ],
    "Jacob Johnson|Michael Coghlin": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 123.8,
        "scoreB": 132.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 81.6,
        "scoreB": 193.3,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Michael Riedl": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 104,
        "scoreB": 102.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 91.2,
        "scoreB": 127.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 88.2,
        "scoreB": 99.5,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Mike McGrath": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 90.6,
        "scoreB": 102.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 159.3,
        "scoreB": 84.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 69.2,
        "scoreB": 103.3,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 131.7,
        "scoreB": 117,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 160.7,
        "scoreB": 137.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 141.8,
        "scoreB": 130.6,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 111.7,
        "scoreB": 119.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 90.6,
        "scoreB": 138.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 105.2,
        "scoreB": 111.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 140.2,
        "scoreB": 108.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 142.1,
        "scoreB": 82.4,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Nick Janusz": [
      {
        "year": 2020,
        "week": 8,
        "scoreA": 147.4,
        "scoreB": 118.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 191.9,
        "scoreB": 97.1,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Ross Netzel": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 126,
        "scoreB": 82.8,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Ross Wicklund": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 130,
        "scoreB": 143,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 1,
        "scoreA": 136.2,
        "scoreB": 122.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 110.1,
        "scoreB": 90.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 87,
        "scoreB": 145.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 125.8,
        "scoreB": 93,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 132.6,
        "scoreB": 130.8,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Ryan Stagg": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 191.4,
        "scoreB": 113.6,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 128.1,
        "scoreB": 138.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 78.6,
        "scoreB": 135,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 136.1,
        "scoreB": 127.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 105.6,
        "scoreB": 156.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 108.3,
        "scoreB": 131.7,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 106.2,
        "scoreB": 111.5,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|Shayne Turner": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 116.6,
        "scoreB": 153.8,
        "type": "Regular Season"
      }
    ],
    "Jacob Johnson|TJ Clark": [
      {
        "year": 2019,
        "week": 12,
        "scoreA": 108.7,
        "scoreB": 90.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 106.9,
        "scoreB": 131,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 131.8,
        "scoreB": 96.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 86.2,
        "scoreB": 87,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 121.1,
        "scoreB": 98.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 101.6,
        "scoreB": 115.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 126.2,
        "scoreB": 130.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 112.7,
        "scoreB": 109.8,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Jeremy Latronica": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 106.1,
        "scoreB": 103.4,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 149.4,
        "scoreB": 114.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 133.4,
        "scoreB": 154.2,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 106.7,
        "scoreB": 101,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Johnny Saliba": [
      {
        "year": 2022,
        "week": 3,
        "scoreA": 95.8,
        "scoreB": 103.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 153.4,
        "scoreB": 101.6,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Mason Biberstein": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 128.6,
        "scoreB": 105,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 98.2,
        "scoreB": 156.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 118.2,
        "scoreB": 74.4,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Matt Denning": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 148.3,
        "scoreB": 93.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 163.1,
        "scoreB": 153.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 99.6,
        "scoreB": 121.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 93.7,
        "scoreB": 88.2,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Matt Pohlen": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 113.2,
        "scoreB": 107.4,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Michael Albright": [
      {
        "year": 2020,
        "week": 8,
        "scoreA": 122,
        "scoreB": 89.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 137.8,
        "scoreB": 109.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 110.4,
        "scoreB": 107.7,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Michael Coghlin": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 123.1,
        "scoreB": 115.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 116.3,
        "scoreB": 62.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 102.6,
        "scoreB": 106.1,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Michael Riedl": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 162.8,
        "scoreB": 103.5,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 185.5,
        "scoreB": 93.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 48,
        "scoreB": 133.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 136.2,
        "scoreB": 112.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 148.5,
        "scoreB": 87.4,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Mike McGrath": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 109.1,
        "scoreB": 86.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 102.8,
        "scoreB": 93.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 84.5,
        "scoreB": 108.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 113.9,
        "scoreB": 113.6,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 144.2,
        "scoreB": 70.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 157,
        "scoreB": 94.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 78.8,
        "scoreB": 118.1,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 136.9,
        "scoreB": 106.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 110.7,
        "scoreB": 123.7,
        "type": "Playoffs"
      }
    ],
    "Jay Turnipseed|Nick Janusz": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 144.1,
        "scoreB": 130.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 101.8,
        "scoreB": 129.5,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 141.5,
        "scoreB": 110.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 145.4,
        "scoreB": 125.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 126.4,
        "scoreB": 77.4,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Ross Netzel": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 126.1,
        "scoreB": 179.4,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Ross Wicklund": [
      {
        "year": 2020,
        "week": 4,
        "scoreA": 118,
        "scoreB": 162,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 120.9,
        "scoreB": 80.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 113,
        "scoreB": 102,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 80.1,
        "scoreB": 77.2,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Ryan Stagg": [
      {
        "year": 2022,
        "week": 8,
        "scoreA": 137.2,
        "scoreB": 117,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 125.2,
        "scoreB": 114.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 98.2,
        "scoreB": 91.2,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|Shayne Turner": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 57.1,
        "scoreB": 111.3,
        "type": "Regular Season"
      }
    ],
    "Jay Turnipseed|TJ Clark": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 90.1,
        "scoreB": 99.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 141.7,
        "scoreB": 115.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 97.7,
        "scoreB": 146,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Johnny Saliba": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 50,
        "scoreB": 179.4,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 10,
        "scoreA": 87.4,
        "scoreB": 92.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 75.4,
        "scoreB": 118.8,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 167.7,
        "scoreB": 121.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 158.9,
        "scoreB": 125.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 98,
        "scoreB": 121.6,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Jordan Cook": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 117.6,
        "scoreB": 156,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 5,
        "scoreA": 86.2,
        "scoreB": 99.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 121.2,
        "scoreB": 137.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 111.3,
        "scoreB": 141.3,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 139.1,
        "scoreB": 137.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 109,
        "scoreB": 103.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 123.3,
        "scoreB": 108.2,
        "type": "Consolation"
      }
    ],
    "Jeremy Latronica|Mason Biberstein": [
      {
        "year": 2020,
        "week": 11,
        "scoreA": 94.6,
        "scoreB": 135.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 121,
        "scoreB": 150.4,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 94.6,
        "scoreB": 118.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 137.6,
        "scoreB": 104,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Matt Denning": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 139.9,
        "scoreB": 133.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 143.2,
        "scoreB": 131.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 80.3,
        "scoreB": 81.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 125.8,
        "scoreB": 107.9,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Michael Albright": [
      {
        "year": 2021,
        "week": 10,
        "scoreA": 94.6,
        "scoreB": 92.5,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Michael Coghlin": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 126.1,
        "scoreB": 123.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 102.3,
        "scoreB": 73.3,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Michael Riedl": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 67.7,
        "scoreB": 78.2,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 103.8,
        "scoreB": 111,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 123.7,
        "scoreB": 74.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 175.5,
        "scoreB": 92.8,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Mike McGrath": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 110.7,
        "scoreB": 117.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 94.7,
        "scoreB": 111,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 11,
        "scoreA": 151.5,
        "scoreB": 85.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 70.7,
        "scoreB": 102,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 113.2,
        "scoreB": 182.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 109.2,
        "scoreB": 140,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 157.4,
        "scoreB": 127.1,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 103,
        "scoreB": 114.2,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 113.4,
        "scoreB": 92.6,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 1,
        "scoreA": 122.2,
        "scoreB": 132.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 139.6,
        "scoreB": 113.2,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Nick Janusz": [
      {
        "year": 2022,
        "week": 4,
        "scoreA": 147.5,
        "scoreB": 118.6,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Ross Wicklund": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 113.7,
        "scoreB": 116.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 86,
        "scoreB": 134.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 115.5,
        "scoreB": 113.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 88.7,
        "scoreB": 145.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 99.5,
        "scoreB": 87.2,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Ryan Stagg": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 109.7,
        "scoreB": 88.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 4,
        "scoreA": 118.9,
        "scoreB": 144.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 99.5,
        "scoreB": 88.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 93.9,
        "scoreB": 114.8,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 101.6,
        "scoreB": 155.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 119.1,
        "scoreB": 119.4,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|TJ Clark": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 97.9,
        "scoreB": 155,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 123.3,
        "scoreB": 117.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 105.4,
        "scoreB": 133.7,
        "type": "Playoffs"
      }
    ],
    "Johnny Saliba|Jordan Cook": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 108.2,
        "scoreB": 128.9,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 3,
        "scoreA": 100.2,
        "scoreB": 76.5,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 112.6,
        "scoreB": 123.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 113.1,
        "scoreB": 100,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 113.6,
        "scoreB": 127.6,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Mason Biberstein": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 75.5,
        "scoreB": 108.7,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Matt Denning": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 97.3,
        "scoreB": 85.8,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 1,
        "scoreA": 101.9,
        "scoreB": 140.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 100.5,
        "scoreB": 92,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 112.2,
        "scoreB": 138.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 118.9,
        "scoreB": 113.9,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Michael Albright": [
      {
        "year": 2021,
        "week": 9,
        "scoreA": 123.8,
        "scoreB": 96.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 108.8,
        "scoreB": 91.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 111.6,
        "scoreB": 129.3,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Michael Coghlin": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 131.1,
        "scoreB": 158,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 112,
        "scoreB": 112.3,
        "type": "Playoffs"
      }
    ],
    "Johnny Saliba|Michael Riedl": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 128.8,
        "scoreB": 93.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 95.6,
        "scoreB": 145.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 121.5,
        "scoreB": 96.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 81.8,
        "scoreB": 60.1,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 84.9,
        "scoreB": 92.1,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Mike McGrath": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 123.2,
        "scoreB": 92.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 111,
        "scoreB": 89.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 113.8,
        "scoreB": 86.7,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 100.4,
        "scoreB": 121.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 123.2,
        "scoreB": 113.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 100.7,
        "scoreB": 118.8,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 106.8,
        "scoreB": 108,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 80.6,
        "scoreB": 112.2,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 12,
        "scoreA": 100.2,
        "scoreB": 151.4,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 147,
        "scoreB": 137.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 66.7,
        "scoreB": 117.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 120.2,
        "scoreB": 168.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 111.1,
        "scoreB": 124.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 123.9,
        "scoreB": 127.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 77.3,
        "scoreB": 82,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 123.9,
        "scoreB": 159.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 131.8,
        "scoreB": 124.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 138.3,
        "scoreB": 98,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 129.6,
        "scoreB": 137.8,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Nick Janusz": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 105.5,
        "scoreB": 127.2,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 142.8,
        "scoreB": 90.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 100.3,
        "scoreB": 121.5,
        "type": "Playoffs"
      }
    ],
    "Johnny Saliba|Ross Wicklund": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 119,
        "scoreB": 84.2,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 125,
        "scoreB": 139.7,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 132.9,
        "scoreB": 115.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 114.2,
        "scoreB": 143.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 127.8,
        "scoreB": 82,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 106.2,
        "scoreB": 115.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 14,
        "scoreA": 145.9,
        "scoreB": 98.1,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 112.4,
        "scoreB": 138.1,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|Ryan Stagg": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 91.6,
        "scoreB": 90.7,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 6,
        "scoreA": 96.4,
        "scoreB": 104.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 86.1,
        "scoreB": 141,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 132.5,
        "scoreB": 81.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 144,
        "scoreB": 119.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 158.4,
        "scoreB": 122.7,
        "type": "Regular Season"
      }
    ],
    "Johnny Saliba|TJ Clark": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 71.6,
        "scoreB": 129.4,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 127.9,
        "scoreB": 94.9,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 58.2,
        "scoreB": 102,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 131.8,
        "scoreB": 108.5,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Mason Biberstein": [
      {
        "year": 2020,
        "week": 4,
        "scoreA": 142.8,
        "scoreB": 124.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 98.6,
        "scoreB": 94.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 91.7,
        "scoreB": 129.9,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Matt Denning": [
      {
        "year": 2020,
        "week": 2,
        "scoreA": 143.2,
        "scoreB": 108.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 118.2,
        "scoreB": 130.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 158.6,
        "scoreB": 106.4,
        "type": "Playoffs"
      }
    ],
    "Jordan Cook|Michael Albright": [
      {
        "year": 2021,
        "week": 4,
        "scoreA": 121.7,
        "scoreB": 83.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 151.7,
        "scoreB": 97.1,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 150,
        "scoreB": 149.5,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Michael Coghlin": [
      {
        "year": 2020,
        "week": 8,
        "scoreA": 57.5,
        "scoreB": 101.6,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 99.7,
        "scoreB": 133.8,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 149,
        "scoreB": 104.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 106.8,
        "scoreB": 105.1,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 128.8,
        "scoreB": 76.6,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Michael Riedl": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 134.5,
        "scoreB": 117.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 132.5,
        "scoreB": 70.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 85.1,
        "scoreB": 154.1,
        "type": "Playoffs"
      }
    ],
    "Jordan Cook|Mike McGrath": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 146.1,
        "scoreB": 115.1,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 107.2,
        "scoreB": 117.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 113.2,
        "scoreB": 79.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 113.5,
        "scoreB": 120.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 157.5,
        "scoreB": 137.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 121.6,
        "scoreB": 132.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 100.9,
        "scoreB": 107.8,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 148.4,
        "scoreB": 129.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 169.4,
        "scoreB": 120.3,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Nash O'Fallon": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 148.1,
        "scoreB": 72,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 121.6,
        "scoreB": 78.5,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 114,
        "scoreB": 111,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 84.7,
        "scoreB": 113.1,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 115.7,
        "scoreB": 135.6,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Nick Janusz": [
      {
        "year": 2022,
        "week": 7,
        "scoreA": 121,
        "scoreB": 108.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 113.6,
        "scoreB": 119.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 90.8,
        "scoreB": 120.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 105.4,
        "scoreB": 110.4,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Ross Wicklund": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 159.7,
        "scoreB": 149.5,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 94.2,
        "scoreB": 157.3,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 2,
        "scoreA": 108.8,
        "scoreB": 139.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 91.1,
        "scoreB": 125.6,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Ryan Stagg": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 86.3,
        "scoreB": 104.3,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 9,
        "scoreA": 149.8,
        "scoreB": 124.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 142.3,
        "scoreB": 132.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 89.3,
        "scoreB": 115.8,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|TJ Clark": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 155.4,
        "scoreB": 119.5,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 128.1,
        "scoreB": 132,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 11,
        "scoreA": 159.3,
        "scoreB": 154.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 89.6,
        "scoreB": 100.2,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Matt Denning": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 131.8,
        "scoreB": 131.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 8,
        "scoreA": 98.9,
        "scoreB": 138.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 108.2,
        "scoreB": 120.8,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Matt Pohlen": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 161.4,
        "scoreB": 93.9,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Michael Albright": [
      {
        "year": 2023,
        "week": 5,
        "scoreA": 156.6,
        "scoreB": 124.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 142.5,
        "scoreB": 142.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 152.8,
        "scoreB": 130.6,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Michael Coghlin": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 91.9,
        "scoreB": 138.4,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 10,
        "scoreA": 119.2,
        "scoreB": 88.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 117.2,
        "scoreB": 141.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 103.8,
        "scoreB": 81.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 6,
        "scoreA": 142.5,
        "scoreB": 74.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 132.1,
        "scoreB": 112.5,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Michael Riedl": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 132,
        "scoreB": 151.1,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 110.4,
        "scoreB": 123.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 122.9,
        "scoreB": 141.9,
        "type": "Playoffs"
      }
    ],
    "Mason Biberstein|Mike McGrath": [
      {
        "year": 2022,
        "week": 17,
        "scoreA": 114.8,
        "scoreB": 103.1,
        "type": "Playoffs"
      }
    ],
    "Mason Biberstein|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 118.5,
        "scoreB": 117.4,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 147.5,
        "scoreB": 131.5,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 130.6,
        "scoreB": 187.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 124.2,
        "scoreB": 87.5,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 143.2,
        "scoreB": 131.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 102.4,
        "scoreB": 123.4,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Nick Janusz": [
      {
        "year": 2021,
        "week": 11,
        "scoreA": 97.6,
        "scoreB": 101.1,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 122,
        "scoreB": 108,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 94.7,
        "scoreB": 108.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 121,
        "scoreB": 103,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 160.3,
        "scoreB": 124.5,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Ross Netzel": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 133.3,
        "scoreB": 95.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 74.7,
        "scoreB": 113,
        "type": "Playoffs"
      }
    ],
    "Mason Biberstein|Ross Wicklund": [
      {
        "year": 2021,
        "week": 17,
        "scoreA": 113.6,
        "scoreB": 100.4,
        "type": "Playoffs"
      }
    ],
    "Mason Biberstein|Ryan Stagg": [
      {
        "year": 2020,
        "week": 3,
        "scoreA": 109.8,
        "scoreB": 148.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 172.5,
        "scoreB": 124.5,
        "type": "Playoffs"
      }
    ],
    "Mason Biberstein|Shayne Turner": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 107.6,
        "scoreB": 124.9,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|TJ Clark": [
      {
        "year": 2023,
        "week": 8,
        "scoreA": 174.2,
        "scoreB": 148.2,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 120.9,
        "scoreB": 72.4,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Matt Pohlen": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 96,
        "scoreB": 101.5,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Michael Albright": [
      {
        "year": 2021,
        "week": 5,
        "scoreA": 129.5,
        "scoreB": 154.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 118.6,
        "scoreB": 115.6,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 132.4,
        "scoreB": 139.1,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Michael Coghlin": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 131.5,
        "scoreB": 118.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 131.8,
        "scoreB": 157.1,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 6,
        "scoreA": 86,
        "scoreB": 126.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 13,
        "scoreA": 96.5,
        "scoreB": 122.9,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 131.6,
        "scoreB": 148,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Michael Riedl": [
      {
        "year": 2021,
        "week": 8,
        "scoreA": 81.7,
        "scoreB": 96.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 121.5,
        "scoreB": 107.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 67.2,
        "scoreB": 89.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 84.5,
        "scoreB": 118.4,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Mike McGrath": [
      {
        "year": 2021,
        "week": 4,
        "scoreA": 128.6,
        "scoreB": 97.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 120.1,
        "scoreB": 127.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 138.3,
        "scoreB": 114.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 15,
        "scoreA": 140.5,
        "scoreB": 152.2,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 116.6,
        "scoreB": 96.1,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 181.3,
        "scoreB": 109.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 10,
        "scoreA": 97.9,
        "scoreB": 83.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 123.7,
        "scoreB": 103.1,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 110.7,
        "scoreB": 83.9,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Nick Janusz": [
      {
        "year": 2023,
        "week": 6,
        "scoreA": 130.7,
        "scoreB": 85.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 96.7,
        "scoreB": 108.1,
        "type": "Playoffs"
      }
    ],
    "Matt Denning|Ross Netzel": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 101.6,
        "scoreB": 133,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Ross Wicklund": [
      {
        "year": 2021,
        "week": 11,
        "scoreA": 109.3,
        "scoreB": 124.7,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 109.2,
        "scoreB": 145.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 124.8,
        "scoreB": 113,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 101.2,
        "scoreB": 142.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 11,
        "scoreA": 92.3,
        "scoreB": 103.1,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Ryan Stagg": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 126,
        "scoreB": 88,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 133.4,
        "scoreB": 173.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 138.5,
        "scoreB": 94,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 127.5,
        "scoreB": 121.4,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 98.9,
        "scoreB": 107.6,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Shayne Turner": [
      {
        "year": 2019,
        "week": 10,
        "scoreA": 125.4,
        "scoreB": 119.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 107.1,
        "scoreB": 117.8,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|TJ Clark": [
      {
        "year": 2021,
        "week": 2,
        "scoreA": 147.2,
        "scoreB": 105.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 81.9,
        "scoreB": 104,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 82.5,
        "scoreB": 99.7,
        "type": "Regular Season"
      }
    ],
    "Matt Pohlen|Michael Coghlin": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 117.8,
        "scoreB": 148.5,
        "type": "Regular Season"
      }
    ],
    "Matt Pohlen|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 5,
        "scoreA": 136,
        "scoreB": 111.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 128.7,
        "scoreB": 100.7,
        "type": "Playoffs"
      }
    ],
    "Matt Pohlen|Ross Netzel": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 131.2,
        "scoreB": 104.1,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 95.3,
        "scoreB": 97.3,
        "type": "Regular Season"
      }
    ],
    "Matt Pohlen|Shayne Turner": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 118.9,
        "scoreB": 94.9,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 151.9,
        "scoreB": 120.9,
        "type": "Playoffs"
      }
    ],
    "Michael Albright|Michael Coghlin": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 121.4,
        "scoreB": 149.7,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 120.9,
        "scoreB": 126.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 71.8,
        "scoreB": 92.2,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 115.4,
        "scoreB": 131.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 101.3,
        "scoreB": 111.6,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 146.9,
        "scoreB": 128.5,
        "type": "Regular Season"
      }
    ],
    "Michael Albright|Michael Riedl": [
      {
        "year": 2020,
        "week": 1,
        "scoreA": 120.5,
        "scoreB": 142.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 84.5,
        "scoreB": 83.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 117,
        "scoreB": 124,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 120.3,
        "scoreB": 116,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 8,
        "scoreA": 127.1,
        "scoreB": 123.8,
        "type": "Regular Season"
      }
    ],
    "Michael Albright|Mike McGrath": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 136.4,
        "scoreB": 100.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 8,
        "scoreA": 96.1,
        "scoreB": 129.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 4,
        "scoreA": 91.7,
        "scoreB": 87.8,
        "type": "Regular Season"
      }
    ],
    "Michael Albright|Nash O'Fallon": [
      {
        "year": 2022,
        "week": 3,
        "scoreA": 132.1,
        "scoreB": 106.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 103.9,
        "scoreB": 128,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 12,
        "scoreA": 104,
        "scoreB": 133.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 103.5,
        "scoreB": 125.2,
        "type": "Regular Season"
      }
    ],
    "Michael Albright|Nick Janusz": [
      {
        "year": 2020,
        "week": 11,
        "scoreA": 121.8,
        "scoreB": 109.1,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 185.6,
        "scoreB": 132.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 103.5,
        "scoreB": 108.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 77,
        "scoreB": 95.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 7,
        "scoreA": 103.1,
        "scoreB": 97.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 114.1,
        "scoreB": 112.1,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 111.7,
        "scoreB": 133.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 117.9,
        "scoreB": 92.1,
        "type": "Regular Season"
      }
    ],
    "Michael Albright|Ross Wicklund": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 125.9,
        "scoreB": 75.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 136,
        "scoreB": 119.3,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 99.1,
        "scoreB": 98.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 128.7,
        "scoreB": 152.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 17,
        "scoreA": 85.7,
        "scoreB": 77.7,
        "type": "Playoffs"
      }
    ],
    "Michael Albright|Ryan Stagg": [
      {
        "year": 2021,
        "week": 2,
        "scoreA": 155.1,
        "scoreB": 121.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 2,
        "scoreA": 157.4,
        "scoreB": 122.2,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 128.6,
        "scoreB": 131.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 148,
        "scoreB": 118,
        "type": "Playoffs"
      }
    ],
    "Michael Albright|TJ Clark": [
      {
        "year": 2020,
        "week": 6,
        "scoreA": 93.4,
        "scoreB": 109.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 127.3,
        "scoreB": 110.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 110.7,
        "scoreB": 98.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 141.1,
        "scoreB": 116.3,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 16,
        "scoreA": 175.1,
        "scoreB": 152.7,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 97.9,
        "scoreB": 80.8,
        "type": "Regular Season"
      }
    ],
    "Michael Coghlin|Michael Riedl": [
      {
        "year": 2023,
        "week": 5,
        "scoreA": 145.8,
        "scoreB": 116.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 12,
        "scoreA": 131.3,
        "scoreB": 154.2,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 15,
        "scoreA": 97.5,
        "scoreB": 128.7,
        "type": "Playoffs"
      }
    ],
    "Michael Coghlin|Mike McGrath": [
      {
        "year": 2023,
        "week": 17,
        "scoreA": 149.2,
        "scoreB": 106.5,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 98.2,
        "scoreB": 113.4,
        "type": "Consolation"
      }
    ],
    "Michael Coghlin|Nash O'Fallon": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 115.7,
        "scoreB": 116.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 4,
        "scoreA": 104.3,
        "scoreB": 140.8,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 125.6,
        "scoreB": 86.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 104.1,
        "scoreB": 147.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 9,
        "scoreA": 143,
        "scoreB": 86.5,
        "type": "Regular Season"
      }
    ],
    "Michael Coghlin|Nick Janusz": [
      {
        "year": 2021,
        "week": 9,
        "scoreA": 93.5,
        "scoreB": 55,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 110.9,
        "scoreB": 76.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 134.7,
        "scoreB": 64.4,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 15,
        "scoreA": 158,
        "scoreB": 93.6,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 7,
        "scoreA": 147.9,
        "scoreB": 105.8,
        "type": "Regular Season"
      }
    ],
    "Michael Coghlin|Ross Netzel": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 167.3,
        "scoreB": 132.8,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 87.1,
        "scoreB": 135.6,
        "type": "Playoffs"
      }
    ],
    "Michael Coghlin|Ryan Stagg": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 112.7,
        "scoreB": 113.1,
        "type": "Playoffs"
      },
      {
        "year": 2020,
        "week": 1,
        "scoreA": 134.5,
        "scoreB": 117.8,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 15,
        "scoreA": 124.5,
        "scoreB": 106.1,
        "type": "Playoffs"
      }
    ],
    "Michael Coghlin|Shayne Turner": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 102.3,
        "scoreB": 78.5,
        "type": "Regular Season"
      }
    ],
    "Michael Coghlin|TJ Clark": [
      {
        "year": 2023,
        "week": 10,
        "scoreA": 142.2,
        "scoreB": 155.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 118.6,
        "scoreB": 97.2,
        "type": "Regular Season"
      }
    ],
    "Michael Riedl|Mike McGrath": [
      {
        "year": 2019,
        "week": 4,
        "scoreA": 71.3,
        "scoreB": 115.5,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 4,
        "scoreA": 115.2,
        "scoreB": 115.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 178.6,
        "scoreB": 161.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 14,
        "scoreA": 88,
        "scoreB": 125.9,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 9,
        "scoreA": 80.3,
        "scoreB": 103.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 111.1,
        "scoreB": 126.3,
        "type": "Regular Season"
      }
    ],
    "Michael Riedl|Nash O'Fallon": [
      {
        "year": 2022,
        "week": 10,
        "scoreA": 80.4,
        "scoreB": 90.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 86.8,
        "scoreB": 115.2,
        "type": "Playoffs"
      }
    ],
    "Michael Riedl|Nick Janusz": [
      {
        "year": 2020,
        "week": 2,
        "scoreA": 155,
        "scoreB": 109.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 1,
        "scoreA": 157,
        "scoreB": 97.2,
        "type": "Regular Season"
      }
    ],
    "Michael Riedl|Ross Wicklund": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 131.8,
        "scoreB": 158,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 11,
        "scoreA": 130,
        "scoreB": 135.6,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 10,
        "scoreA": 129.8,
        "scoreB": 90,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 110.1,
        "scoreB": 107.3,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 123,
        "scoreB": 109,
        "type": "Regular Season"
      }
    ],
    "Michael Riedl|Ryan Stagg": [
      {
        "year": 2019,
        "week": 1,
        "scoreA": 121,
        "scoreB": 110.7,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 13,
        "scoreA": 102.3,
        "scoreB": 114.9,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 11,
        "scoreA": 151.1,
        "scoreB": 140.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 3,
        "scoreA": 124.3,
        "scoreB": 127.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 16,
        "scoreA": 125.6,
        "scoreB": 138.7,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 150.3,
        "scoreB": 115.8,
        "type": "Regular Season"
      }
    ],
    "Michael Riedl|TJ Clark": [
      {
        "year": 2019,
        "week": 7,
        "scoreA": 71.1,
        "scoreB": 146.9,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 9,
        "scoreA": 91,
        "scoreB": 172.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 9,
        "scoreA": 147.5,
        "scoreB": 105.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 12,
        "scoreA": 82,
        "scoreB": 101,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 136.5,
        "scoreB": 145,
        "type": "Regular Season"
      }
    ],
    "Mike McGrath|Nash O'Fallon": [
      {
        "year": 2022,
        "week": 11,
        "scoreA": 139.5,
        "scoreB": 109.9,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 10,
        "scoreA": 158.8,
        "scoreB": 132.2,
        "type": "Regular Season"
      }
    ],
    "Mike McGrath|Nick Janusz": [
      {
        "year": 2020,
        "week": 10,
        "scoreA": 78.6,
        "scoreB": 133,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 14,
        "scoreA": 136.5,
        "scoreB": 124.9,
        "type": "Playoffs"
      }
    ],
    "Mike McGrath|Ross Netzel": [
      {
        "year": 2019,
        "week": 16,
        "scoreA": 93.1,
        "scoreB": 126.8,
        "type": "Playoffs"
      }
    ],
    "Mike McGrath|Ross Wicklund": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 86.8,
        "scoreB": 142,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 7,
        "scoreA": 109.1,
        "scoreB": 90.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 6,
        "scoreA": 152.7,
        "scoreB": 123.6,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 96.9,
        "scoreB": 109.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 9,
        "scoreA": 116.9,
        "scoreB": 84.8,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 139.1,
        "scoreB": 90.4,
        "type": "Regular Season"
      }
    ],
    "Mike McGrath|Ryan Stagg": [
      {
        "year": 2019,
        "week": 9,
        "scoreA": 171.1,
        "scoreB": 120.3,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 15,
        "scoreA": 170,
        "scoreB": 145.4,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 7,
        "scoreA": 151.5,
        "scoreB": 85.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 6,
        "scoreA": 122.6,
        "scoreB": 40.7,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 3,
        "scoreA": 144.4,
        "scoreB": 133.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 8,
        "scoreA": 105.8,
        "scoreB": 147.1,
        "type": "Regular Season"
      }
    ],
    "Mike McGrath|TJ Clark": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 135.5,
        "scoreB": 168.7,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 5,
        "scoreA": 135.1,
        "scoreB": 76.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 3,
        "scoreA": 129.1,
        "scoreB": 147.8,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 8,
        "scoreA": 108.4,
        "scoreB": 99.5,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|Nick Janusz": [
      {
        "year": 2021,
        "week": 10,
        "scoreA": 107,
        "scoreB": 97.3,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 17,
        "scoreA": 92,
        "scoreB": 103.2,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 2,
        "scoreA": 109.8,
        "scoreB": 105.8,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|Ross Netzel": [
      {
        "year": 2019,
        "week": 11,
        "scoreA": 117,
        "scoreB": 103.9,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|Ross Wicklund": [
      {
        "year": 2022,
        "week": 4,
        "scoreA": 135.3,
        "scoreB": 161.8,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 11,
        "scoreA": 76.3,
        "scoreB": 87.3,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|Ryan Stagg": [
      {
        "year": 2020,
        "week": 5,
        "scoreA": 168,
        "scoreB": 134.4,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 5,
        "scoreA": 125.5,
        "scoreB": 90.4,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 5,
        "scoreA": 94,
        "scoreB": 156.1,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|Shayne Turner": [
      {
        "year": 2019,
        "week": 3,
        "scoreA": 101.8,
        "scoreB": 131.9,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|TJ Clark": [
      {
        "year": 2020,
        "week": 16,
        "scoreA": 180.6,
        "scoreB": 101.4,
        "type": "Playoffs"
      },
      {
        "year": 2021,
        "week": 1,
        "scoreA": 143.6,
        "scoreB": 110.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 7,
        "scoreA": 90.3,
        "scoreB": 133.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 14,
        "scoreA": 75.9,
        "scoreB": 98.9,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 5,
        "scoreA": 115.1,
        "scoreB": 139,
        "type": "Regular Season"
      }
    ],
    "Nick Janusz|Ross Wicklund": [
      {
        "year": 2020,
        "week": 9,
        "scoreA": 100.7,
        "scoreB": 106.3,
        "type": "Regular Season"
      }
    ],
    "Nick Janusz|TJ Clark": [
      {
        "year": 2020,
        "week": 7,
        "scoreA": 118.9,
        "scoreB": 133.9,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 17,
        "scoreA": 122.6,
        "scoreB": 111.3,
        "type": "Playoffs"
      },
      {
        "year": 2023,
        "week": 2,
        "scoreA": 124,
        "scoreB": 120.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 3,
        "scoreA": 167.6,
        "scoreB": 113.9,
        "type": "Regular Season"
      }
    ],
    "Ross Netzel|Shayne Turner": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 156.8,
        "scoreB": 98.2,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 14,
        "scoreA": 156.4,
        "scoreB": 84.4,
        "type": "Playoffs"
      }
    ],
    "Ross Wicklund|Ryan Stagg": [
      {
        "year": 2019,
        "week": 2,
        "scoreA": 120.4,
        "scoreB": 136.1,
        "type": "Regular Season"
      },
      {
        "year": 2019,
        "week": 12,
        "scoreA": 153.5,
        "scoreB": 104,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 12,
        "scoreA": 122,
        "scoreB": 124.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 12,
        "scoreA": 113.3,
        "scoreB": 127.3,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 13,
        "scoreA": 90.2,
        "scoreB": 117.1,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 11,
        "scoreA": 101.3,
        "scoreB": 111.9,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 13,
        "scoreA": 99.8,
        "scoreB": 124.5,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 4,
        "scoreA": 76.7,
        "scoreB": 180.1,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 13,
        "scoreA": 88.6,
        "scoreB": 163,
        "type": "Regular Season"
      },
      {
        "year": 2023,
        "week": 14,
        "scoreA": 114.5,
        "scoreB": 143.6,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 13,
        "scoreA": 133,
        "scoreB": 139.9,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 4,
        "scoreA": 106.3,
        "scoreB": 99.9,
        "type": "Regular Season"
      }
    ],
    "Ross Wicklund|TJ Clark": [
      {
        "year": 2019,
        "week": 8,
        "scoreA": 207.6,
        "scoreB": 135.2,
        "type": "Regular Season"
      },
      {
        "year": 2020,
        "week": 2,
        "scoreA": 130.6,
        "scoreB": 122.7,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 4,
        "scoreA": 114.8,
        "scoreB": 113.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 16,
        "scoreA": 104.8,
        "scoreB": 90,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 1,
        "scoreA": 142.7,
        "scoreB": 109,
        "type": "Regular Season"
      },
      {
        "year": 2022,
        "week": 16,
        "scoreA": 84.3,
        "scoreB": 119.8,
        "type": "Playoffs"
      },
      {
        "year": 2024,
        "week": 17,
        "scoreA": 79.1,
        "scoreB": 158.2,
        "type": "Consolation"
      }
    ],
    "Ryan Stagg|TJ Clark": [
      {
        "year": 2019,
        "week": 6,
        "scoreA": 111.9,
        "scoreB": 118.4,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 5,
        "scoreA": 166.2,
        "scoreB": 124.2,
        "type": "Regular Season"
      },
      {
        "year": 2021,
        "week": 15,
        "scoreA": 133.6,
        "scoreB": 70.8,
        "type": "Playoffs"
      },
      {
        "year": 2022,
        "week": 10,
        "scoreA": 129.6,
        "scoreB": 77.2,
        "type": "Regular Season"
      }
    ],
    "Matt Denning|Zach Shepherd": [
      {
        "year": 2024,
        "week": 17,
        "scoreA": 97,
        "scoreB": 130.9,
        "type": "Consolation"
      }
    ],
    "TJ Clark|Zach Shepherd": [
      {
        "year": 2024,
        "week": 16,
        "scoreA": 133.5,
        "scoreB": 146.8,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 10,
        "scoreA": 112.4,
        "scoreB": 109.1,
        "type": "Regular Season"
      }
    ],
    "Michael Coghlin|Zach Shepherd": [
      {
        "year": 2024,
        "week": 14,
        "scoreA": 134.7,
        "scoreB": 130.6,
        "type": "Consolation"
      },
      {
        "year": 2024,
        "week": 6,
        "scoreA": 84.6,
        "scoreB": 149.4,
        "type": "Regular Season"
      }
    ],
    "Jeremy Latronica|Zach Shepherd": [
      {
        "year": 2024,
        "week": 13,
        "scoreA": 121.7,
        "scoreB": 89,
        "type": "Regular Season"
      }
    ],
    "Nick Janusz|Zach Shepherd": [
      {
        "year": 2024,
        "week": 12,
        "scoreA": 135.3,
        "scoreB": 110.7,
        "type": "Regular Season"
      },
      {
        "year": 2024,
        "week": 1,
        "scoreA": 141.6,
        "scoreB": 114.6,
        "type": "Regular Season"
      }
    ],
    "Donald Smith|Zach Shepherd": [
      {
        "year": 2024,
        "week": 11,
        "scoreA": 100.8,
        "scoreB": 116.6,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Zach Shepherd": [
      {
        "year": 2024,
        "week": 9,
        "scoreA": 99.3,
        "scoreB": 144.9,
        "type": "Regular Season"
      }
    ],
    "Michael Albright|Zach Shepherd": [
      {
        "year": 2024,
        "week": 8,
        "scoreA": 127.9,
        "scoreB": 100.8,
        "type": "Regular Season"
      }
    ],
    "Jordan Cook|Zach Shepherd": [
      {
        "year": 2024,
        "week": 7,
        "scoreA": 141.2,
        "scoreB": 113,
        "type": "Regular Season"
      }
    ],
    "Gavin Rudoll|Zach Shepherd": [
      {
        "year": 2024,
        "week": 5,
        "scoreA": 116.6,
        "scoreB": 110.6,
        "type": "Regular Season"
      }
    ],
    "Grant Earwood|Zach Shepherd": [
      {
        "year": 2024,
        "week": 4,
        "scoreA": 83.9,
        "scoreB": 139,
        "type": "Regular Season"
      }
    ],
    "Nash O'Fallon|Zach Shepherd": [
      {
        "year": 2024,
        "week": 3,
        "scoreA": 80.9,
        "scoreB": 107.1,
        "type": "Regular Season"
      }
    ],
    "Mason Biberstein|Zach Shepherd": [
      {
        "year": 2024,
        "week": 2,
        "scoreA": 182.6,
        "scoreB": 79.6,
        "type": "Regular Season"
      }
    ],
    "Greg MacDonald|Johnny Saliba": [
      {
        "year": 2024,
        "week": 2,
        "scoreA": 166.9,
        "scoreB": 85.4,
        "type": "Regular Season"
      }
    ],
    "Chris Bernosky|Michael Albright": [
      {
        "year": 2024,
        "week": 1,
        "scoreA": 89.7,
        "scoreB": 135.3,
        "type": "Regular Season"
      }
    ]
  },
  "draftSpotStats": []
};

// A trophy per championship, for showing next to a name wherever it's
// listed (Player Profiles, All-Time Stats). Looks up the count from
// allTimeStats above rather than keeping a second list in sync.
export function championshipsFor(owner) {
  const row = DEFAULT_RECORD_BOOK.allTimeStats.find((r) => r.owner === owner);
  return row ? row.championships || 0 : 0;
}

export function trophyEmoji(count) {
  return count > 0 ? "🏆".repeat(count) : "";
}

// Looks up the full head-to-head game log between two owners, regardless of
// which order they're passed in or which order the key was stored under.
// Returns a chronological array of { year, week, type, scoreFor, scoreAgainst }
// from ownerA's perspective, or [] if the pair never played.
export function headToHeadGamesFor(ownerA, ownerB) {
  const games = DEFAULT_RECORD_BOOK.headToHeadGames || {};
  const forward = games[`${ownerA}|${ownerB}`];
  if (forward) {
    return forward.map((g) => ({ year: g.year, week: g.week, type: g.type, scoreFor: g.scoreA, scoreAgainst: g.scoreB }));
  }
  const reverse = games[`${ownerB}|${ownerA}`];
  if (reverse) {
    return reverse.map((g) => ({ year: g.year, week: g.week, type: g.type, scoreFor: g.scoreB, scoreAgainst: g.scoreA }));
  }
  return [];
}
