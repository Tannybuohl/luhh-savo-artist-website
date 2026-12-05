export interface Track {
  title: string;
  date: string;
  playsStr: string;
  playsNum: number;
  duration: string;
  revisionId: string;
  collaborator: string;
  hasCustomArt?: boolean;
  coverUrl: string;
}

export interface UnreleasedTrack {
  title: string;
  date: string;
  note: string;
}

export const ARTIST_PROFILE_AVATAR = "https://song-file-cdn.bandlab.com/authors/75/a3/75a3e198-33b0-4ab9-a6e4-f76738524c42_avatar.jpg";

export const TRACKS: Track[] = [
  { 
    title: "Sweater weather", 
    date: "24 Nov 2026", 
    playsStr: "3.6K", 
    playsNum: 3600, 
    duration: "1:56", 
    revisionId: "db57a3f6-e2ab-4abe-8e96-4e6b4f331707", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/db57a3f6-e2ab-4abe-8e96-4e6b4f331707/cover.jpg"
  },
  { 
    title: "Stars", 
    date: "22 Jul 2026", 
    playsStr: "3.73K", 
    playsNum: 3730, 
    duration: "4:30", 
    revisionId: "afd51e19-33b0-4ab9-a6e4-f76738524c42", 
    collaborator: "FMSONNY", 
    hasCustomArt: true,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/afd51e19-33b0-4ab9-a6e4-f76738524c42/cover.jpg"
  },
  { 
    title: "Ill need me", 
    date: "19 Jun 2026", 
    playsStr: "9", 
    playsNum: 9, 
    duration: "2:18", 
    revisionId: "3023de39-38e9-4b42-a79e-416cd767cfa2", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/3023de39-38e9-4b42-a79e-416cd767cfa2/cover.jpg"
  },
  { 
    title: "Walkthebeat", 
    date: "19 Jun 2026", 
    playsStr: "13", 
    playsNum: 13, 
    duration: "2:04", 
    revisionId: "62ebc1f8-09a5-4977-9f88-2a52515b1b1f", 
    collaborator: "M", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/62ebc1f8-09a5-4977-9f88-2a52515b1b1f/cover.jpg"
  },
  { 
    title: "Steppers", 
    date: "19 Jun 2026", 
    playsStr: "10", 
    playsNum: 10, 
    duration: "2:23", 
    revisionId: "e9680379-46e4-483c-b2ab-2a2b4fd941fc", 
    collaborator: "Cameron Arthur", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/e9680379-46e4-483c-b2ab-2a2b4fd941fc/cover.jpg"
  },
  { 
    title: "How it is", 
    date: "19 Jun 2026", 
    playsStr: "5", 
    playsNum: 5, 
    duration: "1:30", 
    revisionId: "c0cf5e62-4fa7-47ee-9bde-7adf96dd35e6", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/c0cf5e62-4fa7-47ee-9bde-7adf96dd35e6/cover.jpg"
  },
  { 
    title: "Look at me", 
    date: "19 Jun 2026", 
    playsStr: "4", 
    playsNum: 4, 
    duration: "2:13", 
    revisionId: "c365e21c-a660-4b0f-85de-d0309e906364", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/c365e21c-a660-4b0f-85de-d0309e906364/cover.jpg"
  },
  { 
    title: "Save me", 
    date: "19 Jun 2026", 
    playsStr: "5", 
    playsNum: 5, 
    duration: "3:06", 
    revisionId: "c595ed7d-8ae6-4927-8450-4d7d8ede512d", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/c595ed7d-8ae6-4927-8450-4d7d8ede512d/cover.jpg"
  },
  { 
    title: "Coming home", 
    date: "19 Jun 2026", 
    playsStr: "10", 
    playsNum: 10, 
    duration: "4:12", 
    revisionId: "64ab3c2a-e8b6-4a41-b6dc-7e034baa00c1", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/64ab3c2a-e8b6-4a41-b6dc-7e034baa00c1/cover.jpg"
  },
  { 
    title: "Yea yea", 
    date: "19 Jun 2026", 
    playsStr: "3", 
    playsNum: 3, 
    duration: "1:45", 
    revisionId: "26a3d6f5-1b21-443a-946f-aadb706524d8", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/26a3d6f5-1b21-443a-946f-aadb706524d8/cover.jpg"
  },
  { 
    title: "Deep-nge savo (re-upload)", 
    date: "19 Jun 2026", 
    playsStr: "2", 
    playsNum: 2, 
    duration: "4:12", 
    revisionId: "d6de4114-a241-43a8-8f6a-c9c2b60d6239", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/d6de4114-a241-43a8-8f6a-c9c2b60d6239/cover.jpg"
  },
  { 
    title: "Vision", 
    date: "19 Jun 2026", 
    playsStr: "3", 
    playsNum: 3, 
    duration: "3:58", 
    revisionId: "93a25981-c0e7-4f61-b56c-1a9efd8171cb", 
    collaborator: "KTM Sauce God", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/93a25981-c0e7-4f61-b56c-1a9efd8171cb/cover.jpg"
  },
  { 
    title: "Try it nge savo (re-upload)", 
    date: "19 Jun 2026", 
    playsStr: "2", 
    playsNum: 2, 
    duration: "2:30", 
    revisionId: "831b54f2-fb92-484b-bfed-6dd1930a52a5", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/831b54f2-fb92-484b-bfed-6dd1930a52a5/cover.jpg"
  },
  { 
    title: "No backdoor (re-upload)", 
    date: "19 Jun 2026", 
    playsStr: "4", 
    playsNum: 4, 
    duration: "1:32", 
    revisionId: "0f6a5d57-fed8-4518-bdfd-a4b9476d6fb9", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/0f6a5d57-fed8-4518-bdfd-a4b9476d6fb9/cover.jpg"
  },
  { 
    title: "Untitled (2:24)", 
    date: "19 Jun 2026", 
    playsStr: "12", 
    playsNum: 12, 
    duration: "2:24", 
    revisionId: "462b5be7-1907-4b22-98dc-b006a3d08723", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/462b5be7-1907-4b22-98dc-b006a3d08723/cover.jpg"
  },
  { 
    title: "Shoulder pads", 
    date: "27 Dec 2025", 
    playsStr: "6", 
    playsNum: 6, 
    duration: "2:43", 
    revisionId: "6d8a4f6c-63e3-f011-819b-6045bd3096b1", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/6d8a4f6c-63e3-f011-819b-6045bd3096b1/cover.jpg"
  },
  { 
    title: "Blackout", 
    date: "27 Dec 2025", 
    playsStr: "41", 
    playsNum: 41, 
    duration: "1:28", 
    revisionId: "e7b83f6d-26e0-f011-819b-6045bd3096b1", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/e7b83f6d-26e0-f011-819b-6045bd3096b1/cover.jpg"
  },
  { 
    title: "Rubberband (2nd version)", 
    date: "27 Dec 2025", 
    playsStr: "11", 
    playsNum: 11, 
    duration: "2:53", 
    revisionId: "c6c20354-25e0-f011-819b-6045bd3096b1", 
    collaborator: "FMSONNY", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/c6c20354-25e0-f011-819b-6045bd3096b1/cover.jpg"
  },
  { 
    title: "Romantic homicide", 
    date: "27 Dec 2025", 
    playsStr: "18", 
    playsNum: 18, 
    duration: "2:12", 
    revisionId: "a40c202a-25e0-f011-819b-6045bd3096b1", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/a40c202a-25e0-f011-819b-6045bd3096b1/cover.jpg"
  },
  { 
    title: "My girl nge savo (completed version)", 
    date: "23 Dec 2025", 
    playsStr: "558", 
    playsNum: 558, 
    duration: "2:50", 
    revisionId: "77a48998-23e0-f011-819b-6045bd3096b1", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/77a48998-23e0-f011-819b-6045bd3096b1/cover.jpg"
  },
  { 
    title: "Dlow flow", 
    date: "11 Aug 2025", 
    playsStr: "12", 
    playsNum: 12, 
    duration: "2:03", 
    revisionId: "81080605-5b4d-ef11-991a-6045bd36e0d9", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/81080605-5b4d-ef11-991a-6045bd36e0d9/cover.jpg"
  },
  { 
    title: "Crew", 
    date: "27 Dec 2025", 
    playsStr: "36", 
    playsNum: 36, 
    duration: "2:29", 
    revisionId: "5871d030-3764-f011-8dc9-000d3a960be3", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/5871d030-3764-f011-8dc9-000d3a960be3/cover.jpg"
  },
  { 
    title: "Untitled Jul 3, 2025 1:25 PM", 
    date: "27 Dec 2025", 
    playsStr: "20", 
    playsNum: 20, 
    duration: "2:15", 
    revisionId: "5caac04a-6562-f011-8dc9-000d3a960be3", 
    collaborator: "zay", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/5caac04a-6562-f011-8dc9-000d3a960be3/cover.jpg"
  },
  { 
    title: "Care for you", 
    date: "21 Jun 2025", 
    playsStr: "11", 
    playsNum: 11, 
    duration: "1:47", 
    revisionId: "a3aac863-8978-ef11-bdfd-000d3a96c7c8", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/a3aac863-8978-ef11-bdfd-000d3a96c7c8/cover.jpg"
  },
  { 
    title: "you cappn", 
    date: "28 May 2025", 
    playsStr: "13", 
    playsNum: 13, 
    duration: "1:59", 
    revisionId: "cca5289b-ac4f-ef11-991a-6045bd36e0d9", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/cca5289b-ac4f-ef11-991a-6045bd36e0d9/cover.jpg"
  },
  { 
    title: "Nge savo big doa", 
    date: "26 May 2025", 
    playsStr: "9", 
    playsNum: 9, 
    duration: "2:08", 
    revisionId: "480d7150-694d-ef11-991a-6045bd36e0d9", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/480d7150-694d-ef11-991a-6045bd36e0d9/cover.jpg"
  },
  { 
    title: "Love or drugs", 
    date: "11 May 2025", 
    playsStr: "27", 
    playsNum: 27, 
    duration: "2:07", 
    revisionId: "a2411b2b-cc2d-f011-8b3d-000d3aa44618", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/a2411b2b-cc2d-f011-8b3d-000d3aa44618/cover.jpg"
  },
  { 
    title: "Try it nge savo (original)", 
    date: "02 May 2025", 
    playsStr: "64", 
    playsNum: 64, 
    duration: "2:30", 
    revisionId: "b8a521d7-1f27-f011-8b3d-000d3aa44618", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/b8a521d7-1f27-f011-8b3d-000d3aa44618/cover.jpg"
  },
  { 
    title: "My girl", 
    date: "01 Apr 2025", 
    playsStr: "974", 
    playsNum: 974, 
    duration: "2:39", 
    revisionId: "5e196248-26fe-ef11-90c9-00224848fea7", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/5e196248-26fe-ef11-90c9-00224848fea7/cover.jpg"
  },
  { 
    title: "Young and dumb", 
    date: "01 Apr 2025", 
    playsStr: "197", 
    playsNum: 197, 
    duration: "2:08", 
    revisionId: "3ab72d84-3cd4-ef11-88cd-000d3aa44d1c", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/3ab72d84-3cd4-ef11-88cd-000d3aa44d1c/cover.jpg"
  },
  { 
    title: "Deep-nge savo (original)", 
    date: "01 Apr 2025", 
    playsStr: "13", 
    playsNum: 13, 
    duration: "4:12", 
    revisionId: "c7c3035d-aacd-ef11-88cd-6045bd345b20", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/c7c3035d-aacd-ef11-88cd-6045bd345b20/cover.jpg"
  },
  { 
    title: "News", 
    date: "30 Jul 2024", 
    playsStr: "21", 
    playsNum: 21, 
    duration: "2:16", 
    revisionId: "294fa2f5-9a73-ee11-9937-000d3a41ec2a", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/294fa2f5-9a73-ee11-9937-000d3a41ec2a/cover.jpg"
  },
  { 
    title: "Fell in luv", 
    date: "28 Jul 2024", 
    playsStr: "52", 
    playsNum: 52, 
    duration: "1:40", 
    revisionId: "b8579666-2dea-ee11-85fb-000d3a425266", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/b8579666-2dea-ee11-85fb-000d3a425266/cover.jpg"
  },
  { 
    title: "Come here", 
    date: "28 Jul 2024", 
    playsStr: "47", 
    playsNum: 47, 
    duration: "3:39", 
    revisionId: "cf9dacc9-1dea-ee11-85fb-000d3a425266", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/cf9dacc9-1dea-ee11-85fb-000d3a425266/cover.jpg"
  },
  { 
    title: "Neva outside", 
    date: "16 Mar 2025", 
    playsStr: "24", 
    playsNum: 24, 
    duration: "2:16", 
    revisionId: "197cca56-e210-ef11-96f5-000d3a425266", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/197cca56-e210-ef11-96f5-000d3a425266/cover.jpg"
  },
  { 
    title: "Gtb", 
    date: "28 Jul 2024", 
    playsStr: "56", 
    playsNum: 56, 
    duration: "2:14", 
    revisionId: "a25cf534-c409-ef11-96f5-000d3a425266", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/a25cf534-c409-ef11-96f5-000d3a425266/cover.jpg"
  },
  { 
    title: "Untitled (2:23)", 
    date: "19 Aug 2025", 
    playsStr: "11", 
    playsNum: 11, 
    duration: "2:23", 
    revisionId: "4d352c97-82af-ee11-8926-000d3a428257", 
    collaborator: "Cameron Arthur", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/4d352c97-82af-ee11-8926-000d3a428257/cover.jpg"
  },
  { 
    title: "hate on me", 
    date: "19 Aug 2025", 
    playsStr: "26", 
    playsNum: 26, 
    duration: "2:28", 
    revisionId: "91a3196e-8d95-ee11-b75e-000d3a428fff", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/91a3196e-8d95-ee11-b75e-000d3a428fff/cover.jpg"
  },
  { 
    title: "Playing to win", 
    date: "16 Mar 2025", 
    playsStr: "12", 
    playsNum: 12, 
    duration: "2:41", 
    revisionId: "fc994d61-ef7f-ee11-b75e-000d3a428fff", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/fc994d61-ef7f-ee11-b75e-000d3a428fff/cover.jpg"
  },
  { 
    title: "That thing", 
    date: "26 May 2025", 
    playsStr: "16", 
    playsNum: 16, 
    duration: "1:31", 
    revisionId: "19f3ebe2-2d58-ee11-9937-000d3a41ec2a", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/19f3ebe2-2d58-ee11-9937-000d3a41ec2a/cover.jpg"
  },
  { 
    title: "No backdoor (original)", 
    date: "20 May 2025", 
    playsStr: "21", 
    playsNum: 21, 
    duration: "1:32", 
    revisionId: "2a291438-7a51-ee11-9937-000d3a41ec2a", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/2a291438-7a51-ee11-9937-000d3a41ec2a/cover.jpg"
  },
  { 
    title: "M4L", 
    date: "15 Aug 2023", 
    playsStr: "23", 
    playsNum: 23, 
    duration: "2:16", 
    revisionId: "e4fcbcea-711c-ee11-907c-000d3a41ed52", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/e4fcbcea-711c-ee11-907c-000d3a41ed52/cover.jpg"
  },
  { 
    title: "reckless", 
    date: "15 Aug 2023", 
    playsStr: "9", 
    playsNum: 9, 
    duration: "3:39", 
    revisionId: "deb040dd-5733-ee11-a9bb-000d3a41e1b6", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/deb040dd-5733-ee11-a9bb-000d3a41e1b6/cover.jpg"
  },
  { 
    title: "Hangn w", 
    date: "15 Aug 2023", 
    playsStr: "13", 
    playsNum: 13, 
    duration: "3:27", 
    revisionId: "33fd06b5-5f33-ee11-a9bb-000d3a41e1b6", 
    collaborator: "KTM Sauce God", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/33fd06b5-5f33-ee11-a9bb-000d3a41e1b6/cover.jpg"
  },
  { 
    title: "Fuck that", 
    date: "12 Jun 2022", 
    playsStr: "26", 
    playsNum: 26, 
    duration: "2:38", 
    revisionId: "43fb7fd6-dbe9-ec11-b656-281878319acf", 
    collaborator: "-", 
    hasCustomArt: true,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/43fb7fd6-dbe9-ec11-b656-281878319acf/cover.jpg"
  },
  { 
    title: "Halloween", 
    date: "31 May 2022", 
    playsStr: "52", 
    playsNum: 52, 
    duration: "3:21", 
    revisionId: "dd0f4c28-7ce0-ec11-b656-2818783151a1", 
    collaborator: "-", 
    hasCustomArt: true,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/dd0f4c28-7ce0-ec11-b656-2818783151a1/cover.jpg"
  },
  { 
    title: "Moah\\hoat", 
    date: "29 Apr 2022", 
    playsStr: "22", 
    playsNum: 22, 
    duration: "2:33", 
    revisionId: "2b1b29af-1ec4-ec11-997e-28187831e8a1", 
    collaborator: "-", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/2b1b29af-1ec4-ec11-997e-28187831e8a1/cover.jpg"
  },
  { 
    title: "Leave em lonely", 
    date: "20 May 2025", 
    playsStr: "20", 
    playsNum: 20, 
    duration: "4:15", 
    revisionId: "ad55f70c-ac72-ed11-9f5e-000d3a980004", 
    collaborator: "KTM Sauce God", 
    hasCustomArt: true,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/ad55f70c-ac72-ed11-9f5e-000d3a980004/cover.jpg"
  },
  { 
    title: "75 North Flo", 
    date: "01 Apr 2025", 
    playsStr: "42", 
    playsNum: 42, 
    duration: "2:39", 
    revisionId: "c974cd04-8afe-ef11-90c9-00224848fea7", 
    collaborator: "KTM Sauce God", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/c974cd04-8afe-ef11-90c9-00224848fea7/cover.jpg"
  },
  { 
    title: "Heart beaten", 
    date: "01 Apr 2025", 
    playsStr: "18", 
    playsNum: 18, 
    duration: "3:01", 
    revisionId: "ebacdbd1-7e97-ef11-8474-6045bd375453", 
    collaborator: "PapaFrost", 
    hasCustomArt: false,
    coverUrl: "https://song-file-cdn.bandlab.com/revisions/ebacdbd1-7e97-ef11-8474-6045bd36e0d9/cover.jpg"
  },
];

export const UNLISTED_TRACKS: UnreleasedTrack[] = [
  { title: "freestyle", date: "Unknown", note: "Not currently available" },
  { title: "Wanna ball", date: "11 Mar 2025", note: "Not currently streaming" },
  { title: "Rubberband 1st version", date: "11 Mar 2025", note: "Not currently streaming" },
  { title: "bar for bar", date: "22 Sep 2024", note: "Not currently streaming" },
  { title: "Bars -ngesavo", date: "11 Jun 2022", note: "Not currently streaming (Custom cover art)" },
];

export const PLATFORMS = {
  bandlab: { name: "BandLab", url: "https://www.bandlab.com/ngesavo", handle: "@ngesavo", followers: "128", since: "Apr 2022", primary: true },
  spotify: { name: "Spotify", url: "https://open.spotify.com/artist/6WjO1kzIYW5Ij5wnRjMISC", handle: "Luhh Savo" },
  appleMusic: { name: "Apple Music", url: "https://music.apple.com/us/album/pretty-girls-r-evil-feat-luhh-savo/1867267814?i=1867267815", handle: "Luhh Savo" },
  tiktok: { name: "TikTok", url: "https://www.tiktok.com/@ngesavo", handle: "@ngesavo", followers: "1,669", videos: "12" },
  instagram: { name: "Instagram", url: "https://www.instagram.com/luhhsavo", handle: "@luhhsavo" }
};
