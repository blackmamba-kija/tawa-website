export interface AnnouncementItem {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    priority: "high" | "medium" | "low";
    category: string;
    isNew: boolean;
    image: string;
    author: string;
}

export const announcementsData: AnnouncementItem[] = [
    {
        id: "budget-session-2026",
        title: "Kaimu Kamishna wa Uhifadhi TAWA Afungua Kikao Kazi cha Maandalizi ya Bajeti ya TAWA",
        excerpt: "Kaimu Kamishna wa Uhifadhi wa Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mlage Yussuf Kabange amefungua rasmi kikao kazi cha maandalizi ya bajeti ya TAWA kwa mwaka wa fedha 2026/2027. Kikao kijumuisha wataalam mbalimbali kutoka idara tofauti za Mamlaka hiyo.",
        content: `
            <p>Kaimu Kamishna wa Uhifadhi wa Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mlage Yussuf Kabange amefungua rasmi kikao kazi cha maandalizi ya bajeti ya TAWA kwa mwaka wa fedha 2026/2027.</p>
            <p>Kikao hicho kijumuisha wataalam mbalimbali kutoka idara tofauti za Mamlaka hiyo kwa lengo la kuweka mikakati madhubuti ya kibajeti itakayowezesha utekelezaji wa majukumu ya uhifadhi na usimamizi wa rasilimali za wanyamapori nchini.</p>
            <p>Kamishna Kabange amesisitiza umuhimu wa kupanga bajeti yenye tija na inayolenga matokeo chanya katika kuongeza mapato ya Taifa kupitia utalii wa picha na uwindaji wa kitalii, huku akihakikisha ulinzi kamili wa mazingira na wanyamapori.</p>
            <h3>Malengo Makuu ya Kikao</h3>
            <ul>
                <li>Kupanga na kupitia vipaumbele vya bajeti kwa mwaka 2026/2027</li>
                <li>Kuimarisha mikakati ya ukusanyaji mapato</li>
                <li>Kuboresha huduma za utalii wa picha na uwindaji wa kitalii</li>
                <li>Kuendeleza programu za uhifadhi wa wanyamapori</li>
                <li>Kuboresha miundombinu katika maeneo ya hifadhi</li>
            </ul>
            <p>Kikao hiki ni hatua muhimu katika kuhakikisha TAWA inaendelea kutimiza majukumu yake ya kulinda na kusimamia rasilimali za wanyamapori nchini Tanzania kwa ufanisi na uwajibikaji.</p>
        `,
        date: "March 18, 2026",
        priority: "high",
        category: "Official",
        isNew: true,
        image: "/images/news/news1.jpeg",
        author: "TAWA Communications Office",
    },
    {
        id: "officer-commissioning",
        title: "Mwenyekiti wa Bodi ya Wakurugenzi ya TAWA Amevisha Vyeo vya Kijeshi Makamishna wa Uhifadhi",
        excerpt: "Mwenyekiti wa Bodi ya Wakurugenzi ya Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mej.Jen (Mst) Hamis Semfuko amewavisha vyeo vya kijeshi Makamishna wa Uhifadhi (13) katika hafla ya Kijeshi iliyofanyika Februari 21, 2026, katika Ofisi za TAWA Makao Makuu, Mkoani Morogoro.",
        content: `
            <p>Mwenyekiti wa Bodi ya Wakurugenzi ya Mamlaka ya Usimamizi wa Wanyamapori Tanzania (TAWA), Mej.Jen (Mst) Hamis Semfuko amewavisha vyeo vya kijeshi Makamishna wa Uhifadhi (13) katika hafla ya Kijeshi iliyofanyika Februari 21, 2026, katika Ofisi za TAWA Makao Makuu, Mkoani Morogoro.</p>
            <p>Hafla hii ya kihistoria ilionyesha dhamira ya TAWA katika kuimarisha uongozi na utawala bora ndani ya Mamlaka, huku ikisisitiza umuhimu wa nidhamu na weledi katika utekelezaji wa majukumu ya uhifadhi wa wanyamapori.</p>
            <h3>Makamishna Waliovishwa Vyeo</h3>
            <p>Jumla ya Makamishna wa Uhifadhi 13 walivishwa vyeo vya kijeshi katika hafla hiyo. Vyeo hivi vinaakisi juhudi za TAWA katika kutambua na kuthamini huduma bora za wafanyakazi wake katika sekta ya uhifadhi wa wanyamapori.</p>
            <h3>Hotuba ya Mwenyekiti</h3>
            <p>Katika hotuba yake, Mwenyekiti Semfuko aliwapongeza Makamishna wapya na kuwasisitiza kuendelea na kazi nzuri ya kulinda na kusimamia rasilimali za wanyamapori nchini Tanzania.</p>
            <p>Aidha, aliwataka kuzingatia maadili ya kazi, uwajibikaji, na kuwa mstari wa mbele katika mapambano dhidi ya ujangili na uhalifu wa mazingira.</p>
        `,
        date: "March 3, 2026",
        priority: "high",
        category: "Official",
        isNew: true,
        image: "/images/news/news2.jpeg",
        author: "TAWA Public Relations",
    },
    {
        id: "ranger-recruitment",
        title: "Call for Applications: Wildlife Ranger Recruitment 2026",
        excerpt: "TAWA invites qualified Tanzanian citizens to apply for the Wildlife Ranger Recruitment Program 2026. Applicants must be Tanzanian nationals aged between 18-30. The application deadline is April 15, 2026.",
        content: `
            <p>The Tanzania Wildlife Management Authority (TAWA) is pleased to announce the opening of applications for the <strong>Wildlife Ranger Recruitment Program 2026</strong>. This program seeks to recruit motivated, physically fit, and dedicated Tanzanian nationals to join TAWA's elite ranger force in safeguarding the nation's wildlife heritage.</p>
            <h3>Eligibility Requirements</h3>
            <ul>
                <li>Must be a Tanzanian national with valid identification</li>
                <li>Age between 18-30 years at the time of application</li>
                <li>Minimum of secondary school education (Form IV certificate)</li>
                <li>Physically fit and capable of withstanding rigorous training</li>
                <li>No criminal record</li>
                <li>Willingness to serve in any TAWA-managed area across Tanzania</li>
            </ul>
            <h3>Application Process</h3>
            <p>Interested candidates should submit their applications to the nearest District Commissioner's office or directly to TAWA Headquarters in Morogoro. Applications must include a cover letter, copies of academic certificates, birth certificate, and a valid national ID.</p>
            <h3>Important Dates</h3>
            <ul>
                <li><strong>Application Opening:</strong> February 28, 2026</li>
                <li><strong>Application Deadline:</strong> April 15, 2026</li>
                <li><strong>Physical Fitness Test:</strong> May 2026 (exact dates to be communicated)</li>
                <li><strong>Training Commencement:</strong> July 2026</li>
            </ul>
            <p>For further inquiries, contact the TAWA Human Resources Department at <strong>recruitment@tawa.go.tz</strong> or call +255 23 260 3131.</p>
        `,
        date: "February 28, 2026",
        priority: "high",
        category: "Recruitment",
        isNew: false,
        image: "/images/news/news3.jfif",
        author: "TAWA Human Resources",
    },
    {
        id: "hunting-season-update",
        title: "Updated Hunting Tourism Regulations for 2026 Season",
        excerpt: "TAWA has released updated regulations and guidelines for the 2026 hunting tourism season. All registered hunting operators are required to review and comply with the new provisions.",
        content: `
            <p>The Tanzania Wildlife Management Authority (TAWA) has released updated regulations and comprehensive guidelines governing hunting tourism operations for the 2026 season. All registered hunting operators, tour companies, and professional hunters are required to thoroughly review and comply with these new provisions.</p>
            <h3>Key Changes in 2026 Regulations</h3>
            <ul>
                <li><strong>Quota Adjustments:</strong> Revised hunting quotas based on the latest wildlife census data to ensure sustainable utilization</li>
                <li><strong>Concession Fees:</strong> Updated fee structures for hunting concessions across all game reserves</li>
                <li><strong>Reporting Requirements:</strong> Enhanced digital reporting system for real-time harvest data submission</li>
                <li><strong>Conservation Levy:</strong> Introduction of a mandatory 5% conservation levy on all hunting fees</li>
                <li><strong>Community Benefit Sharing:</strong> Increased community benefit-sharing percentage from 20% to 25%</li>
            </ul>
            <h3>Compliance Requirements</h3>
            <p>All hunting operators must renew their licenses and submit updated operational plans by <strong>March 31, 2026</strong>. Failure to comply with the new regulations will result in suspension of hunting permits.</p>
            <p>Copies of the full regulations document are available at TAWA Headquarters in Morogoro and can also be downloaded from the official TAWA website.</p>
        `,
        date: "February 20, 2026",
        priority: "medium",
        category: "Regulations",
        isNew: false,
        image: "/images/destinations/selous/main.jpg",
        author: "TAWA Hunting Tourism Department",
    },
    {
        id: "tender-notice",
        title: "Tender Notice: Construction of Ranger Outposts in Selous Ecosystem",
        excerpt: "TAWA invites eligible contractors to submit bids for the construction of 8 new ranger outposts within the Selous Game Reserve. Tender documents available at TAWA headquarters, Morogoro.",
        content: `
            <p>The Tanzania Wildlife Management Authority (TAWA) invites sealed bids from eligible and qualified construction firms for the <strong>construction of eight (8) new ranger outposts</strong> within the Selous Game Reserve ecosystem.</p>
            <h3>Project Scope</h3>
            <p>The project involves the design and construction of modern ranger outposts equipped with:</p>
            <ul>
                <li>Accommodation quarters for up to 12 rangers per outpost</li>
                <li>Communication towers and radio equipment rooms</li>
                <li>Solar power systems and water harvesting infrastructure</li>
                <li>Vehicle maintenance bays and secure storage facilities</li>
                <li>First aid and emergency medical stations</li>
            </ul>
            <h3>Eligibility Criteria</h3>
            <ul>
                <li>Registered construction company with valid TRA clearance certificate</li>
                <li>Minimum 5 years of experience in civil construction projects</li>
                <li>Previous experience in remote area construction preferred</li>
                <li>Valid OSHA compliance certification</li>
            </ul>
            <h3>Tender Submission</h3>
            <p>Tender documents are available at <strong>TAWA Headquarters, Morogoro</strong> upon payment of a non-refundable fee of TZS 100,000. The submission deadline is <strong>March 30, 2026, at 14:00 EAT</strong>.</p>
            <p>For inquiries, contact the TAWA Procurement Unit at <strong>procurement@tawa.go.tz</strong>.</p>
        `,
        date: "February 15, 2026",
        priority: "medium",
        category: "Tenders",
        isNew: false,
        image: "/images/destinations/rungwa/main.jpg",
        author: "TAWA Procurement Unit",
    },
    {
        id: "community-meeting",
        title: "Public Notice: Community Consultation Sessions for Buffer Zone Management",
        excerpt: "TAWA will be conducting community consultation sessions in villages bordering Rungwa, Kizigo, and Muhesi Game Reserves during the month of March 2026.",
        content: `
            <p>The Tanzania Wildlife Management Authority (TAWA) hereby notifies the public, particularly residents of villages bordering the <strong>Rungwa, Kizigo, and Muhesi Game Reserves</strong>, about upcoming community consultation sessions scheduled for March 2026.</p>
            <h3>Purpose of Consultations</h3>
            <p>These consultations aim to:</p>
            <ul>
                <li>Discuss the implementation of the new Buffer Zone Management Plan 2026-2030</li>
                <li>Address human-wildlife conflict mitigation strategies</li>
                <li>Present the updated community benefit-sharing framework</li>
                <li>Receive community feedback and concerns regarding conservation activities</li>
                <li>Introduce new crop protection initiatives and compensation procedures</li>
            </ul>
            <h3>Schedule</h3>
            <ul>
                <li><strong>Week 1 (March 3-7):</strong> Villages bordering Rungwa Game Reserve</li>
                <li><strong>Week 2 (March 10-14):</strong> Villages bordering Kizigo Game Reserve</li>
                <li><strong>Week 3 (March 17-21):</strong> Villages bordering Muhesi Game Reserve</li>
            </ul>
            <p>All village leaders and community members are encouraged to attend. Meetings will begin at 10:00 AM at the respective village council offices.</p>
        `,
        date: "February 10, 2026",
        priority: "low",
        category: "Public Notice",
        isNew: false,
        image: "/images/destinations/maswa/main.jpg",
        author: "TAWA Community Relations",
    },
    {
        id: "training-program",
        title: "Professional Development: Conservation Management Training Program",
        excerpt: "Applications are now open for TAWA's advanced Conservation Management Training Program in collaboration with the University of Dar es Salaam. The program begins in September 2026.",
        content: `
            <p>TAWA, in collaboration with the <strong>University of Dar es Salaam (UDSM)</strong>, is pleased to announce the opening of applications for the <strong>Advanced Conservation Management Training Program</strong>. This specialized program is designed to equip current and aspiring conservation professionals with cutting-edge knowledge and skills.</p>
            <h3>Program Highlights</h3>
            <ul>
                <li><strong>Duration:</strong> 12 months (September 2026 - August 2027)</li>
                <li><strong>Mode:</strong> Blended learning (60% fieldwork, 40% classroom)</li>
                <li><strong>Certification:</strong> Postgraduate Diploma in Conservation Management</li>
                <li><strong>Fieldwork Locations:</strong> Selous, Rungwa, and Moyowosi Game Reserves</li>
            </ul>
            <h3>Curriculum</h3>
            <ul>
                <li>Wildlife Ecology and Population Dynamics</li>
                <li>GIS and Remote Sensing for Conservation</li>
                <li>Law Enforcement and Anti-Poaching Strategy</li>
                <li>Community-Based Natural Resource Management</li>
                <li>Climate Change Adaptation in Wildlife Areas</li>
                <li>Tourism Management and Sustainable Development</li>
            </ul>
            <h3>How to Apply</h3>
            <p>Applications should be submitted online through the UDSM admissions portal or in person at TAWA Headquarters. The application deadline is <strong>June 30, 2026</strong>.</p>
            <p>Scholarships are available for outstanding candidates. Contact <strong>training@tawa.go.tz</strong> for more information.</p>
        `,
        date: "January 25, 2026",
        priority: "low",
        category: "Training",
        isNew: false,
        image: "/images/destinations/kigosi/main.jpg",
        author: "TAWA Training Department",
    },
    {
        id: "road-closure",
        title: "Temporary Road Closure: Selous Northern Access Route",
        excerpt: "Due to ongoing infrastructure improvements, the northern access route to Selous Game Reserve via Kisaki will be closed from March 1-15, 2026. Alternative routes are available.",
        content: `
            <p>TAWA wishes to inform the public, tour operators, and all stakeholders that the <strong>northern access route to Selous Game Reserve via Kisaki</strong> will be temporarily closed for essential infrastructure improvement works.</p>
            <h3>Closure Details</h3>
            <ul>
                <li><strong>Closure Period:</strong> March 1 - March 15, 2026</li>
                <li><strong>Affected Route:</strong> Kisaki - Selous North Gate (approximately 45km)</li>
                <li><strong>Reason:</strong> Major bridge rehabilitation and road grading works</li>
            </ul>
            <h3>Alternative Access Routes</h3>
            <p>During the closure period, the following alternative routes are available:</p>
            <ul>
                <li><strong>Southern Route:</strong> Via Mloka Gate (from Dar es Salaam via Kibiti)</li>
                <li><strong>Western Route:</strong> Via Matambwe Gate (from Ifakara)</li>
                <li><strong>Air Access:</strong> All airstrips within the reserve remain operational</li>
            </ul>
            <h3>Contact Information</h3>
            <p>For real-time road condition updates, contact the TAWA Operations Center at <strong>+255 23 260 3131</strong> or email <strong>operations@tawa.go.tz</strong>.</p>
            <p>We apologize for any inconvenience caused and assure all visitors that these improvements will significantly enhance the travel experience to the reserve.</p>
        `,
        date: "January 18, 2026",
        priority: "medium",
        category: "Operations",
        isNew: false,
        image: "/images/destinations/moyowosi/main.jpg",
        author: "TAWA Operations Department",
    },
];
