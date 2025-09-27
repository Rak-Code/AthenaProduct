"use client";

import { Input } from "@/components/ui/input";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { H1, H2, Lead, Premium, P } from "@/components/ui/typography";
import {
  ChevronRight,
  ArrowUp,
  Eye,
} from "lucide-react";
import FeaturedProducts from "@/components/featured-products";
import HeroCarousel from "@/components/hero-carousel";
import HomepageReviews from "@/components/homepage-reviews";
import FlairForwardSection from "@/components/flair-forward-section";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Navbar from "@/components/navbar";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.div
      className="min-h-screen bg-white"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      



      <main>
        {/* Hero */}
        <motion.section
          className="relative bg-athena-navy py-12 md:py-24"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <motion.div
                className="space-y-8"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <Premium className="inline-block px-4 py-2 rounded-full shadow-premium">
                  ✨ New Collection Drop
                </Premium>

                <H1 className="!text-5xl md:!text-7xl">
                  Fashion That
                  <span className="block bg-gradient-to-r from-athena-gold to-athena-bronze bg-clip-text text-transparent">
                    Speaks You
                  </span>
                </H1>

                <Lead className="max-w-2xl">
                  Discover the latest trends in fashion with our curated
                  collection of premium clothing that defines your unique style.
                </Lead>

                <div className="flex flex-col sm:flex-row gap-4">
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="premium" size="lg" className="shadow-premium hover:shadow-premium-hover" asChild>
                      <Link href="/products">
                        Shop Collection
                        <ChevronRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                  </motion.div>

                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                    <Button variant="outline" size="lg">
                      Learn More
                    </Button>
                  </motion.div>
                </div>
              </motion.div>

              <motion.div
                className="relative h-[480px] w-full rounded-2xl overflow-hidden shadow-premium"
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
              >
                <HeroCarousel />
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Featured */}
        <motion.section
          className="py-20 bg-athena-navy"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <Premium>Featured Collection</Premium>
              <H2 className="mt-4">Discover Our Latest Arrivals</H2>
              <P className="mt-4 max-w-2xl mx-auto">
                Explore our handpicked selection of premium fashion pieces, crafted for those who appreciate elegance and style.
              </P>
            </div>
            <FeaturedProducts />
          </div>
        </motion.section>

        <FlairForwardSection />

        <motion.section initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.3 }} transition={{ duration: 0.6, ease: "easeOut" }}>
          <HomepageReviews />
        </motion.section>

        {/* Instagram Grid */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-3xl mx-auto text-center mb-8">
              <div className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-athena-gold to-athena-bronze text-white text-sm font-medium mb-4">
                @paribito
              </div>
              <h3 className="text-3xl md:text-4xl font-bold mb-4">Follow Us on Instagram</h3>
              <p className="text-lg text-gray-600">Stay updated with our latest fashion drops, styling tips, and behind-the-scenes content.</p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
              {[
                { src: "/InstaPost1.webp", alt: "Instagram Post 1" },
                { src: "/InstaPost2.jpg", alt: "Instagram Post 2" },
                { src: "/InstaPost3.jpg", alt: "Instagram Post 3" },
                { src: "/InstaPost4.jpg", alt: "Instagram Post 4" },
              ].map((post, index) => (
                <div key={index} className="relative aspect-square overflow-hidden rounded-2xl group cursor-pointer shadow-lg hover:shadow-xl transition-all duration-300">
                  <a href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener">
                    <Image src={post.src} alt={post.alt} fill className="object-cover transition-transform duration-500 group-hover:scale-110" />
                  </a>
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <div>
                      <Button variant="outline" size="sm" className="bg-white/90 backdrop-blur-sm text-gray-900 border-white/40 hover:bg-white rounded-full font-medium">
                        <Eye className="h-4 w-4 mr-2" />
                        View Post
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-12">
              <Button asChild size="lg" className="shadow-lg">
                <a href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener" className="inline-flex items-center">
                  Follow on Instagram
                  <ChevronRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-20 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
          <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-block bg-white/10 px-4 py-2 rounded-full text-white/90 text-sm font-medium mb-6">Stay Connected</div>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Join Our Newsletter</h2>
              <p className="text-xl text-white/80 mb-8">Subscribe to receive updates on new collections, exclusive offers, and styling tips.</p>

              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <Input type="email" placeholder="Your email address" className="bg-white/10 border-white/20 text-white placeholder:text-white/50 rounded-full px-6 py-3 text-lg backdrop-blur-sm" />
                <div>
                  <Button className="bg-gradient-to-r from-athena-gold to-athena-bronze text-white rounded-full px-8 py-3 text-lg font-medium">Subscribe</Button>
                </div>
              </div>

              <p className="text-sm text-white/60 mt-6">By subscribing, you agree to our Privacy Policy and consent to receive updates.</p>
            </div>
          </div>
        </section>
      </main>

      {/* Scroll to Top Button */}
      <motion.button
        className={`fixed bottom-8 right-8 p-3 rounded-full bg-athena-navy text-white shadow-premium hover:shadow-premium-hover transition-all ${isScrolled ? "opacity-100 visible" : "opacity-0 invisible"}`}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
      >
        <ArrowUp className="h-6 w-6" />
      </motion.button>
    </motion.div>
  );
}

