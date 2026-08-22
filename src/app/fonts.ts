import localFont from "next/font/local";

const copernicus = localFont({
  src: [
    {
      path: "./fonts/iowanoldst-bt/bitstream-iowan-old-style-bt-586c36a8d7712.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/iowanoldst-bt/bitstream-iowan-old-style-italic-bt-586c3740dc396.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/iowanoldst-bt/bitstream-iowan-old-style-bold-bt-586c371d8d669.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/iowanoldst-bt/bitstream-iowan-old-style-bold-italic-bt-586c37701cb62.ttf",
      weight: "700",
      style: "italic",
    },
    {
      path: "./fonts/iowanoldst-bt/bitstream-iowan-old-style-black-bt-586c36e930225.ttf",
      weight: "900",
      style: "normal",
    },
    {
      path: "./fonts/iowanoldst-bt/bitstream-iowan-old-style-black-italic-bt-586c378f12ca1.ttf",
      weight: "900",
      style: "italic",
    },
  ],
  variable: "--font-copernicus",
});

const dmSans = localFont({
  src: [
    {
      path: "./fonts/dm-sans/DMSans-Regular.ttf",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans/DMSans-Italic.ttf",
      weight: "400",
      style: "italic",
    },
    {
      path: "./fonts/dm-sans/DMSans-Medium.ttf",
      weight: "500",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans/DMSans-MediumItalic.ttf",
      weight: "500",
      style: "italic",
    },
    {
      path: "./fonts/dm-sans/DMSans-Bold.ttf",
      weight: "700",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans/DMSans-BoldItalic.ttf",
      weight: "700",
      style: "italic",
    },
  ],
  variable: "--font-dm-sans",
});

export { copernicus, dmSans };
