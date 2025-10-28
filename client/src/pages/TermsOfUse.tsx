import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { FileText } from "lucide-react";

export default function TermsOfUse() {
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
                  <FileText className="w-8 h-8 text-primary" />
                </div>
              </div>
              <h1 className="font-serif text-4xl md:text-5xl font-bold mb-4">
                Terms of Use
              </h1>
              <p className="text-muted-foreground">
                Last updated on February 21st, 2025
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
                      These Terms of Use apply to www.alamine.org ("the Site"). Throughout the Site, the terms "we," "us," and "our" refer to Alamine.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Alamine offers the Site, including all information, tools, and services available on the Site, to you, the user, conditioned upon your acceptance of all the terms, conditions, policies, and notices stated here. Your use of the Site constitutes your agreement to these Terms of Use.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Accuracy, Completeness, and Timeliness of Information on the Site
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Alamine is not responsible if information made available on the Site is not accurate, complete, or current. The material on the Site is provided for general information only and should not be relied upon or used as the sole basis for making decisions without consulting primary, more accurate, more complete, or more timely sources of information. Any reliance on the material on the Site is at your own risk. The Site may contain certain historical information, which is necessarily not current and is provided for your reference only. We reserve the right to modify the contents of the Site at any time, but we have no obligation to update any information on the Site. You agree that it is your responsibility to monitor changes to the Site.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Use of Materials on the Site
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      All content on the Site (including, without limitation, text, design, graphics, logos, icons, images, audio clips, downloads, interfaces, code, and software, as well as the selection and arrangement thereof) is the exclusive property of and owned by Alamine, its licensors, or its content providers and is protected by copyright, trademark, and other applicable laws. You may access, copy, download, and print the material contained on the Site for your personal and non-commercial use, provided you do not modify or delete any copyright, trademark, or other proprietary notice that appears on the material you access, copy, download, or print. Any other use of content on the Site, including but not limited to modification, distribution, transmission, performance, broadcast, publication, uploading, licensing, reverse engineering, transfer or sale of, or the creation of derivative works from, any material, information, software, products, or services obtained from the Site, is expressly prohibited. You agree to abide by all additional restrictions displayed on the Site as they may be updated from time to time.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      Alamine reserves the right to remove any person from the Site or prohibit any person from using the Site for any reason whatsoever. Alamine, or its licensors or content providers, retain full and complete title to the material provided on the Site, including all associated intellectual property rights, and provide this material to you under a license that is revocable at any time in Alamine's sole discretion. Alamine neither warrants nor represents that your use of materials on the Site will not infringe rights of third parties not affiliated with Alamine.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      You may not use contact information provided on the Site for unauthorized purposes, including marketing. You may not use any hardware or software intended to damage or interfere with the proper working of the Site or to surreptitiously intercept any system, data, or personal information from the Site. You agree not to interrupt or attempt to interrupt the operation of the Site in any way. Alamine reserves the right, in its sole discretion, to limit or terminate your access to or use of the Site at any time without notice. Termination of your access or use will not waive or affect any other right or relief to which Alamine may be entitled at law or in equity.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Materials You Submit
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      You acknowledge that you are responsible for any material you may submit via the Site, including the legality, reliability, appropriateness, originality, and copyright of any such material. You may not upload to, distribute, or otherwise publish through the Site any content that (i) is confidential, proprietary, false, fraudulent, libelous, defamatory, obscene, threatening, invasive of privacy or publicity rights, infringing on intellectual property rights, abusive, illegal, or otherwise objectionable; (ii) may constitute or encourage a criminal offense, violate the rights of any party or otherwise give rise to liability or violate any law; or (iii) may contain software viruses, chain letters, mass mailings, or any form of "spam."
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      If you do submit material, and unless we indicate otherwise, you grant Alamine an unrestricted, nonexclusive, royalty-free, perpetual, irrevocable, and fully sublicensable right to use, reproduce, modify, adapt, publish, translate, create derivative works from, distribute, and display such material throughout the world in any media. You further agree that Alamine is free to use any ideas, concepts, or know-how that you or individuals acting on your behalf provide to Alamine. You represent and warrant that you own or otherwise control all the rights to the content you post.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Conduct on the Site
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      You may not use the Site for immoral, illegal, or unintended purposes. In consideration of your use of the Site, you agree to provide true, accurate, current, and complete information about yourself.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Links
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      The Site may contain links to other websites, some of which may be operated by Alamine and others by third parties. These links are provided as a convenience to you and as an additional avenue of access to the information contained therein. Different terms and conditions may apply to your use of any linked sites. Alamine is not responsible for any losses, damages, or other liabilities incurred as a result of your use of any linked sites.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Trademarks and Copyrights
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Trademarks, logos, and service marks displayed on the Site are registered and unregistered trademarks of Alamine, its licensors, or content providers, or other third parties. All of these trademarks, logos, and service marks are the property of their respective owners. Nothing on the Site shall be construed as granting any license or right to use any trademark, logo, or service mark displayed on the Site without the owner's prior written permission.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Disclaimer
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      YOUR USE OF THE SITE IS AT YOUR SOLE RISK. THE SITE IS PROVIDED ON AN "AS IS" AND "AS AVAILABLE" BASIS. ALAMINE DISCLAIMS ALL WARRANTIES OF ANY KIND, WHETHER EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Limitation of Liability
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      IN NO EVENT WILL ALAMINE, ITS AFFILIATES, OR THEIR LICENSORS, SERVICE PROVIDERS, EMPLOYEES, AGENTS, OFFICERS, OR DIRECTORS BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES ARISING OUT OF OR RELATED TO YOUR USE OF THE SITE.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Governing Law
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      These Terms of Use and your use of the Site are governed under the laws of the United States and Jordan, without regard to its conflict of law provisions.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Indemnification
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      To the fullest extent permitted by law, you agree to indemnify, defend, and hold harmless Alamine, its officers, directors, employees, and affiliates from and against any claims, liabilities, damages, losses, or expenses, including reasonable legal fees, arising out of or in any way connected with your use of our website, services, or any violation of these Terms.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Admissibility of Electronic Communications
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      You acknowledge and agree that all agreements, notices, disclosures, and other communications provided electronically satisfy any legal requirement that such communications be in writing. Your use of the website, including making donations or submitting applications, constitutes your consent to electronic transactions.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Third-Party Services Disclaimer
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Alamine may use third-party services for various functions. Your use of such services may be subject to their respective terms and policies.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Modification of Terms
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      Alamine reserves the right to modify, amend, or update these Terms of Use at any time, and such changes will be effective immediately upon posting on the Site. The date of the most recent revision will be indicated by the "Last updated" date at the bottom of this page. It is your responsibility to review these Terms periodically. Your continued use of the Site following the posting of any changes constitutes your acceptance of those changes. If you do not agree with the modified terms, you should stop using the Site.
                    </p>

                    <h2 className="font-serif text-2xl font-bold mt-8 mb-4">
                      Contact Information
                    </h2>
                    <p className="text-muted-foreground leading-relaxed">
                      If you have any questions about these Terms of Use, please contact us at:{" "}
                      <a href="mailto:info@alamineyouth.org" className="text-primary hover:underline">
                        info@alamineyouth.org
                      </a>
                    </p>

                    <div className="mt-12 pt-8 border-t text-center">
                      <p className="font-semibold text-lg">
                        Thank you for visiting our site.
                      </p>
                    </div>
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
