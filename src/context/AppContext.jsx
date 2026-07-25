import React, { createContext, useContext, useState } from 'react';
import { toggleBackgroundMusic } from '../utils/audio';

const AppContext = createContext();

const initialReasons = [
  { id: 1, title: 'Your Radiant Smile', desc: 'The way your smile instantly lights up my world even on the darkest days.', icon: '✨' },
  { id: 2, title: 'Unconditional Warmth', desc: 'Your kindness, gentle care, and the cozy safe haven you create for us.', icon: '💖' },
  { id: 3, title: 'Your Laughter', desc: 'The musical sound of your genuine laughter that brings pure joy to my soul.', icon: '🎶' },
  { id: 4, title: 'Endless Support', desc: 'How you always believe in me and stand by my side through every journey.', icon: '🌟' },
  { id: 5, title: 'Your Beautiful Eyes', desc: 'The deep spark in your eyes that tells me I found my home in you.', icon: '👁️' },
  { id: 6, title: 'Our Deep Conversations', desc: 'Late night talks where time disappears and we connect heart to heart.', icon: '💬' },
  { id: 7, title: 'Your Playful Heart', desc: 'The playful, cute, and sweet silly moments that make life an adventure.', icon: '🎈' },
  { id: 8, title: 'Your Strength', desc: 'Your inspiring grace, patience, and inner elegance in everything you do.', icon: '👑' },
  { id: 9, title: 'My Eternal Best Friend', desc: 'Because you are not just my wife, you are my soulmate and my best friend.', icon: '🤝' },
  { id: 10, title: 'The Way You Hug Me', desc: 'How one hug from you can erase all stress and make everything right again.', icon: '🤗' },
  { id: 11, title: 'Your Generous Soul', desc: 'The immense love and care you put into making every moment special.', icon: '🌹' },
  { id: 12, title: 'Forever & Always', desc: 'I love you simply for being YOU — my dream come true, today and forever.', icon: '♾️' },
];

const initialTimeline = [
  {
    id: 1,
    year: 'The First Spark',
    title: 'When Our Paths Crossed',
    desc: 'The magical moment my eyes first met yours, changing my life forever.',
    date: 'Day One',
    tag: 'Beginning'
  },
  {
    id: 2,
    year: 'Soulmate Connection',
    title: 'Endless Late Night Calls',
    desc: 'Sharing secrets, dreams, and realizing we belonged together.',
    date: 'Unforgettable Days',
    tag: 'Love Blossoms'
  },
  {
    id: 3,
    year: 'Hand in Hand',
    title: 'The Sacred Vow',
    desc: 'Promising my heart, my life, and my eternal love to you.',
    date: 'Our Wedding Day',
    tag: 'Forever United'
  },
  {
    id: 4,
    year: 'Everyday Magic',
    title: 'Building Our Shared Dream',
    desc: 'Creating our cozy haven filled with warmth, smiles, and laughter.',
    date: 'Present & Beyond',
    tag: 'Eternal Journey'
  }
];

export function AppProvider({ children }) {
  const [wifeName, setWifeName] = useState('Zaima Asif');
  const husbandName = 'Rao Muhammad Abdullah Khalid';
  const [anniversaryDate, setAnniversaryDate] = useState('2024-05-15');
  const [currentMood, setCurrentMood] = useState('romantic');
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  
  const [mainLetter, setMainLetter] = useState(
    `My Dearest Zaima,

There are so many things I want to tell you that I sometimes wonder if words will ever be enough. Every time I try to express what you mean to me, I realize that my heart holds far more than my lips can ever say. Even if I spent my entire life writing letters to you, I don’t think I would ever reach the end of everything I feel.

From the moment you became part of my life, something changed inside me. It wasn’t loud or dramatic. It was gentle, peaceful, and beautiful. It felt as though my heart had finally found the place it had been searching for all along. Since then, every morning feels brighter because I know you exist, every evening feels calmer because thoughts of you bring me peace, and every dream feels more meaningful because somehow, you’re always a part of it.

You are not just someone I love you are the person who gives meaning to that word. Before you, I thought love was only about saying “I love you.” But with you, I learned that love is shown in patience, respect, trust, understanding, and choosing the same person every single day without hesitation. Loving you has become the most natural thing I’ve ever done.

Whenever I think about your smile, I find myself smiling too. Your happiness has become my happiness, and your sadness feels like my own. I don’t want to be the person who only stands beside you when life is easy. I want to be the one who holds your hand during every difficult moment, reminding you that you never have to face anything alone again.

I admire the way you carry yourself, the kindness in your heart, the warmth in your words, and the gentleness with which you treat others. These are the little things that made me fall for you even more. Beauty may catch someone’s attention for a moment, but a beautiful soul captures a heart forever. Your soul is the most beautiful thing I have ever known.

Sometimes I sit quietly and imagine our future together. I imagine waking up beside you every morning, seeing your sleepy smile, making tea together, laughing over little things that no one else would understand, and ending every day by thanking Allah for blessing me with you. To many people these may seem like ordinary moments, but to me they are priceless dreams because they include you.

I promise that no matter how busy life becomes, I will always make time for you. I want you to feel loved not just on special occasions but every ordinary day. Love isn’t measured by grand gifts or expensive surprises. It is measured by consistency, honesty, loyalty, and being there when it matters most. That is the kind of love I want to give you for the rest of my life.

There will be days when we disagree, days when life tests our patience, and days when things don’t go as planned. But even on those days, I promise never to stop choosing us. Every relationship has storms, but I want us to become the kind of couple that grows stronger after every storm instead of drifting apart. My hand will always reach for yours, no matter what.

Thank you for bringing peace into my life. Thank you for believing in me, encouraging me, and making me want to become a better person every day. Because of you, I want to work harder, dream bigger, and build a future worthy of the life we hope to share.

Whenever you doubt yourself, I hope you remember this letter. I hope you remember that there is someone whose heart is completely full because of you. Someone who looks at you and sees not imperfections but countless reasons to be grateful. Someone who prays for your happiness before praying for his own.

I know life will never be perfect. We will face challenges, responsibilities, and unexpected turns. But if I have you beside me, I know we can overcome everything. Your presence gives me courage. Your love gives me strength. Your faith in me gives me confidence to keep moving forward.

I dream of building a home where laughter is louder than arguments, where respect is stronger than pride, and where love grows with every passing year. A home filled with kindness, duas, understanding, and endless little memories that become our greatest treasures. I don’t dream of luxury nearly as much as I dream of peace and for me, peace has your name written all over it.

I want to celebrate every achievement with you, no matter how small. I want to be the first person to congratulate you when you succeed and the first person to encourage you when you feel like giving up. I want to remind you every day that you are capable of more than you realize.

If there is one thing I hope never changes, it is the way we look at each other with sincerity. I never want us to lose the friendship that exists within our love. I want us to continue sharing jokes, talking for hours, teasing one another, and finding comfort in the simplest conversations.

You have become my favorite chapter, my safest place, and my greatest blessing. Every memory with you is a treasure that I carry in my heart. Every conversation becomes a story I replay with a smile. Every moment spent with you reminds me how fortunate I am.

I often wonder how many duas were accepted before Allah brought you into my life. Perhaps some prayers are answered quietly, not with miracles that everyone notices, but with people whose presence changes everything. To me, you are one of those answers.

No matter how many years pass, I never want to stop making you feel special. I still want to surprise you with thoughtful gestures, write you letters, hold your hand during walks, celebrate your victories, comfort you in difficult times, and remind you every day how deeply you are loved.

When your heart feels heavy, let mine carry some of that weight. When your eyes fill with tears, let my shoulder be your comfort. When you feel tired, let my words remind you that you are never alone. We are partners in every sense of the word, and that means sharing both happiness and hardship together.

I pray that Allah protects your smile, blesses your health, grants you endless happiness, and fills your heart with peace. I pray that He keeps our love sincere, our intentions pure, and our relationship full of barakah. May He always guide us toward what is best and keep us united through every season of life.

One day, years from now, I hope we will sit together and read this letter again. Perhaps our hair will have started turning grey, perhaps life will have changed us in many ways, but I hope one thing remains exactly the same—my love for you. I don’t want it to fade with time. I want it to grow stronger with every sunrise we witness together.

Before I end this letter, I want you to remember one thing: no matter where life takes us, no matter how many years pass, and no matter what challenges come our way, my heart will always choose you. You are my greatest blessing, my peace, my happiness, and the most beautiful chapter of my life. I pray that Allah keeps us together in this world and reunites us in Jannah, where our love will never know distance, pain, or goodbye.

I love you today, I will love you tomorrow, and I will love you for every tomorrow that follows.

Forever Yours,
Abdullah`
  );

  const [reasons, setReasons] = useState(initialReasons);
  const [timeline, setTimeline] = useState(initialTimeline);

  const handleToggleMusic = () => {
    toggleBackgroundMusic((active) => {
      setIsPlayingMusic(active);
    });
  };

  return (
    <AppContext.Provider
      value={{
        wifeName,
        setWifeName,
        husbandName,
        anniversaryDate,
        setAnniversaryDate,
        currentMood,
        setCurrentMood,
        isPlayingMusic,
        handleToggleMusic,
        isCustomizerOpen,
        setIsCustomizerOpen,
        mainLetter,
        setMainLetter,
        reasons,
        setReasons,
        timeline,
        setTimeline,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
