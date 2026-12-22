// src/content.js
const content = {
  music: "/path-to-your-music.mp3", 
  
  menu: {
    title: "pick a gift",
    subtitle: "choose one to open ↓",
    items: [
      { id: "memories", icon: "📸", label: "Captured Memories" },
      { id: "video", icon: "🎬", label: "Our Video" },
      { id: "song", icon: "🎵", label: "our song" },
      { id: "letter", icon: "💌", label: "Love Letter" }
    ]
  },

  song: {
    audioSrc: "/music/music.mp3",
    remindsText: "this song always makes me think of you",
    songTitle: "our song",
    artist: "for you 🎵",
    highlight: "every lyric feels like us 💕",
    title: "our song",
    returnButton: "RETURN"
  },

  // استخدام علامات ` بدل "" يسمح لك بالنزول بالـ Enter مباشرة بدون \n
  letter: {
    title: "a letter",
    message: `Happy Anniversary Nounii!✨
I love you so much i cant even put it into words. You mean the world to me. I can’t believe we got here, and I so can’t wait to see where this journey of our love will take us. This is our second year together and it still feels like yesterday was November 15th; when finally confessed our love to one another. 🥺
I feel the happiest when im with you, safest when im around you, most loved by you. You brought my spark back, made me feel feminine again. I feel like a little kid with no worries in the world when im with you. And whenever I feel like I need any reassurance, one look in your eyes tells me everything I need to know♥️
May Allah bless you and bless our relationship and flourish it to the next greatt step. A step that I only ever want to do with you♥️
You’re my home and safe space and my greatest decision, I Love You my Man🫂♥️`,

    signoff: "your love",
    signature: "yours always ♡",
    returnButton: "RETURN"
  },

  memories: {
    title: "our memories",
    images: [
      { src: "/images/placeholder-3.jpg", label: "" },
      { src: "/images/placeholder-4.jpg",  label: "" },
      { src: "/images/placeholder-5.jpg", label: "" },
      { src: "/images/placeholder-6.jpg", label: "" },
      { src: "/images/placeholder-7.jpg",  label: "" },
      { src: "/images/placeholder-8.jpg",  label: "" },
      { src: "/images/placeholder-9.jpg",  label: "" },
      { src: "/images/placeholder-10.jpg",  label: "" },
      { src: "/images/placeholder-11.jpg",  label: "" },
      { src: "/images/placeholder-12.jpg",  label: "" },
    ],
    returnButton: "RETURN"
  },

  video: {
    title: "for you",
    videoSrc: "/videos/video.mp4", 
    caption: "a little something I put together",
    returnButton: "RETURN"
  }
};

export default content;