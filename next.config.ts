import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  sassOptions: {
    prependData: `
      @use "@/styles/functions" as *;
      @use "@/styles/breakpoints" as *;
      @use "@/styles/colors" as *;
    `,
  },

};

export default nextConfig;