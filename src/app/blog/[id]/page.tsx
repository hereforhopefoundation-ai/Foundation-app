"use client";
import React from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'motion/react';
import { Calendar, User, ArrowLeft, Share2, Facebook, Twitter, Linkedin, Play } from 'lucide-react';
import Markdown from 'react-markdown';
import { cn } from '@/src/lib/utils';

const blogPostsData: Record<string, any> = {
  '7': {
    title: "ALU and Here For Hope Foundation Forge Strategic Partnership to Cultivate Next Generation of Climate Leaders",
    subtitle: "KIGALI, RWANDA",
    date: "March 8, 2026",
    author: "H4H Team",
    category: "Climate Action",
    image: "https://lh3.googleusercontent.com/d/1eIVzjhAyEd0KiobadVEOBV7FJUwZUc9j",
    gallery: [
      "https://lh3.googleusercontent.com/d/1eIVzjhAyEd0KiobadVEOBV7FJUwZUc9j",
      "https://lh3.googleusercontent.com/d/1UYSh8YZaVFXNXsBbQl6JA02hsWKitJhd",
      "https://lh3.googleusercontent.com/d/1Y0_kE1G1XLDTjZaj-cGs_Zf_bCHpUDhM",
      "https://lh3.googleusercontent.com/d/189WbrClRS1lTtRK9IkqwrYFghi86uMQS"
    ],
    content: [
      "In a significant step towards integrating academic leadership with grassroots environmental action, a delegation from the African Leadership University (ALU) recently visited the Here For Hope Foundation to solidify a new strategic partnership. The high-level visit, which took place at the Foundation’s headquarters, focused on outlining a collaborative framework for the 2026-2027 period aimed at developing practical climate solutions and nurturing future leaders in Rwanda.",
      "The visiting delegation was led by Hellen Konyango, Eric and Patrick and facilitated by Claudine Uwajeneza, alongside Sevika Varaden Reetoo, who heads the ALU Climate Cluster at ALU. The primary objective of the meeting was to explore synergies between ALU’s academic programs and Here For Hope’s on-the-ground initiatives, specifically regarding internship opportunities and the Experiential Learning (EIP) program.",
      "The centerpiece of the discussions was the ratification of the \"Cultivating Climate Leaders\" Joint Action Plan. This ambitious blueprint is designed to bridge the gap between theoretical knowledge and real-world application. It will offer ALU students immersive, field-based engagements that deliver tangible environmental and social impact while advancing the Foundation’s broader \"Green East Deal\" agenda.",
      "Key initiatives outlined in the action plan include collaborative school greening programs, the implementation of climate-smart agriculture training for local smallholder farmers, and a transformative agroforestry project within Rwanda’s correctional facilities.",
      "\"We are not just looking for internships; we are looking to build a movement,\" said Sevika Varaden Reetoo, Head of the Climate Cluster at ALU. \"By embedding our students within Here For Hope’s projects, we are ensuring that the next generation of African leaders is forged in the reality of community needs, equipped to solve the continent's grand challenges with both ethics and entrepreneurship.\"",
      "Following the strategic discussions, the team toured the Foundation’s nursery bed, witnessing firsthand the agricultural practices that will serve as a living classroom for future collaboration.",
      "Bigirimana Feston, facilitating the partnership on behalf of Here For Hope, emphasized the mutual benefits of the alliance. \"This partnership injects fresh, academic vigor and youthful energy into our environmental programs. By working with ALU students, we are not only scaling our impact on reforestation and sustainable agriculture but also ensuring that these young leaders carry the torch for climate resilience forward.\"",
      "The partnership marks a formal commitment between the two institutions to co-create a pipeline of ethical, entrepreneurial leaders dedicated to environmental stewardship, solidifying ALU’s role in practical climate action and advancing Here For Hope Foundation’s mission across Rwanda."
    ]
  },
  '9': {
    title: "Faith & Environment: 1,000 Trees for Rwamagana Mosques",
    subtitle: "RWAMAGANA, RWANDA",
    date: "February 15, 2026",
    author: "H4H Team",
    category: "Climate Action",
    image: "https://lh3.googleusercontent.com/d/1q1oSgs6eLwhqTGlr-qmHKzCmzh67IcNs",
    gallery: [
      "https://lh3.googleusercontent.com/d/1q1oSgs6eLwhqTGlr-qmHKzCmzh67IcNs",
      "https://lh3.googleusercontent.com/d/14xLdl57wZAS91cgxX9k-H0MNGsPj3Z1b",
      "https://lh3.googleusercontent.com/d/1hgke3UkO8pXS2TN9BOGH1pw1bikIe2l4",
      "https://lh3.googleusercontent.com/d/1YQqVmx1EZQ55FcGfFk-YkmcRQC2ba_Ws"
    ],
    content: [
      "**Here For Hope Foundation Bridges Faith and Environment with 1,000 Tree Seedling Donation to Rwamagana Mosques**",
      "RWAMAGANA, RWANDA – In a landmark initiative uniting spiritual leadership with environmental stewardship, the Here For Hope Foundation donated 1,000 tree seedlings to two mosques in Rwamagana District between February 12-15, 2026. The distribution, which targeted the mosque in Muhazi Sector and another in Gishari Sector, represents a innovative approach to climate action by engaging religious institutions as partners in environmental conservation.",
      "The seedling donation comprised a diverse selection designed to maximize both ecological and community benefits. Fruit trees formed a significant portion of the contribution, alongside shade tree seedlings and buffer tree species, ensuring that the greening initiative would provide immediate aesthetic value while delivering long-term nutritional and economic returns to the mosque communities.",
      "Faith United for Environmental Action",
      "The initiative underscores Here For Hope Foundation's commitment to transcending traditional boundaries in the fight against climate change. By engaging both Muslim and Christian communities in environmental protection, the foundation aims to reach a broader audience and amplify the message of climate action across Rwanda's diverse religious landscape. The underlying philosophy recognizes that environmental stewardship is a universal value that can unite believers of all faiths in a common cause.",
      "Speaking during the handover ceremony at the Muhazi mosque, community leaders expressed profound appreciation for the initiative and highlighted its multifaceted benefits.",
      "Sheikh Shehi, representing the Islamic community in Muhazi, emphasized the project's alignment with Islamic principles of environmental care. \"In Islam, we are taught that planting a tree is an act of charity that continues to benefit humanity long after we are gone. This donation allows our community to practice our faith while contributing to the health of our planet. These trees will provide food, shade, and beauty for generations to come.\"",
      "Huwamu, a community elder from the Gishari mosque, noted the practical implications for food security and community well-being. \"The fruit trees among these seedlings mean that our families will have access to better nutrition. This is not just about planting trees; it is about planting hope and sustenance for our children. We are deeply grateful to Here For Hope Foundation for seeing us as partners in this vital work.\"",
      "Shalleh Habyarimana, another prominent community figure, highlighted the broader environmental impact and the potential for replication. \"By greening our mosque grounds, we are creating a model that other religious institutions can follow. We are already discussing how to scale this initiative to other mosques in the region and how to engage our fellow Muslims in taking concrete action through nature-based solutions. The beautification of our environment is a duty we all share.\"",
      "A Model for Interfaith Climate Action",
      "The Rwamagana mosque initiative represents a strategic expansion of Here For Hope Foundation's community engagement model. By partnering with faith-based institutions, the foundation leverages existing community networks and trusted leadership structures to disseminate environmental awareness and drive grassroots action. The approach recognizes that religious institutions are not only places of worship but also centers of community life with significant influence over their members' attitudes and behaviors.",
      "The foundation's mission to unite believers of all faiths around nature protection reflects a growing recognition that climate change is a challenge that transcends religious, ethnic, and political divisions. By building bridges between Muslim and Christian communities through shared environmental action, the initiative contributes to social cohesion while addressing urgent ecological challenges.",
      "Looking Forward",
      "Both mosque communities have expressed strong commitment to maintaining the planted seedlings and ensuring their survival and growth. Plans are already underway to engage youth members in regular watering and care activities, transforming the greening initiative into an ongoing educational opportunity.",
      "Furthermore, discussions are progressing regarding the expansion of this model to other mosques across Rwamagana District and beyond. Community leaders have indicated their willingness to serve as ambassadors for nature-based solutions within the broader Muslim community, encouraging fellow believers to take up hoes and watering cans in defense of the environment.",
      "The Here For Hope Foundation remains committed to supporting these efforts and exploring similar partnerships with other religious institutions. By demonstrating that environmental stewardship is a value shared across faiths, the foundation hopes to build a truly inclusive movement for climate action that leaves no community behind."
    ]
  },
  '2': {
    title: "\"My Children Are Healthy Now\": How a Keyhole Garden Changed Everything for Immaculate",
    subtitle: "Rwamagana, Rwanda – March 2025",
    date: "March 10, 2026",
    author: "Jean Damascene",
    category: "Agriculture",
    image: "https://lh3.googleusercontent.com/d/18qUYxd3IT8WyW3tT8mbY4n2VpRyqc7ti",
    gallery: [
      "https://lh3.googleusercontent.com/d/18qUYxd3IT8WyW3tT8mbY4n2VpRyqc7ti",
      "https://lh3.googleusercontent.com/d/1eO0CpfE5590NAr2Fdzdp-WldXVK4kHaN"
    ],
    content: [
      "The sun is warm on her back as Immaculate kneels beside the stone wall of her keyhole garden, gently twisting a ripe tomato from its vine. Just over a year ago, this small, circular plot of land was barren. Today, it is a vibrant patchwork of green, dotted with the red of tomatoes and the orange of carrots. For Immaculate, a mother of three living in Rwanda’s Eastern Province, this garden represents far more than just vegetables. It represents her children’s future.",
      "\"Before the Here For Hope Foundation came to our village, I felt so much shame,\" Immaculate says, her voice soft but steady. \"My youngest, Marie, was often sick. We would go to the clinic, and they would tell us she was malnourished. I knew she needed good food, but going to the market to buy vegetables was a luxury we could not afford. We had the land next to our house, but it was dry, and I didn’t know how to make it produce enough to feed us.\"",
      "Like many families in Rwamagana, Immaculate’s household survived on a staple diet of starchy foods like cassava and maize. Fresh, vitamin-rich vegetables were a rare treat, and the costly fertilizers needed for a traditional garden were out of the question. The cycle of poverty and poor health felt impossible to break.",
      "That was until a community health worker, trained by Here For Hope, introduced her to the concept of a keyhole garden.",
      "\"At first, I wondered how such a small, strange-looking garden could help us,\" she admits with a smile, gesturing to the circular stone structure with its distinct notch. \"But they showed us how to build it with only stones, soil, and ash. They taught us that we didn't need to buy anything. The 'magic' was in the middle.\"",
      "She points to the central composting basket, which is filled with kitchen scraps—banana peels, old cassava leaves, and leftover cooking water. \"Every day, I feed the basket, and the basket feeds my garden. It waters the plants from the inside, even when the rain doesn't come.\"",
      "The transformation was almost immediate. Within weeks, the garden was bursting with life. Where there was once only dust, Immaculate is now harvesting local greens, cow-peas, tomatoes, carrots, and onions.",
      "\"The importance of this garden is in the body of my children,\" she says, her eyes lighting up. \"Marie has colour in her cheeks now. She has energy to play. We eat from this garden every single day. I can pick a few carrots for their lunch or add greens to their dinner without spending a single franc. We are not just eating to fill our stomachs anymore; we are eating to be strong.\"",
      "The garden has provided more than just food security; it has offered a small measure of economic freedom. Last month, for the first time, Immaculate had a surplus of amaranth greens. She dried some to use during the next dry season and sold the rest at the nearby market. The small profit allowed her to buy soap and cooking oil.",
      "\"This garden is hope,\" Immaculate states firmly. \"It is hope that my children will grow up strong. It is hope that we will not go hungry when the dry season comes.\"",
      "When asked what she would say to other families who are struggling, her recommendation is simple and heartfelt.",
      "\"I would tell them: Do not wait for a big solution. This small garden is for everyone. If you have a small piece of land, some stones, and your kitchen waste, you can do this. It is not hard work, and it does not take much water. You will see your own eyes—what looks like rubbish can become the most beautiful food for your family. It was the key to unlocking health for us, and it can be the key for you, too.\"",
      "As the sun begins to set over Rwamagana, Immaculate stands proudly by her keyhole garden. It is more than just a plot of land; it is a symbol of resilience, a testament to the power of simple ideas, and a monument to a mother's love, cultivated one vegetable at a time."
    ]
  },
  '10': {
    title: "Proud Moment: Here For Hope Foundation Featured on Rwanda Broadcasting Agency (RBA)",
    subtitle: "KIGALI, RWANDA",
    date: "May 12, 2025",
    author: "H4H Team",
    category: "News",
    image: "https://lh3.googleusercontent.com/d/1U2LtYvwnwy2xplb39Dc8EWrNFR5Cccow",
    videoUrl: "https://www.youtube.com/watch?si=yJ7NmlO_s5PwkuoL&v=RbWPsJc1l7M&feature=youtu.be",
    gallery: [
      "https://lh3.googleusercontent.com/d/1U2LtYvwnwy2xplb39Dc8EWrNFR5Cccow",
      "https://lh3.googleusercontent.com/d/1KOo-PlKTPhGmX2yT0ga5jiO4MNhA3IRv",
      "https://lh3.googleusercontent.com/d/16PCKEAWVgZSE1V4jo1TVhYOPkWQyaC6B"
    ],
    content: [
      "Proud moment for HERE FOR HOPE FOUNDATION! 🌍✨",
      "We are thrilled to share that on May 12, 2025, our team had the honour of being featured on the Rwanda Broadcasting Agency (@RBA_official). This was a wonderful opportunity to discuss the core of our mission: driving tangible environmental protection through climate action and, most importantly, meaningful youth engagement.",
      "At Here For Hope, we are deeply convinced that empowering the next generation isn't just an option—it is the key to creating lasting, sustainable change for our planet and our communities.",
      "The interview is in Kinyarwanda, but the visuals truly capture the spirit and impact of the work we are doing together with the communities we serve.",
      "🎥 You can watch the full segment here: https://lnkd.in/dDNVwxtK",
      "We are incredibly grateful for this recognition and for the continued support of our dedicated team, volunteers, and partners. A big thank you to RBA for shedding light on the importance of grassroots climate action!",
      "#HereForHope #Rwanda #ClimateAction #YouthEmpowerment #EnvironmentalProtection #RBA #SustainableDevelopment #Kayonza #Rwamagana"
    ]
  },
  '16': {
    title: "Umuganda for Youth 2024: Mobilizing the Next Generation for Environmental Restoration",
    subtitle: "KIGALI, RWANDA",
    date: "November 30, 2024",
    author: "H4H Team",
    category: "Youth",
    image: "https://lh3.googleusercontent.com/d/1HTLhdbsYHABCvZlfsjgUHXQm_02o2jZK",
    gallery: [
      "https://lh3.googleusercontent.com/d/1mVctCOi7CzepBmzdsUEuxPr2IXUdpwJl",
      "https://lh3.googleusercontent.com/d/1HTLhdbsYHABCvZlfsjgUHXQm_02o2jZK",
      "https://lh3.googleusercontent.com/d/1Guh3BnaTm3bTViEXyxk0BMwUkEOhQ32c",
      "https://lh3.googleusercontent.com/d/1mqT5gMuWF4F3rRYRpkFHtJ5il2QGX9EP",
      "https://lh3.googleusercontent.com/d/1IXv3sGerU7hfcnJ3Rs25qAIKmJPTJn3y",
      "https://lh3.googleusercontent.com/d/1K0N30IXMisoOPXwAVZl5-KU_5qB5xUez",
      "https://lh3.googleusercontent.com/d/1UMPtA18Ar_mw2JLefX0y7_b3xRjfzzri",
      "https://lh3.googleusercontent.com/d/128MAmL8SPvTiK4bA7c4_i_hKaKBkqFWn"
    ],
    content: [
      "KIGALI, RWANDA – In a powerful display of youth-led climate action, hundreds of young volunteers gathered for the 2024 Umuganda to restore local ecosystems and plant a legacy of green. The event, held in late 2024, focused on mobilizing the next generation of environmental stewards to take direct action in their communities.",
      "Umuganda, Rwanda's traditional community service day, has long been a cornerstone of national development. However, the 'Umuganda for Youth' initiative specifically targets the energy and passion of young people, providing them with the tools and knowledge to lead environmental restoration efforts.",
      "During the event, volunteers worked hand-in-hand to plant thousands of native tree seedlings, clear invasive species, and restore degraded landscapes. The day was not just about physical labor; it was also an educational opportunity, with workshops on sustainable land management and the importance of biodiversity.",
      "\"Seeing so many young people come together for the planet is truly inspiring,\" said a representative from the Here For Hope Foundation. \"This is not just about planting trees; it is about planting hope and building a movement that will sustain our environment for generations to come.\"",
      "The success of Umuganda for Youth 2024 is a testament to the power of collective action and the vital role that young people play in the global fight against climate change. As we look forward to future events, the Here For Hope Foundation remains committed to empowering Rwanda's youth to lead the way in environmental protection."
    ]
  },
  '17': {
    title: "Green Gold: How Agroforestry Transformed Gakuru Francois's Farm",
    subtitle: "EASTERN PROVINCE, RWANDA",
    date: "March 12, 2026",
    author: "H4H Team",
    category: "Success Stories",
    image: "https://lh3.googleusercontent.com/d/1_4fVfAbFPXl6EhYiDEQXUhzUboMR4HQe",
    objectPosition: "object-top",
    content: [
      "For Gakuru Francois, a smallholder farmer in Rwanda's Eastern Province, the introduction of agroforestry practices was a turning point. Today, his land is not just a source of food, but a thriving ecosystem that provides for his family and protects the environment.",
      "\"I used to struggle with soil erosion and low yields,\" Francois explains, standing amidst the diverse trees and crops on his farm. \"The rain would wash away the topsoil, and my crops would suffer. I didn't know how to fix it until I joined the Here For Hope Foundation's agroforestry program.\"",
      "The program taught Francois how to integrate trees with his crops, a practice known as agroforestry. He learned to plant nitrogen-fixing trees that improve soil fertility, fruit trees that provide nutrition and income, and shade trees that protect his crops from the scorching sun.",
      "The results have been remarkable. \"My yields have increased significantly,\" he says with a proud smile. \"The soil is richer, and the trees provide a buffer against the wind and rain. I am now harvesting avocados, mangoes, and oranges, which I can sell at the market to support my children's education.\"",
      "Francois's farm has become a model for other farmers in his community. He now shares his knowledge and experience with his neighbors, encouraging them to adopt sustainable agricultural practices. \"We must protect our land if we want a future for our children,\" he states firmly.",
      "The Here For Hope Foundation is proud to support farmers like Gakuru Francois. His success is a testament to the power of nature-based solutions and the resilience of the Rwandan people. By investing in agroforestry, we are not only improving food security and livelihoods but also building a more sustainable and climate-resilient future for all."
    ]
  },
  '11': {
    title: "From Global Stage to Local Action: Planting a Legacy of People, Planet, and Profit in Gatsibo",
    subtitle: "GATSIBO DISTRICT, RWANDA",
    date: "October 25, 2025",
    author: "H4H Team",
    category: "Climate Action",
    image: "https://lh3.googleusercontent.com/d/17LzLy_syNFqBFR1T8FHmDl5VTjjBxvGK",
    gallery: [
      "https://lh3.googleusercontent.com/d/17LzLy_syNFqBFR1T8FHmDl5VTjjBxvGK",
      "https://lh3.googleusercontent.com/d/1yux558aaPt8S5DI1PJ_v_SUCvuh2Pca0",
      "https://lh3.googleusercontent.com/d/1YYvr2Jk_GS4GGqezwGJNj_1BV6DBUonD",
      "https://lh3.googleusercontent.com/d/1G7gJuYVwEdAi02m8U2JwtbZOaneJErEs"
    ],
    content: [
      "GATSIBO DISTRICT, RWANDA – Just weeks after world leaders, scientists, and practitioners gathered in Kigali for the 6th World Congress on Agroforestry, the powerful themes of that global stage have taken root in the heart of a Rwandan community. For the Here For Hope Foundation, the Congress’s guiding principle— \"Agroforestry for People, Planet & Profit\" —was never meant to stay in a conference hall. It was a call to action.",
      "On National Umuganda Day, 25th October 2025, we answered that call. In a powerful display of community solidarity, the Here For Hope Foundation partnered with the Gatsibo District Police Unit under its Community Policing Unit to launch the \"Umuganda for Our Future: Living the Lessons of Agroforestry\" initiative. Together, with dedicated community volunteers, we transformed a local campus into a living demonstration of integrated land use, planting a diverse mix of fruit trees, native shade trees, and flowering plants.",
      "This project was designed from the ground up to embody the Congress's vision, creating a multi-functional space whose impact will deepen with every passing year.",
      "🌳 For People: Strengthening the Bonds of Community",
      "At its core, this initiative was about collaboration. Umuganda, Rwanda’s cherished tradition of community work, provided the perfect vehicle to strengthen public-private partnerships. The enthusiastic participation of the Community Policing Unit and local residents was a testament to what can be achieved when we work hand-in-hand. The immediate goal was to enhance the well-being of everyone who uses the campus, creating a beautiful, shaded, and peaceful environment for years to come. But more than that, the act of planting together planted seeds of shared ownership and collective pride.",
      "🌍 For Planet: Building a Resilient Local Ecosystem",
      "True to the Congress’s environmental focus, every plant was chosen for its ecological role. By introducing native shade trees like Imisave, Colton, and the Elephant Palm, we are combating soil erosion, improving air quality, and contributing to local climate regulation. The inclusion of flowering plants and bushes was a deliberate strategy to support local biodiversity—providing essential habitat for bees and other pollinators, which are the unsung heroes of a healthy ecosystem. This is not just landscaping; it is ecological restoration in action.",
      "💚 For Profit: Planting Seeds of Future Prosperity",
      "The \"Profit\" pillar of the Congress theme is about creating tangible, long-term economic benefits for local communities. That is why our selection of fruit trees—oranges, mangoes, and avocados—was so critical. In a few short years, these trees will begin to bear fruit, providing a future source of essential nutrition for families. Any surplus can be sold at local markets, creating a sustainable, supplemental income stream for the community. This initiative directly answers the Congress’s call for \"boosting the incomes of smallholder farmers\" by turning a public space into a productive asset.",
      "A Living Legacy",
      "This project was made possible through the generous support of our funding partners, Global Green Project CBC, and the unwavering commitment of our local partners. We extend our deepest gratitude to the District Police Commander, Gatsibo District, SP Alex Niyomugabo, and the entire community for their invaluable support and tireless energy.",
      "The \"Umuganda for Our Future\" project is far more than a one-day event. It is a living legacy. It serves as an educational site for the community, a practical demonstration of how global principles can create local impact. It is a testament to the Here For Hope Foundation’s core belief: that by planting hope today, we are growing a more resilient, prosperous, and sustainable future for Rwanda—one tree at a time.",
      "Join us in nurturing this future. Together, we can continue to turn global conversations into local action."
    ]
  },
  '12': {
    title: "From Kayonza to COP29: Amplifying the Voices of Rwanda's Next Generation",
    subtitle: "KAYONZA, RWANDA",
    date: "August 15, 2024",
    author: "H4H Team",
    category: "Youth",
    image: "https://lh3.googleusercontent.com/d/1P_jUVYO4GGjgALn0wiS38KKmLf6WirVz",
    gallery: [
      "https://lh3.googleusercontent.com/d/1P_jUVYO4GGjgALn0wiS38KKmLf6WirVz",
      "https://lh3.googleusercontent.com/d/1PPMt_CRHuls_q7Vs01x0ijHW144WVHs0",
      "https://lh3.googleusercontent.com/d/1AiOBotag2eUyzsAqgymBPTlV--o6iiVa",
      "https://lh3.googleusercontent.com/d/1UzMkzqzeMNZqXDn357rIesUEhbei3RGp",
      "https://lh3.googleusercontent.com/d/1vuxqYX75UzaYmrr3ZRUOcrcUJQvN_HXH",
      "https://lh3.googleusercontent.com/d/1mSkHVKiD2YbXT7qRRUIiJt6lReU60jpk"
    ],
    content: [
      "KAYONZA, RWANDA – In the Eastern Province of Rwanda, where changing rainfall patterns and rising temperatures are not abstract concepts but daily realities, a powerful movement is taking shape. It is not being led by politicians or global delegates, but by the very people whose future hangs in the balance: the children and youth of Kayonza.",
      "On 15th August 2024, the Global Green Project (CBC) and the Here For Hope Foundation joined forces to host the \"Children and Youth for Climate Change Forum,\" a groundbreaking event designed to transform young voices into tangible climate action. With the world's attention turning toward COP29 in Azerbaijan, this forum served as a vital reminder that while global agreements set the stage, lasting change is rooted in local communities.",
      "Bridging the Gap Between Global Ambition and Local Action",
      "This forum was conceived with a clear understanding that the climate crisis demands action at every level. The theme of COP29, \"enhance ambition and enable action\" In Solidarity for a Green World, provided the perfect framework. As COP29 President-Designate H.E. Mukhtar Babayev aptly stated, \"Azerbaijan can help build the bridge, but we all need to walk across it. In fact, we need to start running.\"",
      "In Kayonza, we decided to run.",
      "The forum brought together young minds to discuss the pressing climate issues facing their communities, from deforestation and soil degradation to the urgent need for sustainable agriculture. But this was not a passive lecture. It was a dynamic, creative, and deeply engaging platform designed to unlock the potential of the next generation.",
      "A Day of Creativity, Dialogue, and Action",
      "The event was structured around four core pillars that directly aligned with both local needs and the COP29 agenda:",
      "🌱 Raising Awareness Through Talent: The forum featured a vibrant Talent Show, where children and youth used music, art, poetry, and drama to express their understanding of climate change. A young poet's verse about a dying river or a student's painting of a lush, green hillside can communicate more powerfully than any policy document. These creative expressions are now being shared across social media, spreading awareness and inspiring others to join the movement.",
      "🌳 Promoting Climate Smart Agriculture: In a region where agriculture is the backbone of life, adaptation is key. Interactive discussion panels explored practical solutions like afforestation initiatives and the adoption of renewable energy. Participants learned how planting trees can restore degraded land and how protecting forests is essential for regulating water cycles and preventing erosion. A symbolic tree planting activity saw young hands placing saplings into the earth—a direct, personal commitment to a greener future.",
      "💰 Advocating for Climate Finance: The forum demystified the complex world of climate finance, explaining the importance of the new collective quantified goal (NCQG) for climate funding and how it connects to community-driven projects. Young participants discussed how financial resources, if channeled correctly, could support their own ideas for green enterprises and sustainable livelihoods. They understood that money alone is not the solution, but it is the fuel that can power local innovation.",
      "🤝 Empowering Youth and Women: A central goal was to inspire a sense of agency. By engaging youth and women as key players, the forum fostered the belief that they are not just victims of climate change, but powerful agents of solutions. Sessions focused on leadership, advocacy, and the practical steps they can take to lead climate action in their own homes, schools, and villages.",
      "A Legacy of Hope and Action",
      "The forum yielded exactly what it set out to achieve:",
      "Increased Awareness: Participants left with a heightened understanding of climate change and their critical role in addressing it.",
      "Enhanced Skills: Young people gained practical knowledge about climate-smart agriculture, advocacy, and project development.",
      "Community Engagement: The event strengthened the bond between community members, local organizations, and the global climate agenda, proving that international goals must be translated into local realities.",
      "As the UNFCCC Executive Secretary Simon Stiell reminds us, COP29 \"is humanity's best hope to avert the global climate crisis, and spread the huge benefits of decarbonization and climate resilience.\" The Children and Youth for Climate Change Forum was our contribution to that hope.",
      "A Call to Our Donors and Partners",
      "This forum was a success because of the belief that investing in youth is the most powerful investment we can make. But this is just the beginning. These young advocates need continued support to turn their ideas into action—whether it's starting school tree nurseries, launching community awareness campaigns, or developing small-scale renewable energy projects.",
      "We extend our deepest gratitude to the Global Green Project (CBC) for their partnership and to every volunteer and participant who made this day unforgettable.",
      "Together, we are not just preparing the next generation for the future; we are empowering them to build it.",
      "Join us in nurturing these young leaders. Support the Here For Hope Foundation as we continue to plant hope and grow futures—from the hills of Kayonza to the global stage."
    ]
  },
  '13': {
    title: "From the Hills of Rwanda to the Global Stage: Nourishing Children and the Planet",
    subtitle: "EASTERN PROVINCE, RWANDA",
    date: "March 9, 2026",
    author: "H4H Team",
    category: "Success Stories",
    image: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auhref=format&fit=crop&q=80&w=1200&h=600",
    content: [
      "It began with a simple, heartbreaking question: \"Are we going to die of hunger like Auntie?\" This question, asked by a child in Rwanda's Eastern Province, encapsulates the daily reality for far too many families. It is a question that the Here For Hope Foundation is determined to answer with action, innovation, and an unshakeable belief in a better future.",
      "We are thrilled to share a significant step in that journey. Recently, our team had the honour of participating in the Global Plant-Based School Food Network meeting, a virtual gathering of changemakers from around the world. Facilitated by the dedicated teams at ProVeg International-UK, with inspiring participants like Friends of the Earth, the meeting was a powerful reminder that our work in Rwanda is part of a global movement.",
      "We extend our deepest gratitude to the facilitators, Colette Fox and Yuna Lee, for creating a space that was both energizing and reaffirming. We left the meeting more convinced than ever that the path to a healthy future lies in advocating for nutritious, sustainable school meals for every child. It is a mission that aligns perfectly with our work on the ground in Rwanda's Eastern Province—the \"Land of a Thousand Hills.\"",
      "The Urgent Context: Why School Meals Matter in Eastern Province",
      "Rwanda is a nation of remarkable progress, having rebuilt itself with resilience and vision since the 1994 Genocide against the Tutsi. The government has prioritized education and sustainable growth. However, the Eastern Province, where we focus our efforts, faces a unique and urgent crisis.",
      "Climate change is not a future threat here; it is a daily reality. Increased droughts and floods over the past decade have severely impacted agriculture, leading to food insecurity and malnutrition. For children, this creates an impossible barrier to education. A hungry child cannot concentrate in class. Malnutrition leads to stunted growth, reduced cognitive development, and ultimately, increased school dropout rates. The cycle of poverty tightens its grip.",
      "Sowing Seeds of Change: Our School Feeding Initiatives",
      "At Here For Hope, we believe that a plate of food is also a lesson in hope. That's why we are implementing practical, sustainable solutions that address both immediate hunger and long-term resilience.",
      "We have established school vegetable gardens in three primary schools, including EP-Gisubizo Primary School. These gardens are living classrooms. They provide a sustainable source of fresh, nutritious vegetables for school meals while teaching students hands-on agricultural skills and the importance of nutrition.",
      "Complementing this, our Beans Supply Program ensures a consistent source of protein for growing children. Beans are a vital, affordable protein that addresses the deficiency in children's diets, improving their overall health and giving them the strength to learn and play.",
      "These initiatives are a direct application of the principles of the Belem Declaration on Plant-Rich Diets, of which we are a proud member. By promoting plant-rich diets, we are not only improving nutrition but also supporting sustainable agricultural practices and reducing the environmental impact of food systems.",
      "The \"GREEN EAST DEAL\": A Vision for 2030",
      "Our participation in the Global Plant-Based School Food Network has only strengthened our resolve to scale this impact. We have a bold, five-year strategic vision we call the \"GREEN EAST DEAL.\"",
      "By 2030, we aim to expand our school feeding and climate education initiatives across all seven districts of the Eastern Province, reaching over 50,000 children. Our goal is to establish a sustainable, climate-resilient food system that supports education while building community capacity.",
      "But we cannot do this alone. Our immediate goal is to partner with two additional schools, providing a consistent supply of beans for one full year. This single act will benefit approximately 1,200 more children, giving them the nutrition they need to stay in school and build a better future.",
      "A Call to Action: Join Us in Nourishing the Future",
      "The question posed by that child—\"Are we going to die of hunger?\"—deserves only one answer: a resounding \"No.\" But that answer requires action. It requires partners who share our vision of a Rwanda where every child has the nutrition they need to learn, grow, and thrive.",
      "There are many ways to walk this path with us:",
      "Sponsor a School Garden: Help us establish sustainable food sources that provide fresh vegetables year-round.",
      "Support Our Bean Supply: Provide essential protein to growing children through our beans program.",
      "Scale Our Impact: Help us expand the \"GREEN EAST DEAL\" to reach more children across the Eastern Province.",
      "The global meeting reminded us that we are part of a worldwide community working towards the same goal: a healthier, more sustainable planet for our children. Now, we invite you to join us in turning that global vision into local reality.",
      "Contact us today to learn more about partnership opportunities. Together, we can nourish their bodies, their minds, and their futures."
    ]
  },
  '14': {
    title: "From the Ambassador's Residence to the Frontlines: A Call to Action for Rwanda's Most Vulnerable",
    subtitle: "KIGALI, RWANDA",
    date: "June 24, 2025",
    author: "H4H Team",
    category: "Success Stories",
    image: "https://lh3.googleusercontent.com/d/1DSR7BZYOhnIkRJ9SD6mnuJnGTSA09Fug",
    videoUrl: "https://www.youtube.com/watch?v=1RCQCt2fwfk",
    videoLabel: "WATCH THE DEMO DAY",
    hideHeroText: true,
    content: [
      "On a cool Tuesday evening in Kigali, amidst the elegant surroundings of the German Ambassador's Residence, a different kind of diplomacy was at work. It was the diplomacy of hope, of grassroots action, and of unwavering commitment to the most vulnerable. The Here For Hope Foundation was profoundly honoured to be invited to present our 2024-2025 Annual Report to a distinguished gathering of ambassadors, diplomats, and development leaders—a testament to the power of partnerships in driving real change.",
      "We extend our deepest gratitude to His Excellency the German Ambassador for hosting this critical dialogue and to the German Cooperation whose steadfast partnership has made so much of our work possible. We also acknowledge the energy and support provided by Impact Hub Kigali, led by Managing Director Alejandro Jiménez, and we stand in solidarity with fellow grassroots organizations like Sustainable Village Foundation, Begerana Jabiro NGO, and Tunjanemo MVT, who share our mission. A special thank you to the Head of Cooperation for organizing this transformative event.",
      "Why This Gathering Matters—Now",
      "We did not come to the Ambassador's Residence with polished speeches alone. We came armed with data, with stories, and with an urgent message: the time for collective action is not tomorrow—it is today.",
      "As our presentation made clear, the Eastern Province of Rwanda—the \"Land of a Thousand Hills\"—is on the frontlines of a climate crisis that is already devastating families and children. The data from our report paints a stark picture:",
      "Climate Change Impact: Increased droughts and floods over the past decade have severely affected agriculture, leading to food shortages.",
      "Human Toll: Children ask heart-wrenching questions like, \"Are we going to die of hunger like Auntie?\" Hunger leads to poor concentration, stunted growth, increased dropout rates, and a cycle of poverty that tightens with each generation.",
      "Educational Barriers: School dropout rates in the Eastern Province have been climbing, with hunger as a primary driver.",
      "But within this challenging context, we also shared a story of hope—a story of what is possible when communities are empowered and when global partnerships translate into local action.",
      "Sowing Seeds of Change: Our 2024-2025 Impact",
      "Thanks to the support of partners like German Cooperation, this past year has been one of tangible achievement. We have been implementing innovative, sustainable solutions that address both immediate hunger and long-term resilience:",
      "School Vegetable Gardens: We have established thriving gardens in three primary schools, including EP-Gisubizo Primary School. These are not just sources of fresh vegetables; they are living classrooms where students learn about nutrition and sustainable agriculture.",
      "Beans Supply Program: Recognizing beans as a vital source of protein, our program ensures a consistent supply to supplement school meals, directly addressing protein deficiency and improving children's health and cognitive development.",
      "These initiatives are guided by our commitment to the Belem Declaration on Plant-Rich Diets, ensuring that our work promotes both human and planetary health.",
      "The Future Impact: Turning a Conversation into a Movement",
      "As we stood in the Ambassador's Residence, presenting our report to such a distinguished audience, we felt the weight of the moment—and the immense potential it holds. This event was far more than a presentation. It was a catalyst. And its future impact will be felt for years to come.",
      "This gathering will accelerate our \"GREEN EAST DEAL\"—our five-year strategic plan to scale our school feeding and climate education initiatives across all seven districts of the Eastern Province, reaching over 50,000 children by 2030. The dialogue we initiated with ambassadors and development leaders will open doors to new partnerships, new resources, and new opportunities to build a climate-resilient food system that supports education.",
      "The connections forged here—with German Cooperation, with Impact Hub Kigali, with fellow grassroots NGOs—will create a powerful network of action. We will move forward together, sharing knowledge, amplifying impact, and ensuring that no child in the Eastern Province goes to school hungry.",
      "As we reminded our audience that evening: \"When the most vulnerable suffer, we all move forward together—or not at all.\"",
      "A Call to Action",
      "The evening at the German Ambassador's Residence has ended, but our work continues with renewed energy and expanded vision. We invite you to:",
      "🔍 Explore our Annual Report to see the full scope of our impact.",
      "🤝 Discover partnership opportunities and join us in this critical mission.",
      "🌱 Join us in sowing seeds of hope for future generations.",
      "The climate crisis is here. The time for action is now. But with partners like you, we can ensure that the children of Rwanda's Eastern Province have the nutrition they need to learn, grow, and build a brighter future.",
      "Contact us today. Let's turn commitments into action—together."
    ]
  },
  '15': {
    title: "A Landmark Endorsement: REMA Partners with Here For Hope to Scale Climate Resilience in Eastern Province",
    subtitle: "KIGALI, RWANDA",
    date: "August 6, 2025",
    author: "H4H Team",
    category: "Success Stories",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auhref=format&fit=crop&q=80&w=1200&h=600",
    content: [
      "In the world of grassroots development, few validations carry as much weight as an endorsement from a national authority. It signifies trust, credibility, and the alignment of local action with national strategy. That is why we are thrilled to announce a landmark moment for the Here For Hope Foundation.",
      "On 6th August 2025, we received an official communication from the Rwanda Environment Management Authority (REMA) —the government body responsible for environmental protection and climate action in Rwanda. In a letter addressed to our Executive Director, BIGIRIMANA Feston, REMA formally expressed its willingness to collaborate with our foundation to enhance climate resilience in the Eastern Province.",
      "![Partnership Infographic](https://images.unsplash.com/photo-1460925895917-afdab827c52f?auhref=format&fit=crop&q=80&w=1200&h=600)\n\n*Our partnership framework with REMA focuses on technical advisory, scientific guidance, and national alignment.*",
      "The Letter: A Recognition of Impact",
      "The correspondence, referenced as N°.:1342/AMEAMU/2025, was a response to our request for collaborative engagement. In it, REMA states:",
      "\"The Rwanda Environment Management Authority (REMA) commends the Here for Hope Foundation for its commitment to promoting climate resilience through scalable reforestation, agroforestry practices, and community-driven climate initiatives in the region. We are pleased to express REMA's willingness to collaborate by offering technical support, particularly through advisory services and the provision of relevant expertise to support the effective implementation of your project.\"",
      "This is not merely a letter of support. It is a formal commitment from the highest environmental authority in the nation to walk alongside us in our mission.",
      "Why This Matters: The Power of Partnership",
      "For our donors and partners, this endorsement carries profound significance:",
      "🇷🇼 National Credibility: REMA's recognition validates that our work meets national standards and contributes directly to Rwanda's environmental goals. It positions Here For Hope as a trusted, vetted partner for anyone seeking to invest in sustainable development in Rwanda.",
      "🌱 Enhanced Technical Capacity: Through this collaboration, our projects will benefit from REMA's technical expertise and advisory services. This means our reforestation efforts, agroforestry initiatives, and climate resilience programs will be implemented with the highest level of scientific and technical guidance available in the country.",
      "🤝 Amplified Impact: With REMA's support, we can scale our initiatives more effectively, ensuring that every tree planted and every community trained contributes to a larger, nationally-coordinated effort to combat climate change.",
      "Connecting the Dots: From Global Stages to National Validation",
      "This endorsement did not happen in isolation. It is the result of years of consistent, visible action and a growing reputation for impactful work.",
      "Just weeks before receiving this letter, our team was honoured to present our 2024-2025 Annual Report at the German Ambassador's Residence in Kigali, engaging with diplomats and development leaders about our climate action journey. Earlier in the year, we participated in the Global Plant-Based School Food Network meeting, connecting our school feeding initiatives to a worldwide movement for sustainable nutrition. And in August 2024, we hosted the Children and Youth for Climate Change Forum in Kayonza, empowering the next generation to become climate leaders.",
      "Now, with REMA's official partnership, all of these efforts are unified under the umbrella of national recognition. The foundation that has been planting hope in the hills of Eastern Province is now a formally recognized partner in Rwanda's environmental future.",
      "The Road Ahead: A Vision Realized",
      "REMA's technical support will be instrumental as we advance our flagship initiative: the \"GREEN EAST DEAL.\" This five-year strategic plan aims to scale our school feeding and climate education initiatives across all seven districts of the Eastern Province, reaching over 50,000 children by 2030.",
      "With REMA's advisory services, our reforestation and agroforestry practices will be optimized for maximum ecological impact. Our community-driven climate initiatives will be aligned with national biodiversity and climate resilience strategies. And our school gardens will serve as demonstration sites for best practices in sustainable land use.",
      "A Call to Our Donors and Partners",
      "This endorsement from REMA is a testament to what is possible when dedicated partners invest in grassroots action. It is a signal that Here For Hope is not just a local NGO, but a nationally recognized force for environmental and social good.",
      "We invite you to join us at this pivotal moment. With REMA's technical backing and your financial support, we can turn the \"GREEN EAST DEAL\" from a vision into a reality. Together, we can ensure that the children of Eastern Province inherit not only a healthy education but a healthy planet.",
      "Contact us today to learn how you can be part of this nationally endorsed mission.",
      "Here For Hope Foundation\nEmail: hereforhopefoundation@gmail.com\nPhone: +250 787 192 428",
      "\"When the most vulnerable suffer, we all move forward together—or not at all.\""
    ]
  }
};

// BlogDetail component
export default function BlogDetail() {
  const { id } = useParams() as { id: string };
  const router = useRouter();
  const [selectedImage, setSelectedImage] = React.useState<string | null>(null);
  const post = id ? blogPostsData[id] : null;

  if (!post) {
    if (typeof window !== 'undefined') {
      router.push('/blog');
    }
    return null;
  }

  return (
    <div className="pt-24 min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className={cn(
            "w-full h-full object-cover",
            post.objectPosition || "object-center"
          )}
          referrerPolicy="no-referrer"
        />
        {!post.hideHeroText && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
            <div className="absolute inset-0 flex items-end pb-16">
              <div className="max-w-5xl mx-auto px-6 text-white">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <span className="inline-block px-4 py-1 bg-nature text-white text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                    {post.category}
                  </span>
                  <h1 className="text-4xl md:text-6xl font-display font-bold mb-6 leading-tight">
                    {post.title}
                  </h1>
                  
                  {post.videoUrl && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 }}
                      className="mb-8"
                    >
                      <a 
                        href={post.videoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-3 bg-nature hover:bg-white hover:text-nature text-white px-8 py-4 rounded-full font-bold transition-all group shadow-xl shadow-nature/20"
                      >
                        <div className="w-10 h-10 bg-white/20 group-hover:bg-nature/10 rounded-full flex items-center justify-center transition-colors">
                          <Play size={20} fill="currentColor" />
                        </div>
                        {post.videoLabel || "WATCH FULL INTERVIEW"}
                      </a>
                    </motion.div>
                  )}

                  <div className="flex items-center gap-6 text-white/80">
                    <div className="flex items-center gap-2">
                      <Calendar size={18} />
                      <span>{post.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <User size={18} />
                      <span>{post.author}</span>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Content Section */}
      <section className="py-20 px-6">
        <div className="max-w-3xl mx-auto">
          {post.hideHeroText && (
            <div className="mb-16">
              <span className="inline-block px-4 py-1 bg-nature/10 text-nature text-xs font-bold uppercase tracking-widest rounded-full mb-6">
                {post.category}
              </span>
              <h1 className="text-4xl md:text-6xl font-display font-bold mb-8 text-primary leading-tight">
                {post.title}
              </h1>
              
              <div className="flex flex-wrap items-center gap-8 mb-12 text-slate-400 border-y border-slate-100 py-6">
                <div className="flex items-center gap-2">
                  <Calendar size={18} className="text-nature" />
                  <span className="text-sm font-bold uppercase tracking-widest">{post.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User size={18} className="text-nature" />
                  <span className="text-sm font-bold uppercase tracking-widest">{post.author}</span>
                </div>
                {post.videoUrl && (
                  <a 
                    href={post.videoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-nature font-bold hover:text-primary transition-colors"
                  >
                    <Play size={18} fill="currentColor" />
                    <span className="text-sm uppercase tracking-widest">{post.videoLabel || "WATCH FULL INTERVIEW"}</span>
                  </a>
                )}
              </div>
            </div>
          )}
          <Link 
            href="/blog" 
            className="inline-flex items-center gap-2 text-nature font-bold mb-12 hover:gap-3 transition-all"
          >
            <ArrowLeft size={20} />
            Back to News
          </Link>

          {post.subtitle && (
            <div className="text-sm font-bold text-slate-400 uppercase tracking-[0.2em] mb-8">
              {post.subtitle}
            </div>
          )}

          <div className="prose prose-lg max-w-none">
            {post.content.map((paragraph: string, idx: number) => (
              <div key={idx} className="text-slate-600 leading-relaxed mb-8 text-lg">
                <Markdown>{paragraph}</Markdown>
              </div>
            ))}
          </div>

          {/* Gallery Section - Carousel Implementation */}
          {post.gallery && post.gallery.length > 0 && (
            <div className="mt-16">
              <h3 className="text-2xl font-display font-bold text-primary mb-8">Visit Gallery</h3>
              <div className="relative group">
                <div className="flex overflow-x-auto snap-x snap-mandatory gap-6 pb-8 no-scrollbar">
                  {post.gallery.map((img: string, idx: number) => (
                    <motion.div 
                      key={idx}
                      initial={{ opacity: 0, scale: 0.95 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      onClick={() => setSelectedImage(img)}
                      className="relative flex-none w-[85%] md:w-[70%] aspect-[16/9] overflow-hidden rounded-3xl shadow-xl cursor-pointer snap-center"
                    >
                      <img 
                        src={img} 
                        alt={`Gallery image ${idx + 1}`} 
                        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                        <span className="text-white font-bold text-sm tracking-widest uppercase">
                          View Full Image
                        </span>
                      </div>
                    </motion.div>
                  ))}
                </div>
                
                {/* Swipe Indicator for Mobile */}
                <div className="flex justify-center gap-2 mt-4 md:hidden">
                  {post.gallery.map((_: string, idx: number) => (
                    <div key={idx} className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                  ))}
                </div>
                
                <p className="text-slate-400 text-sm mt-4 italic flex items-center gap-2">
                  <span className="w-8 h-[1px] bg-slate-200" />
                  Swipe to explore more images from this event
                </p>
              </div>
            </div>
          )}

          {/* Share Section */}
          <div className="mt-16 pt-12 border-t border-slate-100">
            <div className="flex flex-col md:flex-row justify-between items-center gap-8">
              <div className="flex items-center gap-4">
                <span className="font-bold text-primary">Share this story:</span>
                <div className="flex gap-2">
                  <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-nature hover:text-white transition-all">
                    <Facebook size={18} />
                  </button>
                  <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-nature hover:text-white transition-all">
                    <Twitter size={18} />
                  </button>
                  <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-nature hover:text-white transition-all">
                    <Linkedin size={18} />
                  </button>
                  <button className="p-2 rounded-full bg-slate-100 text-slate-600 hover:bg-nature hover:text-white transition-all">
                    <Share2 size={18} />
                  </button>
                </div>
              </div>
              <div className="flex gap-4">
                {post.category && (
                  <span className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
                    #{post.category.replace(' ', '')}
                  </span>
                )}
                <span className="px-4 py-2 bg-slate-100 text-slate-600 rounded-full text-sm font-medium">
                  #RwandaClimate
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Posts CTA */}
      <section className="py-20 bg-slate-50 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-display font-bold text-primary mb-12">More from Here For Hope</h2>
          <Link 
            href="/blog"
            className="inline-block bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-nature transition-all"
          >
            Explore All Stories
          </Link>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-5xl w-full h-full flex items-center justify-center"
          >
            <img 
              src={selectedImage} 
              alt="Gallery Preview" 
              className="max-w-full max-h-full object-contain rounded-lg"
              referrerPolicy="no-referrer"
            />
            <button 
              className="absolute top-0 right-0 m-4 text-white hover:text-nature transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
