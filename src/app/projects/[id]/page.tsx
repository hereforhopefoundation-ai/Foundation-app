"use client";
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { ArrowLeft, Calendar, MapPin, CheckCircle2, TreeDeciduous, Sprout, Recycle, Users, DollarSign, Clock, FileText, TrendingUp, AlertCircle, Quote, Target } from 'lucide-react';

const projectsData = {
  'climate-justice-prison': {
    title: 'Advancing Climate Justice',
    category: 'Climate Justice',
    icon: Users,
    image: 'https://lh3.googleusercontent.com/d/1gqz08NTCEfByjkTbG-19bbFaDCNcf5Rz',
    gallery: [
      'https://lh3.googleusercontent.com/d/1gqz08NTCEfByjkTbG-19bbFaDCNcf5Rz',
      'https://lh3.googleusercontent.com/d/1do9OuPUiSR4IsbvLQtVIMG8u7paQP0yS',
      'https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA',
      'https://lh3.googleusercontent.com/d/1E-dgr7FjMuBcuXBMZb5daQv88esKnFqW'
    ],
    description: 'A pioneering initiative delivering agroforestry training and green job placement for incarcerated populations, launching later this year.',
    status: 'Upcoming',
    fullContent: `
      Advancing Climate Justice is a transformative initiative scheduled to launch in 2026. It integrates environmental restoration with social reintegration by working within correctional facilities.

      The project will deliver agroforestry training, formal certification, and green job placement for incarcerated populations in Rwamagana, Nyagatare, and Kirehe. By restoring degraded land and planting thousands of trees, we aim to address the nutrition gap while building a skilled labor force for Rwanda's green economy.
    `,
    location: 'Rwamagana, Nyagatare, Kirehe',
    date: 'Launching 2026',
    milestones: [
      'Project launch and community mobilization (2026)',
      'Establishment of tree nurseries in correctional facilities',
      'Agroforestry training curriculum development',
      'Partnership formalization with RCS',
      'Green job placement framework setup'
    ]
  },
  'tree-planting': {
    title: 'Massive Tree Planting',
    category: 'Reforestation',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA',
    gallery: [
      'https://lh3.googleusercontent.com/d/1FcHCw-WrIJkPm-lhUfEfnomstrjjEOvA',
      'https://lh3.googleusercontent.com/d/1E-dgr7FjMuBcuXBMZb5daQv88esKnFqW',
      'https://lh3.googleusercontent.com/d/1QL7ZMwtfxz5G2Pr0jGu3Hlsb_5ATRzZd',
      'https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb'
    ],
    description: "Our flagship reforestation initiative aims to restore the ecological balance of Rwanda's Eastern Province. By planting a mix of native and agro-forestry trees, we are not only sequestering carbon but also providing sustainable resources for local communities.",
    status: 'Active',
    fullContent: `
      The Eastern Province of Rwanda has historically faced severe land degradation and deforestation. Our Massive Tree Planting project is a direct response to this challenge. 
      
      Since 2024, we have mobilized thousands of community members and volunteers to plant over 139,800 trees. Our approach focuses on:
      - Native species restoration to bring back local biodiversity.
      - Agro-forestry integration to help farmers improve soil fertility.
      - Long-term monitoring to ensure high survival rates of the saplings.
    `,
    location: 'Kayonza, Bugesera, Gatsibo',
    date: 'Ongoing since 2024',
    milestones: [
      '27,000 trees planted in the first year (2024)',
      'Expansion to Bugesera and Gatsibo in 2025',
      '112,800 trees planted in a single 6-month period',
      'Partnership with German Cooperation for agro-forestry'
    ]
  },
  'climate-smart-agri': {
    title: 'Climate Smart Agriculture',
    category: 'Food Security',
    icon: Sprout,
    image: 'https://lh3.googleusercontent.com/d/1f3GrmxDPO6cihQUu_vr9aUEDq3JA1tM_',
    gallery: [
      'https://lh3.googleusercontent.com/d/1f3GrmxDPO6cihQUu_vr9aUEDq3JA1tM_',
      'https://lh3.googleusercontent.com/d/1MMn4ctopemOKzaXt9L-_VpaYQ0RKm-q6',
      'https://lh3.googleusercontent.com/d/1eO0CpfE5590NAr2Fdzdp-WldXVK4kHaN'
    ],
    description: 'Empowering smallholder farmers in Kayonza and Rwamagana with resilient techniques to ensure food security in the face of changing weather patterns.',
    status: 'Active',
    fullContent: `
      In 2025, the Here For Hope Foundation collaborated with German Cooperation to enhance climate resilience and agricultural productivity in vulnerable communities in Kayonza and Rwamagana, Rwanda. The initiatives included climate education, farming supplies, and monitoring, resulting in improved crop yields and food security.
      
      The foundation introduced a dual initiative that merges climate education with agricultural assistance. This program focused on 20 at-risk families, equipping them with resources and insights to adapt to climate change and enhance their livelihoods. Farmers in these regions face severe challenges due to climate change, including extended droughts, erratic weather, and rising pest populations.
      
      Immediate climate action is crucial to provide them with the necessary tools, knowledge, and resilience. Investing in climate-smart agriculture and sustainable practices empowers these communities to secure their futures and develop a more robust food system for everyone.
    `,
    location: 'Kayonza & Rwamagana Districts',
    date: 'Ongoing since 2024',
    milestones: [
      'Community Climate Education workshops (Feb 2024)',
      'Distribution of seeds and fertilizers to 20 families',
      '100% yield increase in maize harvests',
      'Vegetable gardens established as income sources',
      'Impact monitoring collaboration with 10 farmers'
    ],
    impactReport: {
      summary: "The project successfully enhanced climate resilience for 20 at-risk families through a combination of education and material support, resulting in significant yield improvements and improved food security.",
      achievements: [
        { area: 'Education', detail: 'Climate adaptation workshops empowering farmers with sustainable techniques.' },
        { area: 'Material Support', detail: 'Distribution of maize seeds, fertilizers, and vegetable crops to 20 vulnerable families.' },
        { area: 'Yield', detail: 'Farmers who received 1 kg of maize seeds harvested 2-3 sacks (100% yield increase).' },
        { area: 'Livelihood', detail: 'Vegetable gardens became a reliable source of food and income, enabling families to pay school fees.' }
      ],
      findings: {
        positive: [
          'Significant yield increases (100% for maize).',
          'Improved household income allowing for school fee payments.',
          'Successful integration of climate education with practical agricultural assistance.'
        ],
        negative: [
          'Persistent challenges with extended droughts and erratic weather.',
          'Rising pest populations affecting crop health.',
          'General economic difficulties within the vulnerable communities.'
        ]
      }
    }
  },
  'empowerment': {
    title: 'Youth & Women Empowerment',
    category: 'Social Impact',
    icon: Users,
    image: 'https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb',
    gallery: [
      'https://lh3.googleusercontent.com/d/1plx9ElbLMo8ES4XNh3-xWmTOz8pJYJEb',
      'https://lh3.googleusercontent.com/d/1o0V6JEZT-OCctqmLn0r9mKTrK0YDS5Hn',
      'https://lh3.googleusercontent.com/d/1fPMjMt5SZgX4VE0gW7LMx4DZs1un8LZt'
    ],
    description: 'Creating green jobs and supporting agro-preneurs in Gatsibo and Kayonza through training and financial support for small businesses.',
    status: 'Active',
    fullContent: `
      Youth and women are the backbone of Rwanda's future. Our empowerment program focuses on providing them with the skills and resources to lead the green transition, specifically targeting the Gatsibo and Kayonza districts.
      
      Through our "Climate Champions" initiative, we plan to train at least 300 young leaders by 2029 who will advocate for climate action in their own communities. As of now, 20 youth have already been reached and trained. We also provide seed funding for women-led agro-businesses.
    `,
    location: 'Gatsibo and Kayonza',
    date: 'Ongoing until 2029',
    milestones: [
      '300 Target Climate Champions by 2029',
      '20 Youth reached and trained currently',
      'Support for 5 small agro-businesses',
      'Formation of 10 school Eco-Clubs'
    ]
  },
  'eucalyptus-livelihoods': {
    title: 'Green East DEL Project',
    category: 'Climate-Smart Forestry',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1J_5nogAg18b205uHTwIXMybs5_dPIHEk',
    gallery: [
      'https://lh3.googleusercontent.com/d/1J_5nogAg18b205uHTwIXMybs5_dPIHEk',
      'https://lh3.googleusercontent.com/d/1M21siy3zY_ZXs6HITbJcojkaypJ8UoJm',
      'https://lh3.googleusercontent.com/d/1oJfsVB5wgJetML4epA1o27t2_yfFqfCn',
      'https://lh3.googleusercontent.com/d/1o0V6JEZT-OCctqmLn0r9mKTrK0YDS5Hn',
      'https://lh3.googleusercontent.com/d/1fPMjMt5SZgX4VE0gW7LMx4DZs1un8LZt',
      'https://lh3.googleusercontent.com/d/1NfbP_EHtPVBdmtYWKf1erjhDsLK8PyIC'
    ],
    description: 'The Green East DEL (Development through Eucalyptus and Livelihoods) project is a comprehensive climate-smart forestry initiative designed to restore degraded land, combat climate change, and create sustainable economic opportunities in Rwanda\'s Eastern Province.',
    status: 'Upcoming',
    fullContent: `
      Over a five-year period (2025-2030), the project will oversee the planting of 100 million Eucalyptus citriodora trees across five districts: Kayonza, Gatsibo, Ngoma, Kirehe, and Bugesera. 
      
      Moving beyond traditional afforestation, this project establishes a complete value chain. Community members will not only plant and maintain the trees but will also be direct beneficiaries of future revenue streams, including carbon credits and the commercial extraction of high-value essential oils from eucalyptus leaves.
      
      The project leverages scientific research (Yimer et al., 2014) which confirms that Eucalyptus citriodora leaves contain valuable essential oils with antibacterial, antimicrobial, and antifungal properties. This oil has wide applications in textile, pharmaceutical, and cosmetics industries.
      
      Our model integrates community-led reforestation with a scientific, value-added commercial model. We empower 600 local farming families with a long-term, sustainable income source and create 400 direct jobs for local youth, women, and refugees.
    `,
    location: 'Kayonza, Gatsibo, Ngoma, Kirehe, Bugesera',
    date: '2025 - 2030',
    milestones: [
      'Planting 100 million Eucalyptus citriodora trees',
      'Restoration of 2,500+ hectares of degraded land',
      'Creation of 400 direct jobs (2026-2028)',
      'Empowerment of 600 local farming families',
      'Establishment of community-based oil extraction units',
      'Development of antibacterial medical textiles'
    ],
    budget: [
      { item: 'Nursery Establishment & Seedlings', amount: 100000 },
      { item: 'Community Training & Outreach', amount: 60000 },
      { item: 'Project Coordination & Monitoring', amount: 120000 },
      { item: 'Pilot Facility', amount: 80000 },
      { item: 'Market Development & Feasibility', amount: 40000 }
    ],
    timeline: [
      { phase: 'Phase 1 (2025-2026)', activity: 'Community mobilization, nursery establishment, initial tree planting begins.' },
      { phase: 'Phase 2 (2026-2028)', activity: 'Full-scale planting, job creation peak (400 jobs), establishment of pilot oil extraction unit.' },
      { phase: 'Phase 3 (2028-2030)', activity: 'First major leaf harvest, essential oil production begins, revenue sharing initiated.' }
    ]
  },
  'coffee-value-chain': {
    title: 'Gatsibo-Kirehe Coffee Value Chain',
    category: 'Sustainable Agriculture',
    icon: Sprout,
    image: 'https://lh3.googleusercontent.com/d/1ADr-dF4IGXxgiTCS-FPmGP31f8a6uRaN',
    gallery: [
      'https://lh3.googleusercontent.com/d/1ADr-dF4IGXxgiTCS-FPmGP31f8a6uRaN',
      'https://lh3.googleusercontent.com/d/10hfoDoPXDV6jtlzXCvMMZfy05D6bHi9M',
      'https://lh3.googleusercontent.com/d/1fPMjMt5SZgX4VE0gW7LMx4DZs1un8LZt',
      'https://lh3.googleusercontent.com/d/1NfbP_EHtPVBdmtYWKf1erjhDsLK8PyIC'
    ],
    description: 'A targeted agricultural initiative designed to transform coffee production in Gatsibo and Kirehe districts through 3 million high-yielding seedlings and full EUDR-compliant traceability.',
    status: 'Active',
    fullContent: `
      The Gatsibo-Kirehe Coffee Value Chain Revitalization Project is a targeted agricultural initiative designed to transform coffee production in two of Rwanda's most promising eastern districts. Over a four-year period (2026-2030), the project will oversee the planting of 3 million high-yielding, disease-resistant coffee seedlings exclusively in Gatsibo and Kirehe districts.
      
      This initiative establishes a complete, sustainable value chain that empowers local farmers to move from subsistence production to becoming competitive players in the global specialty coffee market. By integrating modern agricultural practices with full traceability systems to meet EU Deforestation Regulation (EUDR) requirements, the project ensures that farmers in these districts are positioned to capture premium prices while building climate-resilient livelihoods.
      
      The project's foundation is built on a community-benefit agreement with 1,000 local farmers, ensuring long-term stewardship and shared prosperity. We are creating 300 direct and indirect jobs in nurseries, washing stations, and processing facilities within Gatsibo and Kirehe, with a specific focus on opportunities for youth and women.
    `,
    location: 'Gatsibo & Kirehe Districts',
    date: '2026 - 2030',
    milestones: [
      '3 million high-quality coffee seedlings produced',
      '1,000 farming families empowered with sustainable income',
      '300 direct and indirect jobs created',
      'Digital traceability system for EUDR compliance',
      'Two centralized nurseries established in Gatsibo & Kirehe',
      'Partnerships with local coffee washing stations'
    ],
    budget: [
      { item: 'Nursery Establishment & 3M Seedlings', amount: 150000 },
      { item: 'Farmer Training & Extension Services', amount: 80000 },
      { item: 'Traceability Technology & Data Collection', amount: 50000 },
      { item: 'Project Coordination & Monitoring', amount: 70000 },
      { item: 'Washing Station Partnerships & Equipment', amount: 50000 }
    ],
    timeline: [
      { phase: 'Phase 1 (2024-2025)', activity: 'Community mobilization, nursery establishment, initial distribution of 1 million seedlings, and farmer training begins.' },
      { phase: 'Phase 2 (2025-2027)', activity: 'Full-scale planting of remaining 2 million seedlings, peak job creation (300 jobs), and implementation of digital traceability.' },
      { phase: 'Phase 3 (2027-2029)', activity: 'First major harvest from new trees, full traceability data integrated into supply chain, and first premium sales achieved.' }
    ]
  },
  'early-childhood-climate': {
    title: 'Early Childhood Climate Education',
    category: 'Climate Education',
    icon: Sprout,
    image: 'https://lh3.googleusercontent.com/d/1f8Unkx4rzLjyWyq8oMupfCptr34y4EVQ',
    gallery: [
      'https://lh3.googleusercontent.com/d/1f8Unkx4rzLjyWyq8oMupfCptr34y4EVQ',
      'https://lh3.googleusercontent.com/d/1U62aa4zFd3kXy2r6tkyFbZ4Hg_RMAXgl',
      'https://lh3.googleusercontent.com/d/196i08_aE68h-LVE47FTO5B7q8t0DHoNo',
      'https://lh3.googleusercontent.com/d/1PVMoGsl7lpsNziLdRhLEcJIVs4Q1g0lH',
      'https://lh3.googleusercontent.com/d/1QojRbh6H6j7E8kZ-y5_r3AARRv-CfemP',
      'https://lh3.googleusercontent.com/d/1WWXgk51asZLejfetyOSa5wDw6CRXe_pu',
      'https://lh3.googleusercontent.com/d/17nk-Y4gAmjG22tmQZyVMHFd9fTUqFdGd',
      'https://lh3.googleusercontent.com/d/1moobx2GUPNaCqwzG7uYUEQpD_-GfX8SZ',
      'https://lh3.googleusercontent.com/d/14TwZkoAGi9eAGY5fkCPY9Q32_6IJ9_G7',
      'https://lh3.googleusercontent.com/d/1DiAibMGQDOSo7J0Y7hDEeFVzYs9n-AHp'
    ],
    description: 'Empowering the next generation of environmental stewards in Kayonza District through hands-on climate education and practical action.',
    status: 'Finished',
    fullContent: `
      In a powerful demonstration of grassroots climate action, the Early Childhood Climate Education initiative emerged as a key component of the Umuganda 4 Youth Climate Adaptation Day event. Organized by the Here For Hope Foundation in collaboration with German Cooperation, this project aimed to sow the seeds of environmental stewardship in the youngest members of the Mukarange community in the Kayonza District.

      The program was successfully implemented at EP-Nyabubare and Rehoboth Primary Schools, engaging not only the students but also school administrators and the wider community in a collective effort to address climate change.

      Our Vision: A generation of leaders nurtured to be committed to sustainability and resilience in the face of a changing climate.
      Our Mission: To empower young children with the knowledge, skills, and passion needed to protect the environment through hands-on education, community engagement, and practical climate initiatives.

      The program bridged the gap between classroom learning and real-world impact through activities like Generation-Wide Conversations, Field Learning at our Nursery Bed, and a massive Tree Planting effort where 150 students each planted four trees.
    `,
    location: 'Mukarange, Kayonza District',
    date: 'Completed 2024',
    milestones: [
      '430 trees planted by 150 students',
      'Successful implementation at 2 primary schools',
      'Field learning visits to H4H Nursery Bed',
      'Establishment of Environmental Clubs foundation',
      'Engagement of school administrators and parents'
    ],
    impactReport: {
      summary: "The project successfully transformed theoretical climate education into practical action, empowering 150 students as climate ambassadors and contributing 430 trees to local reforestation efforts.",
      achievements: [
        { area: 'Education', detail: 'Deepened climate understanding through hands-on learning and nursery visits.' },
        { area: 'Environment', detail: '430 trees planted, directly contributing to carbon sequestration and local cooling.' },
        { area: 'Empowerment', detail: 'Students became climate ambassadors, counseling peers on environmental practices.' },
        { area: 'Future', detail: 'Laid foundation for Hand Wash Program and school vegetable gardens.' }
      ],
      findings: {
        positive: [
          'High student engagement and enthusiasm for tree planting.',
          'Strong support from school administrators for practical learning.',
          'Effective translation of climate theory into lived experience.'
        ],
        negative: [
          'Inadequate school infrastructure (broken windows/doors) affects learning environment.',
          'Climate-exacerbated poverty makes school supplies unaffordable for many families.',
          'Lack of sanitation facilities limits hygiene education implementation.'
        ]
      }
    },
    voices: [
      { name: "Mugisha", quote: "Twabuze ibyokurya kubera imvura yatizne kungwa imwaka iruma (We lost our crops because of a protracted drought, and now we lack food at home)." },
      { name: "Emmanuel", quote: "Mama yabuze amafaranga yo kugurira uniform kubera amashu yahinze yishwe n'izuba ry'insi (My mother couldn't pay for my school uniform because the sun destroyed the cabbages she grew)." }
    ],
    vision2025: [
      'Educate over 1,000 students on climate change and environmental stewardship.',
      'Plant more than 1,000 trees to restore ecosystems.',
      'Create 10 active Environmental Clubs to sustain long-term action.',
      'Enhance infrastructure and sanitation within all participating schools.'
    ]
  },
  'ur-campus-partnership': {
    title: 'UR Campus Green Partnership',
    category: 'Ecosystem Restoration',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1TknFuMMHqea2yDeqUzNDRBA3ZLbAg-fJ',
    gallery: [
      'https://lh3.googleusercontent.com/d/1TknFuMMHqea2yDeqUzNDRBA3ZLbAg-fJ',
      'https://lh3.googleusercontent.com/d/1xHC75v5wJCgrYs6gDeCX7EtX8pqmTLFr',
      'https://lh3.googleusercontent.com/d/16SF4vkETwOKkxPycQCA_Zwnaa4OEQK4i',
      'https://lh3.googleusercontent.com/d/1wdtrhZ0L-SPzSEg3FaQ15J6wNdnefWhE'
    ],
    description: 'In partnership with the University of Rwanda - Rukara Campus (UR-RC), we successfully implemented the "Igiti Cyange, Umurage Wange" (My Tree, My Legacy) campaign in 2026.',
    status: 'Finished',
    fullContent: `
      The UR Campus Green Partnership represents a significant milestone in our mission to promote environmental conservation and community involvement. In collaboration with the University of Rwanda – Rukara Campus, we launched the "Igiti Cyange, Umurage Wange" campaign to enhance green spaces and raise environmental awareness.

      The foundation donated a total of 6,800 tree seedlings to the campus and surrounding areas. This diverse selection included Grevilia, Imisave, Papaya, Tomato trees, Guavas, and Jackfruit (Jack lander), aimed at both ecological restoration and providing nutritional benefits to the community.

      This collaboration involved mobilizing students, staff, and community members for tree planting and care, fostering a culture of environmental stewardship among the youth.
    `,
    location: 'UR - Rukara Campus',
    date: 'Completed 2026',
    milestones: [
      'Donation of 6,800 diverse tree seedlings',
      'Launch of "Igiti Cyange, Umurage Wange" campaign',
      'Mobilization of UR-RC students and staff',
      'Planting of Grevilia, Imisave, and fruit trees',
      'Establishment of long-term maintenance plan with UR-RC'
    ],
    impactReport: {
      summary: "The partnership with UR-RC successfully integrated environmental restoration with educational outreach, planting 6,800 trees and engaging the next generation of environmental leaders.",
      achievements: [
        { area: 'Environmental', detail: '6,800 trees planted including Grevilia, Imisave, and various fruit trees.' },
        { area: 'Education', detail: 'Raised environmental awareness among university students and staff.' },
        { area: 'Community', detail: 'Strengthened ties between the foundation and academic institutions.' },
        { area: 'Sustainability', detail: 'Provided fruit-bearing trees (Papaya, Tomato trees, Guavas, Jackfruit) for long-term food security.' }
      ],
      findings: {
        positive: [
          'High level of student participation in planting activities.',
          'Successful collaboration with university administration.',
          'Diverse range of species planted to support local biodiversity.'
        ],
        negative: [
          'Need for continuous monitoring to ensure high survival rates in campus environment.',
          'Logistical challenges in transporting large volumes of seedlings.'
        ]
      }
    }
  },
  'rdf-ctc-partnership': {
    title: 'RDF CTC Reforestation Partnership',
    category: 'Ecosystem Restoration',
    icon: TreeDeciduous,
    image: 'https://lh3.googleusercontent.com/d/1Du42dxvHFtTWDPq3DpRzLZeMwxD59UVH',
    gallery: [
      'https://lh3.googleusercontent.com/d/1Du42dxvHFtTWDPq3DpRzLZeMwxD59UVH',
      'https://lh3.googleusercontent.com/d/1v2GAIssj_xyLp9rUk9V88PIHZyQb802N',
      'https://lh3.googleusercontent.com/d/1NfbP_EHtPVBdmtYWKf1erjhDsLK8PyIC',
      'https://lh3.googleusercontent.com/d/1Hus_hWCShRml8QrBZ4CBTPG2aO2xxjgQ'
    ],
    description: 'A strategic partnership with the RDF Combat Training Centre (CTC) in Gabiro, Gatsibo. We delivered 12,000 diverse tree seedlings to support large-scale afforestation and reforestation efforts.',
    status: 'Finished',
    fullContent: `
      The RDF CTC Reforestation Partnership is a significant collaboration between the Here For Hope Foundation and the RDF Combat Training Centre (CTC) in Gabiro, Gatsibo District. This initiative was launched in response to a formal request from the Gatsibo District (Ref: 805/07.05.03/ANR) to support environmental restoration within the training centre's grounds.

      On February 13, 2026, we successfully delivered a total of 12,000 tree seedlings, valued at over 6 million Rwf. The delivery included a diverse mix of species such as Grevillea, Inturusu, Umusave (Dombeya torrida), Colton (Cotton Gossypium), and Jackland. These seedlings are designated for afforestation and reforestation purposes at the CTC Gabiro, contributing to soil conservation, local cooling, and the overall ecological health of the region.

      This project exemplifies our commitment to working with public institutions to achieve Rwanda's national greening goals and building resilient landscapes through community-led and institutional partnerships.
    `,
    location: 'Gabiro, Gatsibo District',
    date: 'Completed Feb 2026',
    milestones: [
      'Formal request received from Gatsibo District (Nov 2025)',
      'Selection and preparation of 12,000 diverse tree seedlings',
      'Successful delivery of seedlings to RDF CTC Gabiro (Feb 2026)',
      'Official acknowledgment of receipt by RDF CTC representatives',
      'Integration of seedlings into CTC\'s afforestation plan'
    ],
    impactReport: {
      summary: "The project successfully provided 12,000 tree seedlings to the RDF CTC, establishing a foundation for long-term reforestation in the Gabiro area.",
      funding: "6,060,000 RWF",
      expenditure: "6,060,000 RWF",
      achievements: [
        { area: 'Species Diversity', detail: 'Delivered 5 distinct tree species including Grevillea, Inturusu, and Umusave.' },
        { area: 'Scale', detail: '12,000 seeds/seedlings provided for large-scale planting.' },
        { area: 'Value', detail: 'Total project value estimated at 6,060,000 Rwf.' },
        { area: 'Partnership', detail: 'Strengthened collaboration with RDF and local district authorities.' }
      ],
      findings: {
        positive: [
          'Seamless logistics and delivery process.',
          'High-quality seedlings received in good condition.',
          'Strong institutional support for the initiative.'
        ],
        negative: [
          'Need for long-term monitoring to ensure survival in training grounds.',
          'Logistical coordination for large-scale institutional delivery.'
        ]
      }
    }
  }
};

export default function ProjectDetail() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const project = projectsData[id as keyof typeof projectsData];

  if (!project) {
    if (typeof window !== 'undefined') {
      router.push('/projects');
    }
    return null;
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
          <div className="max-w-7xl mx-auto">
            <Link href="/projects" className="inline-flex items-center gap-2 text-white/70 hover:text-white mb-6 transition-colors">
              <ArrowLeft size={20} /> Back to Projects
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <div className="w-12 h-12 bg-nature rounded-xl flex items-center justify-center text-white">
                <project.icon size={24} />
              </div>
              <span className="px-4 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-widest">
                {project.category}
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-bold">{project.title}</h1>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2">
            <h2 className="text-3xl font-display font-bold text-primary mb-8">Project Overview</h2>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium">
              {project.description}
            </p>
            <div className="prose prose-lg text-slate-500 max-w-none">
              {project.fullContent.split('\n').map((para, i) => (
                <p key={i} className="mb-6">{para}</p>
              ))}
            </div>

            <div className="mt-16">
              <h3 className="text-2xl font-display font-bold text-primary mb-8">Key Milestones</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {project.milestones.map((milestone, idx) => (
                  <div key={idx} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <CheckCircle2 className="text-nature shrink-0" size={24} />
                    <span className="text-slate-600 font-medium">{milestone}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Impact Report Section */}
            {'impactReport' in project && (
              <div className="mt-16">
                <div className="flex items-center gap-3 mb-8">
                  <FileText className="text-nature" size={32} />
                  <h3 className="text-3xl font-display font-bold text-primary">Impact Assessment Report</h3>
                </div>
                
                <div className="bg-slate-50 rounded-[2.5rem] p-8 md:p-12 border border-slate-100 shadow-sm">
                  <div className="mb-10">
                    <h4 className="text-xl font-bold text-primary mb-4">Executive Summary</h4>
                    <p className="text-slate-600 leading-relaxed italic">
                      {(project as any).impactReport.summary}
                    </p>
                  </div>

                  {(project as any).impactReport.funding && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Total Funding</div>
                        <div className="text-2xl font-display font-bold text-primary">{(project as any).impactReport.funding}</div>
                      </div>
                      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100">
                        <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-2">Total Expenditure</div>
                        <div className="text-2xl font-display font-bold text-nature">{(project as any).impactReport.expenditure}</div>
                      </div>
                    </div>
                  )}

                  <div className="space-y-8">
                    <h4 className="text-xl font-bold text-primary flex items-center gap-2">
                      <TrendingUp size={24} className="text-nature" />
                      Key Impact Areas
                    </h4>
                    <div className="grid grid-cols-1 gap-4">
                      {(project as any).impactReport.achievements.map((item: any, idx: number) => (
                        <div key={idx} className="flex flex-col md:flex-row md:items-center gap-4 p-6 bg-white rounded-2xl border border-slate-100">
                          <div className="w-24 shrink-0 font-bold text-primary uppercase text-xs tracking-widest">{item.area}</div>
                          <div className="text-slate-600">{item.detail}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="text-lg font-bold text-nature mb-6 flex items-center gap-2">
                        <CheckCircle2 size={20} />
                        Positive Findings
                      </h4>
                      <ul className="space-y-4">
                        {(project as any).impactReport.findings.positive.map((finding: string, idx: number) => (
                          <li key={idx} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-nature mt-2 shrink-0" />
                            {finding}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-accent mb-6 flex items-center gap-2">
                        <AlertCircle size={20} />
                        Challenges Identified
                      </h4>
                      <ul className="space-y-4">
                        {(project as any).impactReport.findings.negative.map((finding: string, idx: number) => (
                          <li key={idx} className="flex gap-3 text-sm text-slate-600 leading-relaxed">
                            <span className="w-1.5 h-1.5 rounded-full bg-accent mt-2 shrink-0" />
                            {finding}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Voices from Community Section */}
            {'voices' in project && (
              <div className="mt-24">
                <div className="flex items-center gap-3 mb-12">
                  <Quote className="text-nature" size={32} />
                  <h3 className="text-3xl font-display font-bold text-primary">Voices from the Community</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {(project as any).voices.map((voice: any, idx: number) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="bg-accent/10 p-8 rounded-[2rem] border border-accent/20 relative"
                    >
                      <Quote className="absolute top-6 right-6 text-accent/20" size={48} />
                      <p className="text-lg text-primary font-medium mb-6 italic leading-relaxed">
                        "{voice.quote}"
                      </p>
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-nature/20 flex items-center justify-center text-nature font-bold">
                          {voice.name[0]}
                        </div>
                        <div className="font-bold text-primary">{voice.name}</div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Vision 2025 Section */}
            {'vision2025' in project && (
              <div className="mt-24">
                <div className="bg-primary rounded-[3rem] p-12 text-white overflow-hidden relative">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-nature/20 rounded-full blur-3xl -mr-32 -mt-32" />
                  <div className="relative z-10">
                    <div className="flex items-center gap-3 mb-8">
                      <Target className="text-nature" size={32} />
                      <h3 className="text-3xl font-display font-bold">Our Commitment: Vision for 2025</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(project as any).vision2025.map((item: string, idx: number) => (
                        <div key={idx} className="flex gap-4 p-6 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/10">
                          <div className="w-8 h-8 rounded-full bg-nature flex items-center justify-center text-white font-bold shrink-0">
                            {idx + 1}
                          </div>
                          <span className="text-white/90 font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Gallery - Carousel Implementation */}
            <div className="mt-16">
              <h3 className="text-2xl font-display font-bold text-primary mb-8">Project Progress</h3>
              <div className="relative group">
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 no-scrollbar">
                  {project.gallery?.map((img, idx) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative flex-none w-[85%] md:w-[70%] aspect-video overflow-hidden rounded-3xl shadow-xl snap-center group/item"
                    >
                      <img 
                        src={img} 
                        alt={`Progress ${idx + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-500 group-hover/item:scale-105"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                      />
                      <div className="absolute inset-0 bg-black/20 group-hover/item:bg-transparent transition-colors duration-300" />
                    </motion.div>
                  ))}
                </div>
                
                <p className="text-slate-400 text-sm mt-4 italic flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-slate-200" />
                  Swipe to view project milestones and progress
                </p>
              </div>
            </div>

            {/* Budget Section (if available) */}
            {'budget' in project && (
              <div className="mt-16">
                <h3 className="text-2xl font-display font-bold text-primary mb-8">Project Budget</h3>
                <div className="bg-slate-50 rounded-3xl p-8 border border-slate-100">
                  <div className="space-y-4">
                    {(project as any).budget.map((item: any, idx: number) => (
                      <div key={idx} className="flex justify-between items-center border-b border-slate-200 pb-4 last:border-0 last:pb-0">
                        <span className="text-slate-600 font-medium">{item.item}</span>
                        <span className="text-primary font-bold">${item.amount.toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="pt-4 border-t-2 border-slate-200 flex justify-between items-center">
                      <span className="text-primary font-bold">Total Estimated Budget</span>
                      <span className="text-2xl font-display font-bold text-nature">$400,000</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Timeline Section (if available) */}
            {'timeline' in project && (
              <div className="mt-16">
                <h3 className="text-2xl font-display font-bold text-primary mb-8">Implementation Timeline</h3>
                <div className="space-y-8">
                  {(project as any).timeline.map((item: any, idx: number) => (
                    <div key={idx} className="relative pl-8 border-l-2 border-nature/30 pb-8 last:pb-0">
                      <div className="absolute left-[-9px] top-0 w-4 h-4 rounded-full bg-nature" />
                      <div className="mb-2">
                        <span className="text-sm font-bold text-nature uppercase tracking-widest">{item.phase}</span>
                      </div>
                      <p className="text-slate-600 leading-relaxed">{item.activity}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-8">
              <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100">
                <h4 className="font-display font-bold text-primary text-xl mb-6">Project Details</h4>
                <div className="space-y-6">
                  <div className="flex gap-4">
                    <Clock className="text-nature shrink-0" size={20} />
                    <div>
                      <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Status</div>
                      <div className={`font-bold ${
                        project.status === 'Active' ? 'text-nature' :
                        project.status === 'Finished' ? 'text-slate-800' :
                        'text-accent'
                      }`}>{project.status}</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <MapPin className="text-nature shrink-0" size={20} />
                    <div>
                      <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Location</div>
                      <div className="text-primary font-bold">{project.location}</div>
                    </div>
                  </div>
                  <div className="flex gap-4">
                    <Calendar className="text-nature shrink-0" size={20} />
                    <div>
                      <div className="text-xs uppercase tracking-widest text-slate-400 font-bold mb-1">Timeline</div>
                      <div className="text-primary font-bold">{project.date}</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-primary p-8 rounded-3xl text-white">
                <h4 className="font-display font-bold text-xl mb-4">Support This Project</h4>
                <p className="text-white/70 mb-8 text-sm leading-relaxed">
                  Your contribution helps us scale this initiative and reach more communities in Rwanda.
                </p>
                <Link 
                  href="/donation"
                  className="w-full py-4 bg-nature hover:bg-white hover:text-primary text-white font-bold rounded-xl flex items-center justify-center transition-all"
                >
                  Donate Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
