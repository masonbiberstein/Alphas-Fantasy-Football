// Full text of the Alphas Fantasy Football Rule Book, transcribed from the
// league's Google Slides constitution (last revised December 7th, 2022) so
// it lives natively on the site instead of an embedded Slides deck.
// Two large scheduling grids (the week-by-week regular season matchup chart
// in Article 7 and the four-week playoff bracket chart in Article 9) are
// noted rather than reproduced cell-for-cell here — the playoff bracket
// itself now lives live on the Playoff Brackets tab.

import { RIVALRIES, RIVALRY_WEEK } from "./data.js";

// Article 8's rival list, rendered from the same RIVALRIES constant the
// scoreboard and standings use, so the rules page can never drift from them.
const RIVALRY_TABLE = `
  <table>
    <thead><tr><th>Rival</th><th>Rival</th></tr></thead>
    <tbody>${RIVALRIES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join("")}</tbody>
  </table>`;

export const RULES_ARTICLES = [
  {
    id: "membership-dues",
    number: "1",
    title: "Membership Dues",
    html: `
      <ul>
        <li><strong>Section 1.1:</strong> The cost of membership to the League shall be determined each year by St. Patrick's Day with a 2/3rds vote. Failure to receive a 2/3rds vote shall keep the price as the previous year.</li>
        <li><strong>Section 1.2:</strong> There will be an annual $50 fee for participation.</li>
        <li><strong>Section 1.3:</strong> There will be an annual $5 fee for the World Cup competition.</li>
        <li><strong>Section 1.4:</strong> Payment of the membership fee shall be paid in full by the Kentucky Derby. If a member fails to pay by the Kentucky Derby, the League Commissioner reserves the right to begin contacting individuals to replace those individual(s).</li>
        <li><strong>Section 1.5:</strong> Payment is to be sent through LeagueSafe.</li>
      </ul>
    `,
  },
  {
    id: "league-format",
    number: "2",
    title: "League Format",
    html: `
      <ul>
        <li><strong>Section 2.1:</strong> The composition of membership for the League is twenty four members.</li>
        <li><strong>Section 2.2:</strong> The League will be broken into two conferences, the AFC and the NFC. Each conference will have two divisions consisting of six teams each. The league format can be seen below in Figure 2.2.1.</li>
      </ul>
      <table class="simple">
        <thead><tr><th colspan="2">AFC</th><th colspan="2">NFC</th></tr><tr><th>Division 1</th><th>Division 2</th><th>Division 3</th><th>Division 4</th></tr></thead>
        <tbody>
          <tr><td>1st Place</td><td>3rd Place</td><td>2nd Place</td><td>4th Place</td></tr>
          <tr><td>5th Place</td><td>7th Place</td><td>6th Place</td><td>8th Place</td></tr>
          <tr><td>9th Place</td><td>11th Place</td><td>10th Place</td><td>12th Place</td></tr>
          <tr><td>13th Place</td><td>15th Place</td><td>14th Place</td><td>16th Place</td></tr>
          <tr><td>17th Place</td><td>19th Place</td><td>18th Place</td><td>20th Place</td></tr>
          <tr><td>21st Place</td><td>23rd Place</td><td>22nd Place</td><td>24th Place</td></tr>
        </tbody>
      </table>
      <p style="font-size:0.85rem;color:var(--text-soft);">Figure 2.2.1 &mdash; divisional placement by prior-season finish.</p>
    `,
  },
  {
    id: "ownership",
    number: "3",
    title: "Ownership",
    html: `
      <ul>
        <li><strong>Section 3.1:</strong> All formal votes in hearings, amendment attempts, and impeachment proceedings will be conducted through GroupMe using the poll feature. All active league members are expected to make their best effort to vote within 24 hours.</li>
        <li><strong>Section 3.2:</strong> Failure to set your best possible lineup each week, dropping players out of anger, frustration or resentment, and partaking in collusion of any sort may lead to expulsion from the league.</li>
        <li><strong>Section 3.3:</strong> The only time it is permissible to not start a player is if you are currently ahead of your opponent in points, and he has no remaining players for the week.</li>
        <li><strong>Section 3.4:</strong> A violation of this article can result in either a fine, not to exceed 1/2 of the entry fee for the year, or in severe or repetitive cases, immediate expulsion from the league. Any active member can report a violation to the Commissioner, who will determine the punishment.</li>
      </ul>
    `,
  },
  {
    id: "the-commissioner",
    number: "4",
    title: "The Commissioner",
    html: `
      <ul>
        <li><strong>Section 4.1:</strong> The Commissioner and League Relations member shall be elected by a majority vote. Their term shall be four NFL seasons long. The election shall take place during the draft lottery in the following years: 2023, 2027, etc. In the event that the Commissioner or League Relations member resigns or is impeached, an immediate election shall convene at the earliest possible time. The League Relations member of the Panel will be acting Commissioner, when necessary.</li>
        <li><strong>Section 4.2:</strong> The Commissioner is entrusted with the day-to-day decisions of the League. All questions of ambiguity shall be directed to him and his decisions are final. In matters in which the Commissioner is an involved party or is directly affected by the outcome, the League Relations member will resolve the dispute in question with a majority vote. The Commissioner is responsible for collecting the membership dues at the beginning of the season and distributing the funds at the conclusion of the season.</li>
        <li><strong>Section 4.3:</strong> The Commissioner shall be removed from office following Impeachment proceedings, which shall begin if 1/4th of the League deems necessary and reports so to the League Relations member, who will be the presiding officer in the impeachment trial. An impeachment is successful if more than 3/4ths of the league vote for removal.</li>
        <li><strong>Section 4.4:</strong> The League Relations member may act in place of the Commissioner at the direction of the Commissioner in cases of his absence.</li>
      </ul>
    `,
  },
  {
    id: "the-draft",
    number: "5",
    title: "The Draft",
    html: `
      <ul>
        <li><strong>Section 5.1:</strong> The draft shall take place the Tuesday after Labor Day weekend at 8:00 pm CST. Should the NFL season begin before Labor Day, the draft will be the Wednesday before Labor Day at 8:00 pm CST. The draft date may be revised with a unanimous vote for that conference.</li>
        <li><strong>Section 5.2:</strong> The AFC draft and the NFC draft will take place at the same time and date unless a vote is required to change a draft date or time. This is to avoid potential issues with breaking NFL news that could alter how someone drafts.</li>
        <li><strong>Section 5.3:</strong> The draft shall operate using the standard &ldquo;snake&rdquo; format. The draft shall last sixteen rounds, with each league member given 90 seconds for draft selections for the first six rounds, 60 seconds for the next six rounds, and 30 seconds for the final four rounds. At the end of the allotted time, if a selection has not been made, the highest ranked player in the league member's queue will be selected. If no queue exists, then the highest ranked player according to ESPN will be automatically drafted for the league member with no regard to position players already selected.</li>
      </ul>
    `,
  },
  {
    id: "draft-order",
    number: "6",
    title: "Draft Order",
    html: `
      <ul>
        <li><strong>Section 6.1:</strong> The draft order will be determined using The Kentucky Derby.</li>
        <li><strong>Section 6.2:</strong> League members in the AFC and NFC will be assigned a gate for each horse race.</li>
        <li><strong>Section 6.3:</strong> In the event that an individual's horse does not release the gate, then the individual will use the next available horse. In most cases, this will be gate 13.</li>
        <li><strong>Section 6.4:</strong> In the event that multiple horses do not release from their respective gates, then the individual whose horse was closest to gate 1 will use the next available gate.</li>
        <li><strong>Section 6.5:</strong> In the event that no other horses are available, that individual will automatically take 12th place.</li>
        <li><strong>Section 6.6:</strong> The league member whose horse finished first will be allowed to choose what position in the draft they would like. This process will be followed until every member has chosen a draft position.</li>
      </ul>
    `,
  },
  {
    id: "regular-season-schedule",
    number: "7",
    title: "Regular Season Schedule",
    html: `
      <ul>
        <li><strong>Section 7.1:</strong> The regular season will be 13 weeks. Teams 1-6 are in Division 1 and Teams 7-12 are in Division 2 of each conference; see Figure 7.1.1 for the full week-by-week matchup schedule.</li>
        <li><strong>Section 7.2:</strong> The week 12 matchup will be against the opponent from the opposite division in the same conference in the same standing. For example, both teams in first place of their division will play.</li>
        <li><strong>Section 7.3:</strong> The week 12 matchup will be counted as a division game regardless of whether they are in the same division or conference. This means every league member will play seven division games per season.</li>
      </ul>
      <p style="font-size:0.85rem;color:var(--text-soft);">Figure 7.1.1 (the full week-by-week matchup grid, weeks 1&ndash;13) is the one exhibit not reproduced here cell-for-cell &mdash; ask the commissioner for the original if you need to check a specific week's matchup.</p>
    `,
  },
  {
    id: "rivalry-week",
    number: "8",
    title: "Rivalry Week",
    html: `
      <ul>
        <li><strong>Section 8.2:</strong> Rivalry week will be the last week of the regular season. League members will have the same rival for the entirety of the league's history.</li>
        <li><strong>Section 8.3:</strong> Rivalry week games will be treated as a division game regardless of whether they are in the same division or conference. This means every league member will play seven division games per season.</li>
      </ul>
      <p style="font-size:0.85rem;color:var(--text-soft);">Rivals (Week ${RIVALRY_WEEK}), taken from the league's Game Log. Rivals can be in different conferences; cross-conference rivals still play each other, and the site scores those games from each team's own Week ${RIVALRY_WEEK} points.</p>
      ${RIVALRY_TABLE}
    `,
  },
  {
    id: "playoffs-schedule",
    number: "9",
    title: "Playoffs Schedule",
    html: `
      <ul>
        <li><strong>Section 9.1:</strong> The playoffs will be separated into two different brackets: a Winner's bracket and a Loser's bracket.</li>
        <li><strong>Section 9.2:</strong> The Winner's bracket will consist of six teams from each conference. The winners of each division will receive an automatic bye. The 5-12 seeds will comprise of the four teams from each conference with the best record. Tiebreakers can be seen in Article 10, Section 2.</li>
        <li><strong>Section 9.3:</strong> The Loser's bracket will consist of the six teams from each conference that are not in the Winner's bracket. Unlike the Winner's bracket, division placement will not be used to determine byes. The Loser's bracket will be seeded by record, and the two teams from each conference with the best record will receive a bye. Tiebreakers can be seen in Article 10, Section 2.</li>
      </ul>
      <p>The playoffs run weeks 14&ndash;17, with the Winner's bracket crowning 1st through 12th place and the Loser's bracket settling 13th through 24th. The full four-week bracket chart is one exhibit not reproduced cell-for-cell here &mdash;
      <a href="#playoffs" style="color:var(--garnet);font-weight:600;">see the live, up-to-date bracket on the Playoff Brackets tab</a>, which fills in automatically as the season plays out.</p>
    `,
  },
  {
    id: "tiebreakers",
    number: "10",
    title: "Tiebreakers",
    html: `
      <ul>
        <li><strong>Section 10.1:</strong> Tiebreakers for regular season and playoff games will be determined by the following order: most points scored by the starting quarterback, then most points scored by the starting kicker, then most points scored by the entire bench.</li>
        <li><strong>Section 10.2:</strong> Playoff seedings will be determined by the following order: Regular Season Record, Head to Head Record, Points Scored, Rivalry Win, Division Wins.</li>
        <li><strong>Section 10.3:</strong> Head to Head Record will not reset when comparing the Winner's bracket and Loser's bracket seedings in case of a 3+ team tie.</li>
      </ul>
    `,
  },
  {
    id: "money",
    number: "11",
    title: "Money",
    html: `
      <ul>
        <li><strong>Section 11.1:</strong> With current annual participation dues set at $50, there will be $1,150 in the pot. The prize money will be the following: 1st Place = $650, 2nd Place = $300, 3rd Place = $100, 4th Place = free entry the following season.</li>
        <li><strong>Section 11.2:</strong> The league will set aside $25 each season to ship the trophy to the new champion. If the trophy does not need shipped, the money will be put toward the World Cup competition prize pool.</li>
        <li><strong>Section 11.3:</strong> The Champion will be required to Venmo the League Commissioner for the cost of the plaque.</li>
      </ul>
    `,
  },
  {
    id: "world-cup-competition",
    number: "12",
    title: "World Cup Competition",
    html: `
      <ul>
        <li><strong>Section 12.1:</strong> Every year a $5 World Cup competition fee will be due. This incentivizes league members to remain in the league and to reward a successful and consistent three or four year stretch.</li>
        <li><strong>Section 12.2:</strong> League members must have been in the league for at least three of the four years in order to be eligible to win the World Cup competition.</li>
        <li><strong>Section 12.3:</strong> League members who join after the first two seasons will not be eligible to win the prize money.</li>
        <li><strong>Section 12.4:</strong> Over the course of four years, an estimated $480 will be accumulated in the World Cup competition prize pool. The payment will be the following: 1st Place = 75%, 2nd Place = 25%.</li>
      </ul>
    `,
  },
  {
    id: "world-cup-scoring-format",
    number: "13",
    title: "World Cup Scoring Format",
    html: `
      <ul>
        <li><strong>Section 13.1:</strong> Points will be awarded or deducted each year based on the season standings, per Figure 13.1.1.</li>
      </ul>
      <table class="simple">
        <thead><tr><th>Winner's Bracket Place</th><th>Points Awarded</th></tr></thead>
        <tbody>
          <tr><td>1st</td><td>10</td></tr>
          <tr><td>2nd</td><td>7</td></tr>
          <tr><td>3rd</td><td>5</td></tr>
          <tr><td>4th</td><td>3</td></tr>
          <tr><td>5th &ndash; 8th</td><td>2</td></tr>
          <tr><td>9th &ndash; 12th</td><td>1</td></tr>
        </tbody>
      </table>
      <table class="simple">
        <thead><tr><th>Loser's Bracket Place</th><th>Points Deducted</th></tr></thead>
        <tbody>
          <tr><td>13th &ndash; 16th</td><td>0</td></tr>
          <tr><td>17th &ndash; 20th</td><td>-1</td></tr>
          <tr><td>21st</td><td>-3</td></tr>
          <tr><td>22nd</td><td>-5</td></tr>
          <tr><td>23rd</td><td>-7</td></tr>
          <tr><td>24th</td><td>-10</td></tr>
        </tbody>
      </table>
      <ul>
        <li><strong>Section 13.2:</strong> League members will receive one additional bonus point for winning their division.</li>
        <li><strong>Section 13.3:</strong> League members will receive one additional bonus point for winning their rivalry game.</li>
        <li><strong>Section 13.4:</strong> Each week, one point will be awarded to the league member who scores the most points in weeks where every team plays. Each week, one point will be deducted from the league member who scores the fewest points in weeks where every team plays.</li>
        <li><strong>Section 13.5:</strong> The team in each conference who wins more games in the final playoff week will be awarded one additional point.</li>
      </ul>
    `,
  },
  {
    id: "survivor-pool",
    number: "14",
    title: "Survivor Pool",
    html: `
      <ul>
        <li><strong>Section 14.1:</strong> The survivor pool is an additional way to earn points toward the World Cup competition. Each week, league members will choose an NFL team they are confident will win.</li>
        <li><strong>Section 14.2:</strong> League members will submit their entry by 11:00 am CST on each Sunday of the NFL regular season. Failure to submit an entry by 11:00 am CST results in immediate disqualification from the survivor pool competition for that week.</li>
        <li><strong>Section 14.3:</strong> If the team the league member selected wins, then they will advance to the next week. If the team the league member selected loses or ties, then they are eliminated.</li>
        <li><strong>Section 14.4:</strong> League members can only select a team once per season.</li>
      </ul>
      <p style="font-size:0.85rem;color:var(--text-soft);">Entries are submitted right on the <a href="#survivor" style="color:var(--garnet);font-weight:600;">Survivor League tab</a> now, and stay hidden from other members until the Sunday noon CST deadline &mdash; the site enforces that automatically.</p>
    `,
  },
  {
    id: "survivor-pool-scoring-format",
    number: "15",
    title: "Survivor Pool Scoring Format",
    html: `
      <ul>
        <li><strong>Section 15.1:</strong> Points will be awarded each year based on the standings, per Figure 15.1.1.</li>
        <li><strong>Section 15.2:</strong> If two league members are eliminated in the same week, which alters the standings, they both will enter a sudden death format in the following weeks.</li>
      </ul>
      <table class="simple">
        <thead><tr><th>Place</th><th>Points Awarded</th></tr></thead>
        <tbody>
          <tr><td>1st</td><td>7</td></tr>
          <tr><td>2nd</td><td>5</td></tr>
          <tr><td>3rd</td><td>4</td></tr>
          <tr><td>4th</td><td>3</td></tr>
          <tr><td>5th</td><td>2</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: "relegation",
    number: "16",
    title: "Relegation",
    html: `
      <ul>
        <li><strong>Section 16.1:</strong> The league's final standings will determine the following season's divisions, using the same placement structure shown in Figure 2.2.1.</li>
        <li><strong>Section 16.2:</strong> If there are multiple new league members in the same season, a random number generator will be used to determine what team they replace. They will also take that individual's rivalry.</li>
        <li><strong>Section 16.3:</strong> AFC Division 1 teams are 1-6 seeds and AFC Division 2 teams are 7-12 seeds in their respective conference when determining the regular season schedule. NFC Division 1 teams are 1-6 seeds and NFC Division 2 teams are 7-12 seeds in their respective conference when determining the regular season schedule.</li>
      </ul>
    `,
  },
  {
    id: "champion",
    number: "17",
    title: "Champion",
    html: `
      <ul>
        <li><strong>Section 17.1:</strong> The Commissioner will handle ordering the plaque with the winner's name and year. The Commissioner will ship the plaque to the champion's home.</li>
        <li><strong>Section 17.2:</strong> The Commissioner will pay $10 less in order to compensate for purchasing the plaque for the trophy.</li>
        <li><strong>Section 17.3:</strong> It is the responsibility of the winning member to have the league trophy shipped to the new champion within two weeks of the Super Bowl. Failure to do so will result in a $10 fine for the following year.</li>
        <li><strong>Section 17.4:</strong> It is the responsibility of the winner to care for the wellbeing of the trophy. Any damages or replacement fees will be the responsibility of the winner. In the event that the winner does not return to the league the following year, the cost of damages or replacement fees will come from the collective pool of membership fees the following year.</li>
      </ul>
    `,
  },
  {
    id: "punishments",
    number: "18",
    title: "Punishments",
    html: `
      <ul>
        <li><strong>Section 18.1:</strong> The loser must wear what the winner wants them to. No questions asked, as long as public indecency is not in question.</li>
        <li><strong>Section 18.2:</strong> The attire will be reimbursed up to $35.</li>
        <li><strong>Section 18.3:</strong> The loser is allowed to wear tennis shoes.</li>
        <li><strong>Section 18.4:</strong> The cost for beer will be reimbursed $15.</li>
        <li><strong>Section 18.5:</strong> The winner will decide what beer the loser must drink during the beer mile.</li>
        <li><strong>Section 18.6:</strong> Each beer must be consumed at the start and then every quarter mile afterwards, for a total of four beers.</li>
        <li><strong>Section 18.7:</strong> Each beer must be consumed without walking.</li>
        <li><strong>Section 18.8:</strong> Each beer must be consumed out of the bottle or can it was purchased in, without the support of tools or by shotgunning.</li>
        <li><strong>Section 18.9:</strong> The beer mile must be live streamed on Instagram or documented through Instagram stories. The final time must be shared on your Instagram story.</li>
        <li><strong>Section 18.10:</strong> The beer mile can be run on either a track, a neighborhood, a trail, etc. However, it must be outdoors and not run on a treadmill.</li>
        <li><strong>Section 18.11:</strong> If the beer mile is not run on a track, then a GPS device must be shared to track distance.</li>
        <li><strong>Section 18.12:</strong> The loser must complete the beer mile in under 20 minutes, otherwise the loser will be required to run again. Time starts once the first beer is sipped.</li>
        <li><strong>Section 18.13:</strong> Failure to complete the beer mile prior to the loser's draft order selection will result in the league automatically skipping his selection and moving him to the last draft selection spot.</li>
        <li><strong>Section 18.14:</strong> Failure to complete the beer mile prior to the kickoff of each regular season Thursday night game means the loser will automatically forfeit that week's matchup and score zero points.</li>
      </ul>
    `,
  },
  {
    id: "trades",
    number: "19",
    title: "Trades",
    html: `
      <ul>
        <li><strong>Section 19.1:</strong> Members not involved in the trade, but within the same conference, can veto the trade with a 7/10ths vote.</li>
        <li><strong>Section 19.2:</strong> The trade deadline will be after the 10th week. The trade deadline may be revised before the season begins with a 3/4ths vote.</li>
      </ul>
    `,
  },
  {
    id: "league-settings",
    number: "20",
    title: "League Settings",
    html: `
      <ul><li><strong>Section 20.1:</strong> The league settings will be the following:</li></ul>
      <table class="simple">
        <tbody>
          <tr><td>Live Draft Pick Time</td><td>Rounds 1-6 = 90 Seconds &middot; Rounds 7-12 = 60 Seconds &middot; Rounds 13-16 = 30 Seconds</td></tr>
          <tr><td>Scoring Type</td><td>Head to Head PPR</td></tr>
          <tr><td>Fantasy Football Website</td><td>ESPN</td></tr>
          <tr><td>Draft Picks</td><td>16 Draft Picks</td></tr>
          <tr><td>Max Acquisitions Per Week</td><td>No Limit</td></tr>
          <tr><td>Max Trades</td><td>No Limit</td></tr>
          <tr><td>Veto Period</td><td>24 Hours</td></tr>
          <tr><td>Trade Deadline</td><td>Week 10</td></tr>
          <tr><td>Allow Draft Pick Trades</td><td>No</td></tr>
          <tr><td>Waiver Type</td><td>Auction</td></tr>
          <tr><td>Starting Waiver Money</td><td>$100</td></tr>
          <tr><td>Weekly Waivers</td><td>Tuesday, Wednesday, Thursday, Friday &amp; Saturday at 11:00 am CST</td></tr>
          <tr><td>Roster Positions</td><td>QB, RB, RB, WR, WR, FLEX, TE, K, D</td></tr>
          <tr><td>Fractional Points</td><td>Yes</td></tr>
          <tr><td>Negative Points</td><td>Yes</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: "scoring-settings",
    number: "21",
    title: "Scoring Settings",
    html: `
      <ul><li><strong>Section 21.1:</strong> The offensive &amp; kicking scoring settings will be the following:</li></ul>
      <table class="simple">
        <thead><tr><th colspan="2">Offensive</th></tr></thead>
        <tbody>
          <tr><td>Passing Yards</td><td>25 yards per point; 1 bonus point at 300 yards, 2 bonus points at 400</td></tr>
          <tr><td>Passing Touchdowns</td><td>4</td></tr>
          <tr><td>Interceptions</td><td>-2</td></tr>
          <tr><td>Rushing Yards</td><td>10 yards per point; 1 bonus point at 100 yards, 2 bonus points at 200</td></tr>
          <tr><td>Rushing Touchdowns</td><td>6</td></tr>
          <tr><td>Receptions</td><td>1 point per reception</td></tr>
          <tr><td>Reception Yards</td><td>10 yards per point; 1 bonus point at 100 yards, 2 bonus points at 200</td></tr>
          <tr><td>Reception Touchdowns</td><td>6</td></tr>
          <tr><td>Return Touchdowns</td><td>6</td></tr>
          <tr><td>2-Point Conversions</td><td>2</td></tr>
          <tr><td>Fumbles Lost</td><td>-2</td></tr>
          <tr><td>Offensive Fumble Return TD</td><td>6</td></tr>
        </tbody>
      </table>
      <table class="simple">
        <thead><tr><th colspan="2">Kicking</th></tr></thead>
        <tbody>
          <tr><td>Field Goals 0-19 Yards</td><td>3</td></tr>
          <tr><td>Field Goals 20-29 Yards</td><td>3</td></tr>
          <tr><td>Field Goals 30-39 Yards</td><td>3</td></tr>
          <tr><td>Field Goals 40-49 Yards</td><td>4</td></tr>
          <tr><td>Field Goals 50+ Yards</td><td>5</td></tr>
          <tr><td>Missed Field Goals / PAT</td><td>-1</td></tr>
          <tr><td>Point After Attempt Made</td><td>1</td></tr>
        </tbody>
      </table>
      <ul><li><strong>Section 21.2:</strong> The defensive scoring settings will be the following:</li></ul>
      <table class="simple">
        <thead><tr><th colspan="2">Defense</th></tr></thead>
        <tbody>
          <tr><td>Sack</td><td>1</td></tr>
          <tr><td>Interception</td><td>2</td></tr>
          <tr><td>Fumble Recovery</td><td>2</td></tr>
          <tr><td>Touchdown</td><td>6</td></tr>
          <tr><td>Safety</td><td>2</td></tr>
          <tr><td>Blocked Kick</td><td>2</td></tr>
          <tr><td>Kickoff &amp; Punt Return Touchdowns</td><td>6</td></tr>
          <tr><td>Points Allowed: 0</td><td>10</td></tr>
          <tr><td>Points Allowed: 1-6</td><td>7</td></tr>
          <tr><td>Points Allowed: 7-13</td><td>4</td></tr>
          <tr><td>Points Allowed: 14-21</td><td>1</td></tr>
          <tr><td>Points Allowed: 22-27</td><td>0</td></tr>
          <tr><td>Points Allowed: 28-34</td><td>-1</td></tr>
          <tr><td>Points Allowed: 35+</td><td>-4</td></tr>
        </tbody>
      </table>
    `,
  },
  {
    id: "early-season-cancellation",
    number: "22",
    title: "Covid-19 — Early Season Cancellation",
    html: `
      <ul>
        <li><strong>Section 22.1:</strong> If the season ends before the start of the playoffs (week 13), the season is a wash.</li>
        <li><strong>Section 22.2:</strong> If the season is a wash, no prize money will be distributed and that year's dues will carry over to the following season.</li>
        <li><strong>Section 22.3:</strong> If the season is a wash, relegation will not take place for the following season.</li>
        <li><strong>Section 22.4:</strong> If the season is a wash, the draft order for the following season will be determined by that season's final standings rather than the Kentucky Derby. Final standings will be determined by: Regular Season Record, Head to Head Record, Points Scored, Rivalry Wins, Division Wins.</li>
      </ul>
    `,
  },
  {
    id: "late-season-cancellation",
    number: "23",
    title: "Covid-19 — Late Season Cancellation",
    html: `
      <ul>
        <li><strong>Section 23.1:</strong> If the season reaches the conclusion of week 13, the season will not be washed.</li>
        <li><strong>Section 23.2:</strong> If the season is cancelled between the conclusion of week 13 and the conclusion of week 16, the final standings will be determined by playoff performance up to that week. For example, if the season is cancelled between weeks 14 and 15, the highest-ranked team in the Winner's bracket that has not lost is the season winner. All 24 final standing positions are determined using this method, with tiebreakers per Article 10 Section 10.2.</li>
      </ul>
    `,
  },
  {
    id: "covid-19-management",
    number: "24",
    title: "Covid-19 Management",
    html: `
      <ul>
        <li><strong>Section 24.1:</strong> League owners have the ability to prioritize a player's points if they believe a player will be affected by Covid-19. To prioritize a player's points, the League Owner needs to text the League Commissioner prior to the start of that player's game (or the backup's game) with notice of who's points they'd like to prioritize.</li>
        <li><strong>Section 24.2:</strong> There will be a Sunday auction at 11:00 am CST, giving owners the opportunity to pick up last-minute players to ensure they have a backup in a position. The League Owner is responsible for notifying the League Commissioner what player's points they'd like to prioritize once the auction concludes and before either player's first game.</li>
        <li><strong>Section 24.3:</strong> If the League Owner does not win the auction to acquire a backup, they will not receive points for that position if the player in their starting lineup is unable to play.</li>
        <li><strong>Section 24.4:</strong> If a game is cancelled after the 11:00 am CST auction but before the start of the 12:00 pm CST slate, it is the owner's responsibility to adjust their lineup accordingly or have a backup available to prioritize points.</li>
        <li><strong>Section 24.5:</strong> See the original rulebook for the full worked examples of how backup prioritization plays out in practice.</li>
      </ul>
    `,
  },
  {
    id: "change-log",
    number: "",
    title: "Change Log",
    html: `
      <table class="simple">
        <thead><tr><th>Date</th><th>Change</th></tr></thead>
        <tbody>
          <tr><td>May 1st, 2020</td><td>Constitution moved to Keynote presentation.</td></tr>
          <tr><td>August 5th, 2020</td><td>Articles 22, 23 and 24 have been added.</td></tr>
          <tr><td>August 29th, 2021</td><td>Revised the regular season schedule to 13 weeks. Revised the order of tiebreakers in Section 10.2. Added information about the revised punishment guidelines in Article 18. Revised the trade deadline to week 10 due to the extended regular season.</td></tr>
          <tr><td>September 2nd, 2022</td><td>Revised Article 7.2 and 7.3 to reflect the new week 12 regular season matchup.</td></tr>
          <tr><td>December 7th, 2022</td><td>Added Section 10.3 to clarify tiebreakers.</td></tr>
          <tr><td>December 9th, 2026</td><td>Revised Section 9.3 so the Loser's bracket is seeded by record instead of division placement.</td></tr>
        </tbody>
      </table>
    `,
  },
];
