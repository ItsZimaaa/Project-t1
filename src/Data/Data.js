const Images = (name) => new URL(`../assets/${name}.jpg`, import.meta.url).href;

const DataBase = {
  NavbarData: [
    {
      id: 1,
      title: "Home",
      link: "/",
    },
    {
      id: 2,
      title: "Blogs",
      link: "/Blogs",
    },
    {
      id: 3,
      title: "Press",
      link: "/Press",
    },
    {
      id: 4,
      title: "Join us",
      link: "/Join",
    },
  ],

  Home: [
    "BUSINESS thoughts",
    "For founders on building, growing, and selling your brand.",
  ],

  Page: [
    "Explore the brands joining Pattern Brands, the sales process & the founders behind them.",
  ],

  Category: [
    {
      id: 1,
      img: Images("Image1"),
      title: "GIR: One Year In",
      paragraph: "Case Study",
    },
    {
      id: 2,
      img: Images("Image2"),
      title: "Introducing Onsen",
      paragraph: "new additions",
    },
    {
      id: 3,
      img: Images("Image3"),
      title: "Selling Your Shopify Brand: An Introduction",
      paragraph: "Mergers & Acquisitions 101",
    },
    {
      id: 4,
      img: Images("Image4"),
      title: "5 Reasons We Are Optimistic for 2023",
      paragraph: "MERGERS & ACQUISITIONS 101",
    },
    {
      id: 5,
      img: Images("Image5"),
      title: "Why Right Now is a Great Time to Sell Your Brand",
      paragraph: "MERGERS & ACQUISITIONS 101",
    },
    {
      id: 6,
      img: Images("Image6"),
      title: "Selling Your Shopify Brand: Week 1",
      paragraph: "Mergers & Acquisitions 101",
    },
    {
      id: 7,
      img: Images("Image7"),
      title: "Pattern's 2022 Update",
      paragraph: "THOUGHT LEADERSHIP",
    },
    {
      id: 8,
      img: Images("Image8"),
      title: "Introducing Yield",
      paragraph: "New Additions",
    },
    {
      id: 9,
      img: Images("Image9"),
      title: "Introducing Poketo",
      paragraph: "new additions",
    },
  ],

  Footer: [
    "CONTACT",

    "We're focused on building brands and a better future.",
    "If you'd like to partner with us, we're here to help",
  ],

  links1: [
    {
      id: 1,
      title: "Open Spaces",
    },
    {
      id: 2,
      title: "GIR",
    },
    {
      id: 3,
      title: "Letterfolk",
    },
    {
      id: 4,
      title: "Yield",
    },
    {
      id: 5,
      title: "Poketo",
    },
    {
      id: 6,
      title: "Equal Parts",
    },
  ],

  links2: [
    {
      id: 1,
      title: "Careers",
    },
    {
      id: 2,
      title: "Press",
    },
  ],

  links3: [
    {
      id: 1,
      title: "Instagram",
    },
    {
      id: 2,
      title: "LinkedIn",
    },
  ],

  links4: [
    {
      id: 1,
      title: "228 Park Ave S.",
    },
    {
      id: 2,
      title: "New York, NY 10003",
    },
  ],

  Year: new Date().getFullYear(),
};

export default DataBase;
