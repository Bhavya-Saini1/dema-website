export const nextEvent = {
  slug: "dem-soiree",
  href: "/events/dem-soiree",
  text_color: "#ffffff", // this overlays on the image, so make sure it contrasts the iamge
  name: "DEM Case Competition", // try to keep this short, as it will be displayed in a large font under 20 chars
  startsAt: "2026-09-30T19:00:00-04:00",
  dateLabel: "30 SEP 2026",
  weekdayLabel: "Wednesday",
  timeLabel: "7:00 PM",
  place: "The Blind Duck",
  roomHint: "UTM Student Centre",
  image: "/events/dem-soiree.jpg",
  imageAlt: "Students and speakers gathered at DEM Soirée",
  blurb:
    "Opening night of the year. Free food, networking, and a look at DEMA for 2026–2027. Open to all UTM students.",
  rsvpHref: "https://forms.gle/zrxe7rM57Rm2ECs67",
} as const;
