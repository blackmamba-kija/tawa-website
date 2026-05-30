export interface NewsItem {
  id: string;
  category: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  image: string;
  author?: string;
}

export const newsData: NewsItem[] = [
  {
    id: "anti-poaching-2026",
    category: "Conservation",
    title: "KAIMU KAMISHNA WA UHIFADHI TAWA AFUNGUA KIKAO KAZI CHA MAANDALIZI YA BAJETI YA TAWA",
    excerpt: "Kaimu Kamishna wa Uhifadhi wa Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mlage Yussuf Kabange amefungua rasmi kikao kazi cha maandalizi ya bajeti ya TAWA kwa mwaka wa fedha 2026/2027",
    content: `
      <p>Kaimu Kamishna wa Uhifadhi wa Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mlage Yussuf Kabange amefungua rasmi kikao kazi cha maandalizi ya bajeti ya TAWA kwa mwaka wa fedha 2026/2027.</p>
      <p>Kikao hicho kijumuisha wataalam mbalimbali kutoka idara tofauti za Mamlaka hiyo kwa lengo la kuweka mikakati madhubuti ya kibajeti itakayowezesha utekelezaji wa majukumu ya uhifadhi na usimamizi wa rasilimali za wanyamapori nchini.</p>
      <p>Kamishna Kabange amesisitiza umuhimu wa kupanga bajeti yenye tija na inayolenga matokeo chanya katika kuongeza mapato ya Taifa kupitia utalii wa picha na uwindaji wa kitalii, huku akihakikisha ulinzi kamili wa mazingira na wanyamapori.</p>
    `,
    date: "Feb 28, 2026",
    image: "/images/news/news1.jpeg",
    author: "TAWA Communications"
  },
  {
    id: "selous-tourism-record",
    category: "Tourism",
    title: "Record Number of International Visitors to Selous Game Reserve",
    excerpt: "2025 saw a 35% increase in tourism, highlighting Tanzania's growing appeal as a safari destination.",
    content: `
      <p>The Selous Game Reserve has recorded its highest number of international visitors in a single calendar year, with data from 2025 showing a steady 35% increase compared to previous years.</p>
      <p>This growth is attributed to improved infrastructure within the reserve, including the rehabilitation of airstrips and major access roads, as well as intensified international marketing campaigns under the "Tanzania: The Royal Tour" initiative.</p>
      <p>TAWA officials have stated that the increase in tourism revenue will be directly reinvested into community development projects in the villages surrounding the reserve, focusing on health, education, and water supply.</p>
    `,
    date: "Machi 13, 2026",
    image: "/images/news/news3.jfif",
    author: "Tourism Department"
  },
  {
    id: "world-wildlife-day",
    category: "Events",
    title: "Mwenyekiti wa Bodi ya Wakurugenzi ya Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mej.Jen (Mst) Hamis Semfuko amewavisha vyeo vya kijeshi Makamishna wa Uhifadhi (13) katika hafla ya Kijeshi iliyofanyika Februari 21, 2026, katika Ofisi za TAWA Makao Makuu, Mkoani Morogoro.",
    excerpt: "Join us for a week of educational programs, guided walks, and conservation workshops.",
    content: `
      <p>TAWA is proud to announce a week-long series of events starting today at the Ikorongo and Grumeti Game Reserves in celebration of World Wildlife Day.</p>
      <p>The theme for this year's celebration is "Connecting People and Planet: Exploring Digital Innovation in Wildlife Conservation." The events will feature live demonstrations of TAWA's new drone surveillance technology, which has significantly reduced illegal poaching metrics over the last quarter.</p>
      <p>Local primary and secondary school students from neighboring villages have been invited to participate in guided wilderness walks led by experienced TAWA rangers, aiming to foster a spirit of conservation among the younger generation.</p>
    `,
    date: "Mar 3, 2026",
    image: "/images/news/news2.jpeg",
    author: "Education & Outreach"
  }
];
