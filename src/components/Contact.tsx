import { Phone } from "lucide-react";
import React from "react";

export function Contact() {
  return (
    <>
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-gradient-to-r from-black to-gray-800 rounded-2xl p-8 text-white">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <Phone className="h-8 w-8" />
              </div>
            </div>
            <h2 className="text-white mb-4">Reach Out</h2>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Email us{" "}
              <a
                href="mailto:biswasswapnil63@gmail.com"
                className="text-blue-400 underline hover:text-blue-500"
              >
                Here
              </a>{" "}
              or call +91 7044867456. We look forward to connecting with you!
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
