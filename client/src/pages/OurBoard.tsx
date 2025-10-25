import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BoardMemberCard from "@/components/BoardMemberCard";
import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";

export default function OurBoard() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const boardMembers = [
    {
      name: "Layan Quba",
      title: "Executive Chair",
      image: "https://alamineyouth.org/wp-content/uploads/2025/06/Layan-Quba.png",
      linkedin: "https://linkedin.com/in/laquba/",
      email: "layan@alamineyouth.org",
      bio: "Layan has nearly two decades of experience guiding global organizations through complex business and technology transformation. She brings deep expertise in corporate strategy, enterprise innovation and large-scale digital change, helping guide executive teams align priorities and invest in technologies that drive impact.\n\nKnown for bridging vision and execution, Layan has partnered with C-suite leaders to drive mission-critical initiatives and foster organizational agility. Her work spanned multiple industries and markets, with a consistent focus on building resilient, future-ready enterprises in a dynamic digital landscape.\n\nBeyond her consulting and technology career, Layan has been a dedicated mentor and advocate for youth. She has guided university students from diverse backgrounds through their personal journeys, and helped them navigate education and career choices with confidence and clarity."
    },
    {
      name: "Marwan Juma",
      title: "Board Member",
      image: "https://alamineyouth.org/wp-content/uploads/2025/05/Ellipse-124.png",
      linkedin: "https://linkedin.com/in/marwanjuma23/",
      email: "Mjuma@alamineyouth.org",
      bio: "An executive and board leader with over three decades of experience, Marwan has shaped Jordan's corporate and technology sectors, driving digital transformation, governance excellence, and economic development across public and private institutions.\n\nHe has served as Chairman and CEO of leading firms, including dot.jo, Jordan's premier web and mobile development company, and Kinz, the country's largest corporate data provider. From 2009 to 2011, he served as Jordan's Minister of Information and Communications Technology, where he advanced national IT policy, attracted international investment, and strengthened Jordan's digital economy.\n\nMarwan is a seasoned board leader, currently holding leadership roles across banking, investment, technology, and education sectors. His expertise spans corporate strategy, financial management, and governance.\n\nHe is a recipient of Jordan's Centennial Medal, awarded by His Majesty King Abdullah II for contributions to economic and ICT sector development.",
      affiliations: [
        "Chairman, Oasis500",
        "Chairman, Kasih Food Production Company",
        "Vice Chairman, Capital Invest",
        "Vice President, Princess Sumaya University for Science & Technology",
        "Vice Chairman, King Abdullah Center for Excellence",
        "Vice President, Jordan Football Association",
        "Board Member, Jordan Capital and Investment Fund",
        "Board Member, Jordan French Insurance Company",
        "Senior Advisor, DAI"
      ]
    },
    {
      name: "Jean Gilson",
      title: "Board Member",
      image: "https://alamineyouth.org/wp-content/uploads/2025/06/Jean.png",
      linkedin: "https://linkedin.com/in/jean-meinhard-gilson-309b6a6",
      email: "Jgilson@alamineyouth.org",
      bio: "Jean is an influential leader in the international development sector with four decades of experience spanning global development, public policy, and banking across both developed and emerging markets.\n\nShe served as Senior Vice President of Global Strategy at DAI, where she was one of six executives driving the firm's strategy, global branding, advocacy, innovation, strategic marketing, and expansion in corporate sustainability. She also led key initiatives in talent development, alumni network creation, product innovation, strategic partnerships, and mergers and acquisitions. Earlier, Jean spearheaded DAI's expansion in Eastern Europe, introducing socially responsible privatization in finance and commercial services.\n\nIn 2000, Jean became USAID's first representative in Hanoi, where she established USAID's presence in Vietnam, laying the groundwork for what later became a full USAID mission. She later served as Senior Policy Advisor to the Millennium Challenge Account Secretariat.\n\nJean holds a master's degree in international law and economics from the Fletcher School of Law and Diplomacy, an M.B.A. equivalency certificate from the First National Bank of Chicago, and a bachelor's degree from Georgetown University.",
      affiliations: [
        "(Former) Executive Chair, MicroVest",
        "(Former) Co-chairman, IntraHealth International",
        "Board Member, Society for International Development (SID), Washington, D.C. Chapter",
        "Member, Programs Advisory Council, Trees for the Future",
        "Member, Governing Council of SID-International, Rome"
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <section className="py-24 bg-gradient-to-b from-primary/10 to-background">
          <div className="max-w-6xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h1 className="font-serif text-5xl md:text-6xl font-bold mb-6">
                Our <span className="text-primary">Board</span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-8 leading-relaxed">
                Our mission is to <strong className="text-foreground">unleash the leadership potential</strong> of crisis-impacted youth of the Levant through education and personal growth support
              </p>
            </motion.div>
          </div>
        </section>

        <section className="py-24 bg-background" ref={ref}>
          <div className="max-w-7xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                Meet Our Board Members
              </h2>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {boardMembers.map((member, index) => (
                <BoardMemberCard key={member.name} {...member} index={index} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
