import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Shield } from "lucide-react";

export default function PrivacyNotice() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        {/* Hero Section */}
        <section className="relative py-16 bg-gradient-to-br from-primary/10 via-background to-primary/5">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                Privacy Notice
              </h1>
              <p className="text-muted-foreground">
                Your privacy is important to us
              </p>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 bg-background">
          <div className="max-w-4xl mx-auto px-6">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Card>
                <CardContent className="p-8 md:p-12 space-y-8">
                  <div className="prose prose-slate max-w-none">
                    <p className="text-muted-foreground leading-relaxed">
                      Alamine respects your concerns about privacy. This Privacy Notice applies to personal information that Alamine, Inc. and its affiliates ("we," "us," or "Alamine") collect on the Alamine website ("the Site"). This Privacy Notice describes the types of personal information we collect, how we use the information, with whom we share it, and the choices you can make about our use of the information. We also describe here the measures we take to protect the security of your personal information and how you can contact us about our privacy practices.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Information We Collect
                    </h2>
                    
                    <h3 className="font-semibold text-xl mt-6 mb-3">In General</h3>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      The types of personal information we collect on the Site include:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Contact information (such as your name, postal address, email address, and telephone numbers)</li>
                      <li>Payment information (such as payment card details and billing address)</li>
                      <li>Gender</li>
                      <li>Date of birth</li>
                      <li>Information on dependents and spouses</li>
                      <li>If you have participated in any of Alamine's programs, information about your participation, education, and work history (such as job title and organization name), health/medical information, race/ethnic origin, nationality, and government ID, as well as any other information relevant to maintaining your connection with the Alamine community</li>
                      <li>If you apply for employment with Alamine, information about your education, work history (such as job title and name of organization), ID or passport number, résumé, age, legal work status, and certain criminal record information, as permitted by law</li>
                      <li>Any information you may provide when you fill out a "Contact Us" form on the Site</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      In most cases, we will collect personal information directly from you. However, in certain cases, we may collect data from other sources, such as referees, event patrons, and partners like universities.
                    </p>

                    <h3 className="font-semibold text-xl mt-6 mb-3">Information Collected by Automated Means</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      When you visit the Site, we may automatically collect certain information about your use of the Site through cookies, web beacons, and other similar technologies. This information may include general details such as your IP address, device information, browsing behavior, and other non-personally identifiable data that help us understand how visitors interact with our Site.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      These technologies help us to improve the functionality of the Site, analyze trends, personalize your experience, and gather aggregate data about the performance of our content.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      How We Use the Information We Collect
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      We may use the information we obtain about you to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Communicate with you about news, events, and alerts</li>
                      <li>Process and collect payments and donations</li>
                      <li>Process your registration for events or participation in Alamine programs</li>
                      <li>Process employment applications and manage our employment relationship</li>
                      <li>Process, evaluate, and respond to your requests and inquiries</li>
                      <li>Protect against and prevent fraud, unauthorized transactions, claims, and other liabilities</li>
                      <li>Comply with and enforce applicable legal requirements, industry standards, and our policies and terms</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      Where required by applicable law, we will obtain your consent to send you marketing communications about our services and activities and to invite you to events or participate in surveys.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      In addition, we use information collected online through cookies, web beacons, and other automated means to:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground mt-3">
                      <li>Customize our visitors' experience on the Site</li>
                      <li>Help diagnose technical and service problems</li>
                      <li>Administer the Site</li>
                      <li>Gather demographic information about our visitors</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      We also may use the information we collect in other ways for which we provide specific notice at the time of collection.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Sharing of Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      We do not disclose personal information we obtain about you, except as described in this Privacy Notice and as otherwise permitted by applicable law. We may share your personal information:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>With service providers who perform services on our behalf (e.g., web hosting, analytics, email management, payment platforms, IT services, etc.). These service providers are authorized to use personal information only as necessary to perform services on our behalf or to comply with legal requirements.</li>
                      <li>If we believe we are required to do so by law or legal process</li>
                      <li>To law enforcement authorities or other government officials, when necessary</li>
                      <li>When we believe disclosure is necessary or appropriate to prevent harm or financial loss</li>
                      <li>In connection with an investigation of suspected fraudulent or illegal activity</li>
                      <li>With your consent or for other purposes, as specified</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      All service providers have entered into legally binding agreements requiring them to use personal information only as necessary to perform services on our behalf and to maintain appropriate data security and confidentiality.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Your Rights and Choices
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      You may have certain rights regarding the personal information we maintain about you. These rights may include:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>Accessing or updating the personal information we maintain about you</li>
                      <li>Requesting correction, amendment, deletion, or blocking of your information</li>
                      <li>Withdrawing any consent previously provided</li>
                      <li>Objecting to the processing of your personal information</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      To exercise these rights, please contact us as indicated below.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Data Transfers
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We may transfer the personal information we collect about you to countries other than the country in which the information was originally collected. These countries may not have the same data protection laws as the country in which you provided the information. When we transfer your information to other countries, we will protect that information as described in this Privacy Notice and in accordance with applicable law.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Protection of Personal Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      We maintain appropriate safeguards to protect your personal information against accidental, unlawful, or unauthorized destruction, loss, alteration, access, disclosure, or use.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Links to Other Websites
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      The Site may contain links to other websites for your convenience and information. These websites may be operated by companies not affiliated with Alamine. We are not responsible for the content or privacy practices of these external websites.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Updates to Our Privacy Notice
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      This Privacy Notice may be updated periodically to reflect changes in our personal information practices. The date of the most recent revision will be indicated by the "Last updated" date at the bottom of this page.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Contact Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have any questions or comments about this Privacy Notice, or if you would like us to update information we have about you or your preferences, please contact us at:{" "}
                      <a href="mailto:info@alamineyouth.org" className="text-primary hover:underline">
                        info@alamineyouth.org
                      </a>
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      European Addendum: For Individuals Located in the European Economic Area, the United Kingdom, or Switzerland
                    </h2>
                    <p className="text-muted-foreground leading-relaxed mb-3">
                      For individuals located in the EEA, the UK, or Switzerland, the following provisions apply to the processing of your personal information:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 text-muted-foreground">
                      <li>The controller of your personal information is Alamine, Inc.</li>
                      <li>We rely on legal bases such as your consent, the necessity of processing for contractual purposes, compliance with legal obligations, or legitimate interests to process your personal information.</li>
                      <li>Certain types of personal information we process (e.g., health information, race/ethnic origin) are considered sensitive. We will only process these types of information in accordance with applicable law.</li>
                      <li>We may transfer personal information to countries outside the EEA, UK, or Switzerland, including the United States, in accordance with applicable data protection laws.</li>
                    </ul>
                    <p className="text-muted-foreground leading-relaxed mt-4">
                      For further information on your rights, or to exercise them, please contact us as outlined in the "CONTACT INFORMATION" section.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
