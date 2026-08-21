'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronDown, ChevronLeft, ChevronRight, FileText, Gavel, Heart, Music2, Pause, Play, RotateCcw, Sparkles, X } from 'lucide-react'

const audio = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Audio%202026-08-21%20at%209.46.28%20AM-AzmF5cXw3F65hCCthxKbh7zQfrJOoz.mp4'
const finaleAudio = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/WhatsApp%20Audio%202026-08-21%20at%2012.09.56%20PM-cwHmuPr5YsxinA774aDkQnYsxMHO4G.mp3'
const ultimateVideo = 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rakshabandhan%20Bhai%20Behan%20Funny%20status-j0EDRXMRMpyKhxnWnzEPDVaeWSOEQu.mp4'
type Memory = { src: string; caption: string; type: 'soft' | 'chaos' | 'funny'; year: string; detail: string }
const memories: Memory[] = [
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-DJWjpPqMSzcwZxh09IeE6piYgcJamP.jpeg', caption: 'Shinchan-certified rakhi day', type: 'soft', year: 'the good old days', detail: 'This looks like an ordinary picture… but I remember how much we laughed that day.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Brother%20and%20Sister%20Love%20Quotes%20%E2%9D%A4%EF%B8%8F%20_%20Cute%20Cartoon%20Siblings%20Wallpaper%20_%20Heartwarming%20Family%20Bond%20_%20Bro-1x6EXh7p7IPKX3wMWeJjEyx3JExhoS.jpeg', caption: 'Piggybacking through life', type: 'soft', year: 'forever ago', detail: 'The official proof that you have always been my favourite passenger.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2815%29-fNdgnKn0cEppfIP64UTS3qLlOc0CRc.jpeg', caption: 'Every fight has a sequel', type: 'chaos', year: 'classified', detail: 'No siblings were permanently injured. Feelings were dramatically bruised.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2813%29-gpMiZZBqLbycVX0rZyZuKK3CobE9Ou.jpeg', caption: 'Nalayak, but my nalayak', type: 'chaos', year: 'daily report', detail: 'Annoying is simply another dialect of love in this family.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%287%29-R0AWjEKF0KsuM9xYgK8dgMgSCjg89Q.jpeg', caption: 'Envelope? What envelope?', type: 'funny', year: 'gift negotiations', detail: 'The sibling economy remains aggressively inflationary.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%282%29-kmLIdMlUIHxL1vxO9uxrU9BOD9csFL.jpeg', caption: 'Sharing is caring (sometimes)', type: 'soft', year: 'snack time', detail: 'One idli. Two legends. Zero peaceful negotiations.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2814%29-5r8r1jlZTNSYNDKZS8jR9skPJRGau9.jpeg', caption: 'A promise tied in red', type: 'soft', year: 'rakhi archive', detail: 'Some promises are tiny, colourful, and impossible to untie from the heart.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2812%29-fgJWeuDJNIt1HoW0XIyvRGWaR9iys4.jpeg', caption: 'The face says it all', type: 'funny', year: 'evidence no. 12', detail: 'A reaction image, but make it family history.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Only%20ONE%20Idli%20left%21%20Who%20deserves%20it%20%E2%80%93%20Brother%20%F0%9F%91%A6%20or%20Sister%20%F0%9F%91%A7_-ZErIcTj9FlBzbMmzCZ1muJBbtoeUAN.jpeg', caption: 'One idli. Two legends.', type: 'funny', year: 'kitchen court', detail: 'The verdict is still pending. The idli is not.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2811%29-CtchPdB8AhbfQIpMwgEG1YOEjq7TvX.jpeg', caption: 'Why do you never listen to me?', type: 'funny', year: 'every day', detail: 'A question asked with love. And volume.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raksha%20Bandhan%20Love%20%2C%20A%20Bond%20Beyond%20Words%F0%9F%8C%B8%F0%9F%91%AB-k6cNgGgTRcISpAwwG1RgUhPm0VJUAF.jpeg', caption: 'A bond beyond words', type: 'soft', year: 'always', detail: 'No caption can really contain this kind of love.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%283%29-98HDmUnU2LEfPGgjwnhMmXfsmGqW0V.jpeg', caption: 'The noodle heist', type: 'chaos', year: 'dinner incident', detail: 'Sharing is caring, unless the noodles are extra tasty.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/angry-PyP3e8b9jvmud2beHKc8JltGKf3iLI.jpeg', caption: 'Angry, but still sharing fries', type: 'chaos', year: 'mood: complicated', detail: 'The family trademark: dramatic face, soft heart.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raksha%20Bandhan-QPo8uXOV9XJrZ2gaPNswCtcgBrTjxV.jpeg', caption: 'A little divine protection', type: 'soft', year: 'festival light', detail: 'A little prayer, a little food, and a lot of love.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%285%29-nEgqgX5qifhxv6kQdYDxWoWKK5qVi9.jpeg', caption: 'No leaving without me', type: 'chaos', year: 'the attachment era', detail: 'Bound together by love and suspiciously strong grip.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2813%29-mcEf238hRHu5Z6qpNazQrKqM04y7oc.jpeg', caption: 'Nalayak department: open', type: 'funny', year: 'daily sibling report', detail: 'A little fighting, a lot of dramatic expressions, and absolutely no resignation letters.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%287%29-wFAtRtdHs6YXscyrrR3pUMXz2E1TRZ.jpeg', caption: 'The hug that became a wrestling match', type: 'chaos', year: 'affection, allegedly', detail: 'Every sibling hug has a 73% chance of turning into a fight.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bhai%20Behen%20ka%20pyar%20%E2%9D%A4%EF%B8%8F%F0%9F%98%AC__Happy%20Rakshabandhan%20%E2%9D%A4%EF%B8%8F___rakshabandhan%20_bhai%20_bahan%20__brother%20_sister%20___bhaichara%20_love%20_pyar-sHrRt7Pk0Yv6HMQo60WnBHxSNYrst9.jpeg', caption: 'Free mein rakhi nahi, free mein drama', type: 'funny', year: 'rakhi negotiations', detail: 'The rakhi is sacred. The bargaining is also sacred.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2810%29-dcZ6uDyIQMTbzUPOPcoTrh5IcKp6YV.jpeg', caption: 'Gift receipt of emotional damage', type: 'funny', year: 'shopping season', detail: 'The bill was large. The love was larger. The panic was immediate.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bhai%20Behen%20ka%20pyar%20%E2%9D%A4%EF%B8%8F%F0%9F%98%AC__Happy%20Rakshabandhan%20%E2%9D%A4%EF%B8%8F___rakshabandhan%20_bhai%20_bahan%20__brother%20_sister%20___bhaichara%20_love%20_pyar%20%281%29-WzEUqY0Cpr3tFezf6SlCeUTT3s7V2V.jpeg', caption: 'Aaj toh loot hi jaunga', type: 'funny', year: 'brother survival guide', detail: 'The annual rakhi tax has been collected successfully.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Only%20ONE%20Idli%20left%21%20Who%20deserves%20it%20%E2%80%93%20Brother%20%F0%9F%91%A6%20or%20Sister%20%F0%9F%91%A7_-erBFqfRL4afvMCm8xW4VNtvcEUUWFZ.jpeg', caption: 'One idli, maximum politics', type: 'chaos', year: 'kitchen parliament', detail: 'The house was divided. The idli was delicious.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%282%29-l85w7BvoBuo3IHW4PuS1mCtqlu7aSB.jpeg', caption: 'Push, pull, still together', type: 'chaos', year: 'playtime archives', detail: 'The ride was bumpy, but the sibling partnership was unshakable.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/happy%20rakhi%21%21%21%20%20%F0%9F%8E%80%F0%9F%91%80-vBVzROx9CaGxe9lmeyfGiBJD6n9JQB.jpeg', caption: 'Happy Rakhi, tiny legends', type: 'soft', year: 'cartoon corner', detail: 'The cutest little promise, delivered with maximum charm.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Happy%20Raksha%20Bandhan%20_rakshabandhan%20_rakhi%20_rakhigifts%20_animeicons%20_animation_-Xmnxdhy4cBqxjTLVabvtnFmMfyOzpt.jpeg', caption: 'The face of suspicious innocence', type: 'funny', year: 'caught in 4K', detail: 'He knows exactly what happened. He will not be answering questions.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2812%29-a7yrThIGWzcjKTpQF9TAFBXA8KjB1r.jpeg', caption: 'Raksha Bandhan living room edition', type: 'soft', year: 'family archives', detail: 'A thread, a smile, and the kind of memory that stays warm.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Happy%20rakshabandhan%20%F0%9F%92%97-GHhRNlhFrirY2cYisMVAaSoTacsTlR.jpeg', caption: 'Red, bright, and full of love', type: 'soft', year: 'festival glow', detail: 'Some celebrations look exactly like happiness.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Happy%20rakhi%20%E2%9D%A4%EF%B8%8F-HdEvlxIwg2VTsCsBQDaWduEft5LvKE.jpeg', caption: 'Rakhi rituals and sweet moments', type: 'soft', year: 'the good kind of traditional', detail: 'A little colour, a little ceremony, and a lot of heart.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Miles%20apart%2C%20but%20tied%20together%20with%20love%E2%80%A6%E2%9D%A4%EF%B8%8F-hLc2YWUpP3F6Qxl1BiQtizhbXqxjYa.jpeg', caption: 'A tiny hand, a giant bond', type: 'soft', year: 'always connected', detail: 'Even the smallest gestures can carry the biggest promise.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2814%29-m8iPPSJsY6atVasQh3TGcgPWDVDRPq.jpeg', caption: 'Remote control championship', type: 'chaos', year: 'living room finals', detail: 'The match was intense. The popcorn did not survive.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2815%29-IDxkrXfOiaaV5G9hysYLAkVB3oWQ6p.jpeg', caption: 'Light, laughter, and shadow games', type: 'soft', year: 'classic combo', detail: 'From playful shadows to shared sweets, every bond begins with a moment of light.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Rakshabandhan%20poster%20for%20a%20cafe%20brand%20A%20Classic%20Combo_%20Bitter%20Coffee%2C%20Cunning%20Brother%20Rakshabandhan-vFMsMb09k6vdpbVdy7Aqj4MF2o63wy.jpeg', caption: 'Bitter coffee, sweet sibling', type: 'soft', year: 'cafe memories', detail: 'A classic combo: one cunning brother, one unstoppable sister.' },

  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%288%29-kJgEmmbojn1HPJsfB8LdYLlKzXbrkR.jpeg', caption: 'Why don’t you ever listen to me?', type: 'funny', year: 'the classic complaint', detail: 'A gentle reminder delivered with one very accurate forehead poke.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raksha%20Bandhan-sPYJwh2jAyTVZ7SF30DI9UQxKDkUbf.jpeg', caption: 'A divine little promise', type: 'soft', year: 'mythology and mithai', detail: 'A beautiful rakhi moment, full of colour, care, and a little magic.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%281%29-3mFiN9isJB5jbpvL7WkYsAUOLsmwsH.jpeg', caption: 'Every day versus Rakhi day', type: 'funny', year: 'the annual upgrade', detail: 'Same siblings. Different gifts. Suddenly everyone remembers to behave.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%2811%29-oZiYJ1flC61VXWGucKQMOcpInTBFpq.jpeg', caption: 'Wishlist negotiations are open', type: 'funny', year: 'budget committee', detail: 'She brought the wishlist. He brought the empty wallet. Both brought love.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Brother%20and%20Sister%20Love%20Quotes%20%E2%9D%A4%EF%B8%8F%20_%20Cute%20Cartoon%20Siblings%20Wallpaper%20_%20Heartwarming%20Family%20Bond%20_%20Bro-cVBY97KbXT65HN0cEfsCBI7tY6FFlJ.jpeg', caption: 'Unshakeable, even when annoying', type: 'soft', year: 'forever team', detail: 'They may fight, tease, and argue, but the bond remains completely unshakeable.' },

  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%289%29-se35ftk7crt5jSqwXAxfLjVxMvEF1K.jpeg', caption: 'Bhaiyaaaaaa', type: 'funny', year: 'volume: maximum', detail: 'The emergency sibling broadcast system is always fully operational.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bhaiya%20iss%20baar%20rakhi%20par%20envelope%20nahi%20gift%20hamper%20chahiye%20TSS%20se%20%F0%9F%92%9D__%5BRakhi%20memes%2C%20Rakhi%202026%2C%20Rakhi%20gifts%2C%20Rakshabandhan%2C%20Rakhi%20special%2C%20Rakhi%20hampers%5D___rakhimemes%20_rakhi%20_rakhi2026%20_rakshabandhangifts%20_rakshaban-6gmklM4eY7BOJTAmTizVmgCHYzBoJC.jpeg', caption: 'Rakhi tax: officially unavoidable', type: 'funny', year: 'annual collection', detail: 'The invoice is imaginary. The expectation is very real.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Happy%20Raksha%20Bandhan-0KtS7mpAjFC6XNcYiA3lzniVl8Vggi.jpeg', caption: 'Happy Raksha Bandhan', type: 'soft', year: 'yellow sunshine', detail: 'A tiny hug, a huge festival greeting, and enough yellow to brighten the whole day.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%284%29-tqCIWeebod2SpwAonkyebq0oLoKZmZ.jpeg', caption: 'Tied with love', type: 'soft', year: 'the ritual', detail: 'One rakhi, one gift, and a promise that keeps showing up.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%285%29-QFevkaBbvedNCRqyEx0YjvqJpvxgq0.jpeg', caption: 'Come with me, immediately', type: 'chaos', year: 'mission mode', detail: 'Sibling plans are rarely announced. They are simply activated.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%286%29-C293JNeAwg7mOrZUJYhZxGDQcrXRiV.jpeg', caption: 'Angry but attached', type: 'chaos', year: 'the soft launch', detail: 'Even the angry face comes with an arm around the shoulder.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/angry-fgkGDEaExUO3wl06RQfdbfXp6M2Ph2.jpeg', caption: 'The pinch heard around the house', type: 'chaos', year: 'sibling wrestling', detail: 'Small hands, big opinions, and a completely unnecessary amount of drama.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raksha%20Bandhan%20Love%20%2C%20A%20Bond%20Beyond%20Words%F0%9F%8C%B8%F0%9F%91%AB-bF7azFxVOo3LnR35bCADp5wckVDH94.jpeg', caption: 'A bond beyond words', type: 'soft', year: 'festival glow', detail: 'The kind of love that looks like a rakhi, a smile, and a room full of warmth.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download%20%283%29-fSXmADMXPGkPp0p5ifsc7CN0FZIJYH.jpeg', caption: 'Noodles first, questions later', type: 'soft', year: 'comfort food archives', detail: 'Some sibling care arrives as a bowl of noodles and a hand on your head.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Wishing%20you%20a%20Rakhi%20filled%20with%20laughter%2C%20love%2C%20and%20the%20sweetest%20memories%20from%20Lavanyathelabel__rakhi%20_rakhispecial%20_brosis%20_brothersister%20_rakhibond%20_happy%20rakhi-HsmFvmjHwwavvGkWm0nkq9WBlLNJnW.jpeg', caption: 'Laugh, love, repeat', type: 'soft', year: 'the promise', detail: 'The sweetest memories are the ones that keep finding their way back to us.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Paper%20Boat-MXCefI1ozoYrnRdqyNQjf1By4w4k8b.jpeg', caption: 'Paper Boat memories', type: 'soft', year: 'snack-time archives', detail: 'A bright little childhood scene full of shared snacks, teasing, and affection.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/poster-LRoZPwCcvsNQinygdSvFCbxtnafKL5.jpeg', caption: 'Raksha Bandhan, full colour', type: 'soft', year: 'festival poster', detail: 'A joyful celebration of rakhi, gifts, laughter, and the sibling bond.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bhai%20Behen%20ka%20pyar%20%E2%9D%A4%EF%B8%8F%F0%9F%98%AC__Happy%20Rakshabandhan%20%E2%9D%A4%EF%B8%8F___rakshabandhan%20_bhai%20_bahan%20__brother%20_sister%20___bhaichara%20_love%20_pyar-ZLzmpkZ2ZWua548LU1zt4HeY9Gyz3O.jpeg', caption: 'Bhai behen ka pyaar', type: 'chaos', year: 'rakhi mischief', detail: 'The rakhi is tied with love, even when the expressions say a playful fight is coming.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Love%20is%20More%20Important%20Than%20Pride-U6aLKCK2hmENezszYtQsAMw1ojIxlh.jpeg', caption: 'Love over pride', type: 'soft', year: 'make-up archives', detail: 'Some apologies are small, sincere, and more powerful than any argument.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Paper%20Boat%20on%20Twitter-07Q6eIDBlKMMAFmkgvn452dlNPWlol.jpeg', caption: 'DIY X-ray machine', type: 'funny', year: 'paper boat memories', detail: 'The best inventions are the ones made together, especially when they glow.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-38RRsA7m3hbfxntM3N3zrNwc5H9spR.jpeg', caption: 'Rakhi smiles and sweets', type: 'soft', year: 'family festival', detail: 'A shared plate, bright colours, and the kind of happiness that fills a whole room.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%F0%9F%98%8D-FpBfIhI0VodmOikExcfp5eJSRGaXVO.jpeg', caption: 'Best sibling selfie', type: 'soft', year: 'picture day', detail: 'The camera caught the exact moment that love became impossible to hide.' },
  { src: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Raksha%20Bandhan%20Wishes-eexJKPmsnpQdtRkRRcqEMGhzMRH714.jpeg', caption: 'Raksha Bandhan wishes', type: 'funny', year: 'cartoon corner', detail: 'A cheerful festival wish with just the right amount of sibling chaos.' },
]

function MusicPlayer({ playing, setPlaying, volume }: { playing: boolean; setPlaying: (v: boolean) => void; volume: number }) { const ref = useRef<HTMLAudioElement>(null); useEffect(() => { if (ref.current) ref.current.volume = volume; playing ? ref.current?.play().catch(() => setPlaying(false)) : ref.current?.pause() }, [playing, setPlaying, volume]); return <div className="music-player"><audio ref={ref} src={audio} loop /><Music2 size={16} /><span>{playing ? 'our background score' : 'press play for a surprise'}</span><button aria-label={playing ? 'Pause music' : 'Play music'} onClick={() => setPlaying(!playing)}>{playing ? <Pause size={15} /> : <Play size={15} />}</button></div> }

export default function Page() {
  const [pagalReveal, setPagalReveal] = useState(false);
  const [entered, setEntered] = useState(false), [playing, setPlaying] = useState(false), [filter, setFilter] = useState('all'), [selected, setSelected] = useState<number | null>(null), [quiz, setQuiz] = useState(0), [game, setGame] = useState(0), [gameDone, setGameDone] = useState(false), [secret, setSecret] = useState(false), [verdict, setVerdict] = useState(false), [courtStep, setCourtStep] = useState(0), [hearts, setHearts] = useState<number[]>([]), [diaryPage, setDiaryPage] = useState(0), [giftOpen, setGiftOpen] = useState(false), [pause, setPause] = useState(false), [wish, setWish] = useState(0), [constellation, setConstellation] = useState<number | null>(null), [bedroom, setBedroom] = useState(false), [machine, setMachine] = useState<number | null>(null), [reply, setReply] = useState(''), [forever, setForever] = useState(false), [ultimateOpen, setUltimateOpen] = useState(false), [videoStarted, setVideoStarted] = useState(false), [videoFinished, setVideoFinished] = useState(false), [quizScore, setQuizScore] = useState(0), [guessRevealed, setGuessRevealed] = useState(false), [matchFlipped, setMatchFlipped] = useState<number[]>([]), [caughtHearts, setCaughtHearts] = useState(0), [roast, setRoast] = useState(''), [openWhen, setOpenWhen] = useState<number | null>(null), [shayari, setShayari] = useState(0), [roomNote, setRoomNote] = useState(''), [musicMode, setMusicMode] = useState(false), [universeTab, setUniverseTab] = useState('planets'), [timeEra, setTimeEra] = useState(0), [ticket, setTicket] = useState(0), [puzzle, setPuzzle] = useState<number[]>([]), [puzzleOrder, setPuzzleOrder] = useState<number[]>([0, 1, 2, 3, 4, 5]), [chat, setChat] = useState<string[]>([]), [call, setCall] = useState(false), [hug, setHug] = useState(false), [wishText, setWishText] = useState(''), [badge, setBadge] = useState<string[]>([]), [treeDiscoveries, setTreeDiscoveries] = useState<number[]>([]), [treePhoto, setTreePhoto] = useState<number | null>(null), [treeGift, setTreeGift] = useState(false), [puzzleRound, setPuzzleRound] = useState(0), [cinematicMode, setCinematicMode] = useState<'letter' | 'movie' | null>(null), [letterStep, setLetterStep] = useState(0), [movieStep, setMovieStep] = useState(0), [moviePlaying, setMoviePlaying] = useState(false)
  const filtered = useMemo(() => filter === 'all' ? memories : memories.filter(m => m.type === filter), [filter]); const carouselMemories = memories.slice(-8); const [carouselIndex, setCarouselIndex] = useState(0); const carouselMemory = carouselMemories[carouselIndex]; const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }); const charge = ['stealing the last bite', 'starting fights for entertainment', 'asking for a gift hamper', 'being too cute to prosecute'][courtStep]
  const games = [['Who knows whom better?', 'Who starts the fights?'], ['Guess the memory', 'Was this day loud, funny, or both?'], ['Who said it?', '“Why don’t you ever listen to me?”'], ['Truth or dare', 'Truth: who is secretly the softie?']]
  const roastLines = ['100% drama, 0% battery, somehow still my favourite person.', 'Officially annoying. Unofficially irreplaceable.', 'You bring chaos to every room and somehow make it warmer.']; const shayaris = ['रिश्ता हमारा थोड़ा अजीब सा है, कभी प्यार, कभी लड़ाई बेहिसाब सा है, दुनिया चाहे कुछ भी कहे, तू मेरी बहन है — यही सबसे खूबसूरत जवाब सा है।', 'तेरी खुशी में मेरी खुशी छुपी है, तेरी हँसी में मेरी दुनिया बसी है, राखी का धागा तो बस एक बहाना है, असली रिश्ता तो दिल से निभाना है।', 'बचपन की वो नोकझोंक याद रहेगी, वक्त चाहे कितना भी बदल जाए, मेरी बहन, तेरी मुस्कान हमेशा याद रहेगी।']; const openLetters = ['Open when you are sad: I am only one call away, and I will always choose your side.', 'Open when you miss childhood: remember the fights, the snacks, and how we always found our way back.', 'Open when you achieve something: I am ridiculously proud of you. Celebrate loudly.']; const matchCards = [0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5)
  const finaleRef = useRef<HTMLAudioElement>(null); const puzzleImages = ['https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%F0%9F%98%8D-YvudOaL9nxbriWvWFMWMPwimiwD7kZ.jpeg', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-AMBTpZMUIvWrPDyXskKyB1gnLHgYZ0.jpeg', 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Love%20is%20More%20Important%20Than%20Pride-ufyyql8E77N7eh4mcDx73yWIkQemGC.jpeg']; const puzzleTitles = ['Piece by piece — our memories', 'Another memory, another piece', 'Some things are meant to be put together']; const puzzleCaptions = ['our favourite sibling selfie', 'rakhi day, wrapped in love', 'love is more important than pride']; const puzzlePieces = Array.from({ length: 6 }, (_, i) => i);
  
  const puzzleComplete = puzzle.length === 6 && puzzlePieces.every(slot => puzzle[slot] !== undefined); const placePuzzlePiece = (piece: number, slot?: number) => {
    const target = slot ?? puzzle.findIndex(piece => piece === undefined); if (target < 0 || puzzle[target] !== undefined) return; const next = [...puzzle]; next[target] = piece; setPuzzle(next); if (next.length === 6 && puzzlePieces.every(slot => next[slot] !== undefined)) { if (puzzleRound === 2) {  } else { setTimeout(() => { setPuzzle([]); setPuzzleRound(round => round + 1); setPuzzleOrder([0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5)) }, 900) } }
  }; const resetPuzzle = () => { setPuzzle([]); setPuzzleRound(0); setPuzzleOrder([0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5)) }
  const volume = forever ? .32 : machine !== null ? .7 : secret ? .45 : .2
  useEffect(() => { if (forever) { setPlaying(false); const audioElement = finaleRef.current; if (audioElement) { audioElement.currentTime = 0; audioElement.volume = .85; audioElement.play().catch(() => { }) } } else finaleRef.current?.pause() }, [forever])
  useEffect(() => { if (!musicMode) return; const timer = window.setInterval(() => setCarouselIndex(index => (index + 1) % carouselMemories.length), 3200); return () => window.clearInterval(timer) }, [musicMode, carouselMemories.length])
  const enterExperience = () => { setEntered(true); setPlaying(true); setPuzzleOrder([0, 1, 2, 3, 4, 5].sort(() => Math.random() - .5)) }
  return <main className="site-shell"><div className="grain" aria-hidden="true" /><MusicPlayer playing={playing} setPlaying={setPlaying} volume={volume} />{!entered && <div className="welcome-gate"><div className="welcome-card"><p className="eyebrow">a tiny surprise, just for you</p><div className="welcome-rakhi">✦</div><h2>Hey❤️</h2><p>Put on your headphones, turn up the volume a little, and click when you are ready.</p><button className="primary-button enter-button" onClick={enterExperience}><Play size={16} fill="currentColor" /> click here to enter</button><span className="welcome-note">sound starts after your click</span></div></div>}
    {[2, 7, 12, 15, 4, 9, 1].map((n, i) => <button key={i} className={`hidden-heart heart-${i} ${hearts.includes(i) ? 'found' : ''}`} aria-label={`Find hidden rakhi ${i + 1}`} onClick={() => setHearts([...new Set([...hearts, i])])}><Heart size={16} fill="currentColor" /></button>)}
    <section className="hero chapter" id="top"><div className="hero-copy"><p className="eyebrow">a little internet time capsule</p><h1>For my favourite<br /><em>person to annoy.</em></h1><p className="hero-sub">A tiny scrapbook of loud laughs, secret snacks, and the kind of love that survives every “mummy ko bata dungi.”</p><button className="primary-button" onClick={() => { setPlaying(true); scrollTo('story') }}>open your surprise <ChevronDown size={17} /></button></div><div className="hero-art"><div className="sun-disc" /><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/download-DJWjpPqMSzcwZxh09IeE6piYgcJamP.jpeg" alt="Cartoon siblings celebrating Raksha Bandhan" /><span className="sticker">bhai-behen<br />forever</span></div></section>
    <section className="chapter story-section" id="story"><p className="chapter-kicker">chapter one · our story</p><h2>One bond,<br /><em>many eras.</em></h2><div className="timeline">{[['childhood', 'small people, big drama'], ['first memories', 'snacks tasted better together'], ['crazy fights', 'court proceedings ongoing'], ['growing up', 'same jokes, taller humans'], ['today', 'still each other’s emergency contact'], ['forever', 'the permanent team']].map((x, i) => <article className="timeline-step" key={x[0]}><span className="timeline-dot">{i + 1}</span><p className="tiny-label">{x[0]}</p><h3>{x[1]}</h3><span>open memory →</span></article>)}</div></section>
    <section className="chapter puzzle-section" id="puzzle">

      <p className="chapter-kicker">
        bonus level · memory {puzzleRound + 1} of 3
      </p>

      <h2>
        {puzzleTitles[puzzleRound]}
        <br />
        <em>
          {puzzleComplete
            ? 'Memory complete.'
            : puzzle.length === 0
              ? 'Put us back together.'
              : 'Every little piece belongs somewhere.'}
        </em>
      </h2>

      <p className="section-intro">
        {puzzleCaptions[puzzleRound]}. Tap the pieces in order, or drag & drop
        each piece into its place. Complete this memory to unlock the next one. ❤️
      </p>

      <div className="puzzle-status">

        <span>
          pieces: {puzzle.filter(piece => piece !== undefined).length} / 6
        </span>

        <span
          className="puzzle-ring"
          style={
            {
              '--progress': `${puzzle.length / 6 * 360}deg`,
            } as React.CSSProperties
          }
        >
          {Math.round((puzzle.length / 6) * 100)}%
        </span>

        <button
          className="secondary-button"
          onClick={resetPuzzle}
          type="button"
        >
          <RotateCcw size={13} />
          start over
        </button>

      </div>

      <div className="puzzle-board">

        <div className="puzzle-image">

          {puzzlePieces.map((slot) => {

            const piece = puzzle[slot]

            return (
              <div
                key={slot}
                className={`puzzle-slot ${piece !== undefined ? 'filled' : ''
                  }`}
                onDragOver={(event) => {
                  event.preventDefault()
                }}
                onDrop={(event) => {

                  event.preventDefault()

                  const dragged = Number(
                    event.dataTransfer.getData('text/plain')
                  )

                  if (!Number.isNaN(dragged)) {
                    placePuzzlePiece(dragged, slot)
                  }

                }}
                style={{
                  backgroundImage:
                    piece !== undefined
                      ? `url(${puzzleImages[puzzleRound]})`
                      : undefined,

                  backgroundPosition:
                    piece !== undefined
                      ? `${piece % 3 * 50}% ${Math.floor(piece / 3) * 100
                      }%`
                      : undefined,
                }}
              >
                {piece === undefined && (
                  <span>{slot + 1}</span>
                )}
              </div>
            )

          })}

        </div>

        <div className="puzzle-pieces">

          {puzzleOrder.map((i) => (

            <button
              key={i}
              draggable={!puzzle.includes(i)}
              onDragStart={(event) => {
                event.dataTransfer.setData(
                  'text/plain',
                  String(i)
                )
              }}
              className={
                puzzle.includes(i)
                  ? 'placed'
                  : ''
              }
              disabled={puzzle.includes(i)}
              onClick={() => placePuzzlePiece(i)}
              aria-label={`Place puzzle piece ${i + 1}`}
              type="button"
            >
              {puzzle.includes(i)
                ? 'placed'
                : `piece ${i + 1}`}
            </button>

          ))}

        </div>

      </div>

      {puzzleComplete && (
        <div className="puzzle-complete">

          <Sparkles size={18} />

          <div>
            <strong>Memory complete! ❤️</strong>

            <p>
              {puzzleRound < 2
                ? 'Beautiful! You put this memory back together.'
                : 'You found all three memories. Every piece belongs to the story.'}
            </p>
          </div>

        </div>
      )}

      <button
        className="room-back-button puzzle-back"
        onClick={() => scrollTo('story')}
        type="button"
      >
        <ChevronLeft size={15} />
        back to memories
      </button>

    </section>
    <section className="chapter bedroom-section" id="bedroom"><div className="room-header"><div><p className="chapter-kicker">bonus level · childhood bedroom</p><h2>The room where<br /><em>it all happened.</em></h2></div><button className="room-back-button" onClick={() => scrollTo('story')}><ChevronLeft size={15} /> back to memories</button></div><p className="section-intro">Tap the objects. They have been holding sibling secrets for years.</p><div className="bedroom-scene"><button aria-label="Open pillow fort secret" className="room-object pillow" onClick={() => setBedroom(true)}>pillow fort</button><button aria-label="Turn diary page" className="room-object diary-object" onClick={() => setDiaryPage((diaryPage + 1) % 6)}>old diary</button><button aria-label={playing ? 'Pause music player' : 'Play music player'} className="room-object music-object" onClick={() => setPlaying(!playing)}>music player</button><button aria-label="Open gift box" className="room-object gift-object" onClick={() => setGiftOpen(!giftOpen)}>gift box</button></div>{bedroom && <div className="scene-popover"><strong>pillow fort secret</strong><span>Every “I am not hungry” was actually a snack negotiation.</span><button className="secondary-button" onClick={() => setBedroom(false)}>close secret</button></div>}<div className="gift-reveal"><button className="gift-box" onClick={() => setGiftOpen(!giftOpen)} aria-expanded={giftOpen}><span className={giftOpen ? 'gift-lid open' : ''}>gift</span><span className="gift-ribbon" /></button>{giftOpen && <div className="gift-message"><Sparkles size={18} /><strong>You found the emergency sibling kit.</strong><span>one hug, two snacks, unlimited backup.</span></div>}</div></section>
    <section className="chapter centered" id="chaos"><p className="chapter-kicker">chapter two · sibling olympics</p><h2>Tiny games,<br /><em>huge allegations.</em></h2><p className="section-intro">Four questions. No prizes. Except bragging rights and lifelong blackmail material.</p><div className="game-card"><div className="quiz-progress"><span>game {game + 1} of 4</span><span>{'●'.repeat(game + 1)}{'○'.repeat(3 - game)}</span></div><h3>{games[game][0]}</h3><p>{games[game][1]}</p><div className="quiz-options">{['Obviously you', 'Obviously me', 'Both, be serious'].map(x => <button key={x} onClick={() => { if (game < 3) setGame(game + 1); else setGameDone(true) }}>{x}</button>)}</div>{gameDone && <p className="quiz-result">Congratulations! You officially know your annoying sibling too well.</p>}</div></section>
    <section className="chapter arcade-section" id="arcade"><p className="chapter-kicker">bonus level · sister arcade</p><h2>Play the memories,<br /><em>not just scroll them.</em></h2><div className="arcade-grid"><article className="arcade-card quiz-card"><span className="tiny-label">who knows brother better?</span><h3>Quiz duel</h3><p>Who is secretly the softie?</p><div className="choice-row"><button onClick={() => { setQuizScore(quizScore + 1); setGameDone(true) }}>Obviously me</button><button onClick={() => { setQuizScore(Math.max(0, quizScore)); setGameDone(true) }}>My brother</button></div>{gameDone && <strong>{quizScore ? 'Correct. Your confidence is evidence.' : 'Suspicious answer. The court is reviewing.'}</strong>}</article><article className="arcade-card guess-card"><span className="tiny-label">guess the memory</span><h3>Blurred evidence</h3><div className={`guess-image ${guessRevealed ? 'revealed' : ''}`}><img src={memories[2].src} alt="Mystery sibling memory" /></div><button className="secondary-button" onClick={() => setGuessRevealed(!guessRevealed)}>{guessRevealed ? 'Hide it again' : 'Reveal memory'}</button><p>{guessRevealed ? memories[2].caption : 'Was it loud, funny, or both?'}</p></article><article className="arcade-card match-card"><span className="tiny-label">sibling memory match</span><h3>Flip the memories</h3><div className="match-grid">{matchCards.map((value, index) => <button key={index} className={matchFlipped.includes(index) ? 'flipped' : ''} onClick={() => setMatchFlipped([...matchFlipped, index])}>{matchFlipped.includes(index) ? <img src={memories[value].src} alt="Matched memory" /> : '?'}</button>)}</div><small>{matchFlipped.length >= 6 ? 'Secret unlocked: you are my forever teammate.' : `${matchFlipped.length}/6 cards revealed`}</small></article><article className="arcade-card hearts-card"><span className="tiny-label">catch the hearts</span><h3>Catch 10 tiny reminders</h3><p>Every tap is something I should say more often.</p><button className="heart-catcher" onClick={() => setCaughtHearts(Math.min(10, caughtHearts + 1))}><Heart fill="currentColor" size={30} /></button><strong>{caughtHearts}/10 {caughtHearts >= 10 ? 'You are loved. Always.' : ''}</strong></article><article className="arcade-card roast-card"><span className="tiny-label">sibling roast generator</span><h3>Roast my Sibling </h3><button className="secondary-button" onClick={() => setRoast(roastLines[Math.floor(Math.random() * roastLines.length)])}>generate roast</button><p>{roast || 'Press the button for affectionate evidence.'}</p></article><article className="arcade-card envelopes-card"><span className="tiny-label">open when</span><h3>Three tiny letters</h3><div className="envelope-row">{['sad', 'missing childhood', 'needing me'].map((label, index) => <button key={label} onClick={() => setOpenWhen(index)}>{openWhen === index ? openLetters[index] : `Open when ${label}`}</button>)}</div></article><article className="arcade-card shayari-card"><span className="tiny-label">shayari roulette</span><h3>Mere dil se ek aur</h3><p lang="hi">{shayaris[shayari]}</p><button className="secondary-button" onClick={() => setShayari((shayari + 1) % shayaris.length)}>another shayari</button></article><article className="arcade-card room-card"><span className="tiny-label">childhood room</span><h3>Click a little world</h3><div className="room-mini"><button onClick={() => setRoomNote('The pillow fort was never just a fort. It was headquarters.')}>pillow</button><button onClick={() => setRoomNote('The diary says: keep laughing, even after the dramatic fights.')}>diary</button><button onClick={() => { setMusicMode(true); setPlaying(true); setRoomNote('Music memory mode is on. Watch the memories change.') }}>headphones</button></div><p>{roomNote || 'Pick an object to discover a secret.'}</p></article></div></section><section className="chapter scrapbook-section" id="memories"><div className="section-heading"><div><p className="chapter-kicker">chapter three · evidence folder</p><h2>Our greatest hits.</h2></div><p>Proof that the best memories are usually a little blurry, slightly loud, and never solo.</p></div><div className="filter-row">{['all', 'soft', 'chaos', 'funny'].map(item => <button className={filter === item ? 'active' : ''} key={item} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="memory-carousel" aria-label="Selected Raksha Bandhan memories"><div className="carousel-copy"><span className="tiny-label">featured memory carousel</span><h3>{carouselMemory.caption}</h3><p>{carouselMemory.detail}</p><small>{carouselMemory.year}</small></div><div className="carousel-frame"><img src={carouselMemory.src} alt={carouselMemory.caption} /><button className="carousel-arrow carousel-prev" onClick={() => setCarouselIndex((carouselIndex + carouselMemories.length - 1) % carouselMemories.length)} aria-label="Previous featured memory"><ChevronLeft size={18} /></button><button className="carousel-arrow carousel-next" onClick={() => setCarouselIndex((carouselIndex + 1) % carouselMemories.length)} aria-label="Next featured memory"><ChevronRight size={18} /></button></div><div className="carousel-dots">{carouselMemories.map((memory, index) => <button key={memory.src} className={index === carouselIndex ? 'active' : ''} onClick={() => setCarouselIndex(index)} aria-label={`Show featured memory ${index + 1}`} />)}</div></div><div className="memory-grid">{filtered.map((memory) => { const index = memories.indexOf(memory); return <button className={`memory-card tilt-${index % 3}`} key={memory.src} onClick={() => setSelected(index)}><img src={memory.src} alt={memory.caption} loading="lazy" /><span>{memory.caption}</span><small>{memory.year}</small></button> })}</div><div className="audio-note"><FileText size={16} /><span>There is also a voice note in the top-right player. Tap play when you need a sibling soundtrack.</span></div></section>
    <section className="chapter diary-section"><div className="diary-book"><p className="chapter-kicker">private diary · page {diaryPage + 1} of 6</p><h2>{['Dear diary,', 'The first fight', 'The secret snack', 'The emergency call', 'The growing-up bit', 'Always us'][diaryPage]}</h2><p>{['Today I realised that annoying you is basically my favourite hobby.', 'We fought over the remote and then shared the same blanket. Typical.', 'No one can know how many fries disappeared before dinner.', 'When the world feels loud, you are still the person I call first.', 'We got taller, busier, and somehow even more ridiculous.', 'If everything changes, this part never will: I am on your team.'][diaryPage]}</p><div className="diary-actions"><button onClick={() => setDiaryPage((diaryPage + 5) % 6)} aria-label="Previous diary page"><ChevronLeft size={17} /></button><button onClick={() => setDiaryPage((diaryPage + 1) % 6)} aria-label="Next diary page"><ChevronRight size={17} /></button></div></div></section>
    <section className="chapter constellation-section"><p className="chapter-kicker">the sibling constellation</p><h2>Seven stars.<br /><em>One orbit.</em></h2><p className="section-intro">Tap a star to open a memory from our little universe.</p><div className="constellation">{[0, 4, 8, 11, 13, 15, 2].map((memoryIndex, i) => <button key={i} className={`star star-${i}`} onClick={() => setConstellation(memoryIndex)} aria-label={`Open constellation memory ${i + 1}`}><Sparkles size={14} /></button>)}</div>{constellation !== null && <div className="constellation-note"><button onClick={() => setConstellation(null)} aria-label="Close constellation memory"><X size={16} /></button><img src={memories[constellation].src} alt={memories[constellation].caption} /><p>{memories[constellation].caption}</p></div>}</section>
    <section className="chapter universe-section" id="universe"><p className="chapter-kicker">the family universe · new discoveries</p><h2>Everything we are,<br /><em>in one little universe.</em></h2><div className="universe-tabs">{['planets', 'time machine', 'tickets', 'chat', 'call'].map(tab => <button className={universeTab === tab ? 'active' : ''} key={tab} onClick={() => setUniverseTab(tab)}>{tab}</button>)}</div>{universeTab === 'planets' && <div className="universe-panel"><div className="planet-orbit"><button className="planet planet-brother" onClick={() => setBadge([...new Set([...badge, 'brother'])])}>brother</button><button className="planet planet-sister" onClick={() => setBadge([...new Set([...badge, 'sister'])])}>sister</button><div className="planet-core">family<br />always</div></div><p>Tap a planet to unlock a badge. {badge.length ? `Unlocked: ${badge.join(' + ')}.` : 'Your orbit is still loading.'}</p></div>}{universeTab === 'time machine' && <div className="universe-panel time-machine"><div className="time-photo"><img src={memories[timeEra % memories.length].src} alt={memories[timeEra % memories.length].caption} /></div><div><span className="tiny-label">{['little us', 'growing up', 'today'][timeEra % 3]}</span><h3>{memories[timeEra % memories.length].caption}</h3><p>{memories[timeEra % memories.length].detail}</p><button className="primary-button" onClick={() => setTimeEra((timeEra + 1) % memories.length)}>travel forward</button></div></div>}{universeTab === 'tickets' && <div className="universe-panel ticket-panel"><div className="ticket-strip">{memories.slice(0, 6).map((memory, index) => <button key={memory.src} className={ticket === index ? 'selected' : ''} onClick={() => setTicket(index)}><img src={memory.src} alt="Memory ticket" /><span>memory {index + 1}</span></button>)}</div><button className="primary-button" onClick={() => setSelected(ticket)}>open cinema ticket</button><p>One ticket. One memory. Unlimited replays.</p></div>}{universeTab === 'chat' && <div className="universe-panel chat-panel"><div className="chat-bubbles">{chat.map((line, index) => <p key={index} className={index % 2 ? 'incoming' : 'outgoing'}>{line}</p>)}</div><div className="chat-actions">{['I miss you', 'Send snacks', 'Love you, sis'].map(line => <button key={line} onClick={() => setChat([...chat, line])}>{line}</button>)}</div></div>}{universeTab === 'call' && <div className="universe-panel call-panel"><div className="call-avatar">sis</div><h3>{call ? 'Connected to your favourite chaos' : 'Incoming sibling call'}</h3><p>{call ? 'Talk for as long as you need.' : 'The decline button is suspiciously difficult to catch.'}</p><button className="primary-button" onClick={() => setCall(true)}>{call ? 'answering...' : 'answer call'}</button><button className="decline-call" onClick={() => setCall(false)}>decline</button></div>}<div className="universe-extras"><article><span className="tiny-label">memory puzzle</span><h3>Build the bond</h3><div className="puzzle-row">{[0, 1, 2].map(piece => <button key={piece} className={puzzle.includes(piece) ? 'placed' : ''} onClick={() => setPuzzle([...new Set([...puzzle, piece])])}>{puzzle.includes(piece) ? <img src={memories[piece].src} alt="Puzzle piece" /> : `piece ${piece + 1}`}</button>)}</div><p>{puzzle.length === 3 ? 'Puzzle complete. You fit together, obviously.' : 'Tap each piece to reveal the memory.'}</p></article><article><span className="tiny-label">virtual hug</span><h3>Send a hug</h3><button className={`hug-button ${hug ? 'hugged' : ''}`} onClick={() => setHug(!hug)}>{hug ? 'hug delivered' : 'press and hold the love'}</button><p>{hug ? 'You can keep this one forever.' : 'No awkward explanation needed.'}</p></article><article><span className="tiny-label">sister edition · magic 8</span><h3>Ask the universe</h3><button className="magic-ball" onClick={() => setWishText(['Yes, but bring snacks.', 'Absolutely. I already knew.', 'Ask again after the fight.'][Math.floor(Math.random() * 3)])}>8</button><p>{wishText || 'Tap the ball for a sister answer.'}</p></article></div><div className="universe-counters"><strong>∞</strong><span>fights</span><strong>∞</strong><span>laughs</span><strong>∞</strong><span>love</span></div></section><section className="chapter bond-tree-section" id="bond-tree"><p className="chapter-kicker">the tree of our bond</p><h2>Watch our bond<br /><em>grow into forever.</em></h2><p className="tree-intro">Explore the memories around the tree. Every discovery adds another piece of love.</p><div className={`bond-tree ${treeDiscoveries.length === memories.length ? 'fully-grown' : ''}`}><div className="tree-crown"><span className="tree-heart">♥</span><span className="tree-star">✦</span><span className="tree-flower flower-one">✿</span><span className="tree-flower flower-two">✿</span>{memories.map((memory, index) => <button key={memory.src} className={`hanging-memory memory-${index % 6}`} onClick={() => { setTreePhoto(index); setTreeDiscoveries([...new Set([...treeDiscoveries, index])]) }} aria-label={`Discover ${memory.caption}`}><img src={memory.src} alt={memory.caption} /></button>)}</div><div className="tree-trunk"><span>siblings</span></div><div className="tree-roots"><i /><i /><i /></div></div><div className="tree-progress"><span>{treeDiscoveries.length}/{memories.length} memories discovered</span><div><b style={{ width: `${Math.max(8, treeDiscoveries.length / memories.length * 100)}%` }} /></div></div>{treeDiscoveries.length === memories.length && <div className="tree-reveal"><Sparkles size={20} /><h3>Some bonds are made of memories.</h3><p>Ours is made of laughter, arguments, late-night talks, shared secrets, and all the moments that shaped us. Growing up with you has been one of my greatest blessings.</p><div className="heart-tree">♥<span>♥</span><span>♥</span><span>♥</span></div><button className="gift-box-button" onClick={() => { setTreeGift(true); setForever(true) }}><span>□</span>{treeGift ? 'opened — our forever gift' : 'open the final gift'}</button></div>}{treePhoto !== null && <div className="tree-photo-modal" role="dialog" aria-label="Tree memory preview" onClick={() => setTreePhoto(null)}><div onClick={event => event.stopPropagation()}><button className="modal-close" onClick={() => setTreePhoto(null)} aria-label="Close memory"><X size={16} /></button><img src={memories[treePhoto].src} alt={memories[treePhoto].caption} /><h3>{memories[treePhoto].caption}</h3><p>{memories[treePhoto].detail}</p></div></div>}</section><section className="chapter cinematic-section" id="cinematic"><p className="chapter-kicker">two little time capsules</p><h2>Open a memory<br /><em>from another tomorrow.</em></h2><div className="cinematic-choice"><button className={cinematicMode === 'letter' ? 'active' : ''} onClick={() => { setCinematicMode('letter'); setLetterStep(0) }}><FileText size={20} /><span>letter from the future</span></button><button className={cinematicMode === 'movie' ? 'active' : ''} onClick={() => { setCinematicMode('movie'); setMovieStep(0); setMoviePlaying(false) }}><Play size={20} /><span>our life · a mini movie</span></button></div>{cinematicMode === 'letter' && <div className={`future-letter letter-step-${letterStep}`}><div className="letter-sky"><span>✦</span><span>✧</span><span>✦</span><span>✧</span></div>{letterStep === 0 && <div className="envelope-card"><div className="envelope-icon">✉</div><span className="tiny-label">sealed in 2046</span><h3>For my favourite sibling</h3><p>A little note from the future, where we are still laughing at the same jokes.</p><button className="primary-button" onClick={() => setLetterStep(1)}>open the envelope</button></div>}{letterStep === 1 && <div className="letter-paper"><span className="tiny-label">somewhere in the future</span><h3>Dear you,</h3><p>I hope you know that every ordinary day we shared became one of the extraordinary parts of my life.</p><p>We grew up. We changed. We argued about tiny things and still found our way back to each other.</p><p className="signature">Always your sibling,<br /><em>me, from forever</em></p><button className="primary-button" onClick={() => setLetterStep(2)}>turn the page</button></div>}{letterStep === 2 && <div className="letter-fade"><span className="tiny-label">the last line</span><h3>Some bonds do not need a time machine.</h3><p>They are already there, in every laugh, every fight, and every “come here.”</p><button className="primary-button" onClick={() => { setCinematicMode(null) }}>reveal the gift</button></div>}</div>}{cinematicMode === 'movie' && <div className="mini-movie"><div className="movie-screen"><img src={memories[movieStep % memories.length].src} alt={memories[movieStep % memories.length].caption} /><div className="movie-caption"><span>{['scene one · little us', 'scene two · tiny chaos', 'scene three · the growing years', 'scene four · still us', 'scene five · forever'][movieStep % 5]}</span><h3>{memories[movieStep % memories.length].caption}</h3><p>{memories[movieStep % memories.length].detail}</p></div></div><div className="movie-controls"><button aria-label="Previous scene" onClick={() => setMovieStep(Math.max(0, movieStep - 1))}><ChevronLeft size={18} /></button><div><b>{movieStep + 1}</b><span> / {Math.min(5, memories.length)}</span></div><button aria-label={moviePlaying ? 'Pause movie' : 'Play movie'} onClick={() => setMoviePlaying(!moviePlaying)}>{moviePlaying ? <Pause size={18} /> : <Play size={18} />}</button><button aria-label="Next scene" onClick={() => setMovieStep(Math.min(4, movieStep + 1))}><ChevronRight size={18} /></button></div><div className="movie-progress"><b style={{ width: `${(movieStep + 1) * 20}%` }} /></div><p className="movie-ending">{movieStep === 4 ? 'to be continued — in every tomorrow' : 'A five-scene story, starring us.'}</p>{movieStep === 4 && <button className="primary-button">continue to the gift</button>}</div>}</section><section className="chapter pause-section centered"><p className="chapter-kicker">a quiet little pause</p><h2>Put the phone down<br /><em>for ten seconds.</em></h2><button className="primary-button" onClick={() => setPause(!pause)}>{pause ? 'okay, come back' : 'take the pause'}</button>{pause && <p className="pause-message">Breathe in. Breathe out. Now remember: somewhere in the world, your sibling is probably thinking about stealing your food.</p>}</section>
    <section className="chapter treasure-section centered"><p className="chapter-kicker">secret treasure hunt</p><h2>Find the hidden<br /><em>seven hearts.</em></h2><p className="section-intro">They are hiding around this page. Each one unlocks a word.</p><div className="treasure-progress">{hearts.length}/7 found <span>{hearts.map((_, i) => <b key={i}>{['YOU', 'ARE', 'MY', 'FOREVER', 'LITTLE', 'SISTER', '♥'][i]}</b>)}</span></div>{hearts.length === 7 && <div className="secret-message"><Sparkles /><h3>You unlocked the secret message.</h3><p>Whatever the distance, you are my forever little sister.</p></div>}</section>
    <section className="chapter split-section"><div className="letter-paper"><p className="chapter-kicker">chapter four · classified</p><h2>Things I will<br /><em>never say aloud.</em></h2><p>Thank you for being my emergency contact, unpaid therapist, favourite rival, and the only person who knows exactly how weird this family is.</p><p>Life with you is my favourite kind of noise. I hope you always know: no matter how far, how busy, or how dramatic — you have me.</p><button className="text-button" onClick={() => setSecret(!secret)}>{secret ? 'you found it' : 'tap for the hidden line'} <Heart size={15} fill="currentColor" /></button>{secret && <p className="hidden-line">I love you more than the last piece of cake. Almost.</p>}</div><div className="rules-card"><span className="tiny-label">official sibling rules</span><h3>Rule no. 01</h3><p>We can fight each other all day.</p><hr /><h3>Rule no. 02</h3><p>But if anyone else tries it, they answer to both of us.</p><div className="rule-seal">approved<br />by us</div></div></section>
    <section className="chapter roast-section"><p className="chapter-kicker">sibling roast menu</p><h2>Love, served<br /><em>with extra spice.</em></h2><div className="roast-grid">{['You are 10% chaos and 90% “mummy said yes.”', 'Your gift wishlist has its own postal code.', 'You borrow my things and return them emotionally changed.', 'You are impossible to explain and easy to love.'].map((roast, i) => <article key={i}><span>roast no. 0{i + 1}</span><p>{roast}</p></article>)}</div></section>
    <section className="chapter wishes-section centered"><p className="chapter-kicker">five wishes for you</p><h2>Click the stars<br /><em>one by one.</em></h2><div className="wish-row">{['joy', 'courage', 'adventures', 'soft days', 'my promise'].map((label, i) => <button key={label} className={wish >= i ? 'lit' : ''} onClick={() => setWish(Math.max(wish, i + 1))} aria-label={`Wish for ${label}`}><Sparkles size={18} /><span>{label}</span></button>)}</div>{wish === 5 && <div className="promise-note">My promise: I will keep annoying you, defending you, and showing up for you. Always.</div>}</section>
    <section className="chapter quote-section centered">
      <p className="chapter-kicker">
        chapter five · a little poetry
      </p>

      <div className="shayari-card">
        <div className="shayari-decoration top">
          ✦
        </div>

        <Sparkles className="shayari-sparkle sparkle-left" size={18} />

        <div className="shayari-heart">♡</div>

        <p className="shayari-title">
          For my beautiful sister
        </p>

        <p className="shayari-text">
          Rishta hai tumse kuch aisa,
          <br />
          jaise dhoop aur chhaanv...
          <br /><br />

          Ladte hain,
          <br />
          hanste hain,
          <br />
          roothte hain,
          <br />
          manaate hain...
          <br /><br />

          Phir bhi,
          <br />

          <span className="shayari-highlight">
            ek doosre ke bina adhure hain.
          </span>
        </p>

        <Sparkles className="shayari-sparkle sparkle-right" size={18} />

        <div className="shayari-line">
          <span></span>
          <span>♡</span>
          <span></span>
        </div>

        <p className="shayari-ending">
          “Kuch rishte lafzon se nahi,
          <br />
          dil se likhe jaate hain.”
        </p>

        <div className="shayari-decoration bottom">
          ✦
        </div>
      </div>
    </section>
    <section className="chapter court-section" id="finale"><div className="court-copy"><p className="chapter-kicker">final chapter · sibling court</p><h2>The people vs.<br /><em>you.</em></h2><p>Charges include: <strong>{charge}</strong>. The court has reviewed 27 memories and is emotionally compromised.</p><div className="court-actions"><button className="primary-button" onClick={() => { setCourtStep((courtStep + 1) % 4); setVerdict(true) }}><Gavel size={16} /> present next charge</button><button className="run-button" onClick={() => setCourtStep((courtStep + 1) % 4)}>I am innocent</button></div>{verdict && <div className="verdict-card"><span className="stamp">CASE CLOSED</span><h3>Verdict: guilty of being my favourite person.</h3><p>Sentence: unlimited teasing, emergency snacks, and one lifetime of having my back.</p><button className="primary-button" onClick={() => setVerdict(false)}>appeal with a hug</button></div>}</div><div className="court-image"><img src={memories[(courtStep + 2) % memories.length].src} alt="Funny sibling court evidence" /></div></section>
    <section className="chapter machine-section centered">
      <p className="chapter-kicker">the memory machine</p>

      <h2>
        Take me
        <br />
        <em>somewhere.</em>
      </h2>

      <p className="section-intro">
        No itinerary. No destination. Just press the button and let a
        little piece of us find you.
      </p>

      <button
        className={`primary-button memory-machine-button ${machine !== null ? "machine-active" : ""
          }`}
        onClick={() =>
          setMachine(Math.floor(Math.random() * memories.length))
        }
      >
        <Sparkles size={16} />
        {machine === null ? "take me somewhere" : "take me somewhere else"}
      </button>

      {machine !== null && (
        <div className="memory-portal">

          {/* travelling animation */}
          <div className="memory-stars">
            <span>✦</span>
            <span>✧</span>
            <span>✦</span>
            <span>⋆</span>
            <span>✧</span>
            <span>✦</span>
          </div>

          <div className="portal-ring">
            <div className="portal-inner">
              <Sparkles size={22} />
              <span>destination found</span>
            </div>
          </div>

          <p className="tiny-label">
            ✦ you have been transported to memory #{machine + 1}
          </p>

          <div className="memory-destination">
            <span>📍</span>
            <em>
              somewhere in our little universe
            </em>
          </div>

          <div className="memory-photo-wrap">
            <div className="memory-photo-glow" />

            <img
              src={memories[machine].src}
              alt={memories[machine].caption}
              className="memory-machine-photo"
            />

            <div className="photo-stamp">
              OUR MEMORY
            </div>
          </div>

          <h3>{memories[machine].caption}</h3>

          <p className="memory-machine-detail">
            {memories[machine].detail}
          </p>

          <div className="memory-secret">
            <Sparkles size={14} />
            <span>
              Some places exist only because we remember them.
            </span>
          </div>

          <button
            className="text-button"
            onClick={() =>
              setMachine(Math.floor(Math.random() * memories.length))
            }
          >
            take me somewhere else
            <ChevronRight size={15} />
          </button>
        </div>
      )}
    </section>
    <section className="chapter memory-counter centered"><p className="chapter-kicker">the official count</p><h2>Our little<br /><em>universe.</em></h2><div className="counter-grid">{[['∞', 'memories'], ['1', 'sister'], ['1', 'brother'], ['∞', 'fights'], ['∞', 'laughs'], ['∞', 'love']].map(([number, label]) => <div key={label}><strong>{number}</strong><span>{label}</span></div>)}</div></section>

    <section className="centered sister-final-section">

      <div className="sister-stars">
        ✦　·　✧　·　✦
      </div>

      <p>People grow up.</p>
      <p>Places change.</p>
      <p>Life moves on.</p>

      <div className="sister-divider">
        <span></span>
        <Heart size={14} fill="currentColor" />
        <span></span>
      </div>

      <h2>
        But some bonds stay.
      </h2>

      <h3>
        Forever my sister.
      </h3>

      <p className="sister-hint">
        I have one last thing to say...
      </p>

      <button
        className="primary-button sister-last-button"
        onClick={() => setPagalReveal(true)}
        type="button"
      >
        <Heart size={15} fill="currentColor" />
        one last thing
      </button>

      {pagalReveal && (
        <div className="pagal-reveal">

          <div className="pagal-emoji">
            🤣😂
          </div>

          <h4>
            You are pagal!
          </h4>

          <p>
            But unfortunately...
            <br />
            <span>
              you're my favourite pagal. ❤️
            </span>
          </p>

          <div className="pagal-sparkles">
            ✦　♡　✧　♡　✦
          </div>

        </div>
      )}

    </section>

    <section className="chapter reply-section centered"><p className="chapter-kicker">your turn now</p><h2>Okay, your<br /><em>turn.</em></h2><p className="section-intro">Choose your official response. No pressure, but I am watching.</p><div className="reply-grid">{['You are so annoying', 'I almost cried', 'Love you too', 'You are still stupid'].map(option => <button key={option} className={reply === option ? 'chosen' : ''} onClick={() => setReply(option)}>{option}</button>)}</div>{reply && <div className="reply-result">{reply === 'I almost cried' ? 'I knew it. Come here.' : reply === 'Love you too' ? 'Screenshotting this forever.' : reply === 'You are still stupid' ? 'And yet you stayed. That is love.' : 'Correct. I am your favourite annoyance.'}<button className="text-button" onClick={() => { setReply(''); scrollTo('top') }}>replay from the beginning <RotateCcw size={14} /></button></div>}</section>
    <section className="gift-gate chapter centered"><p className="chapter-kicker">the very last surprise</p><h2>One last<br /><em>gift.</em></h2><p className="section-intro">You made it all the way here. Now click the gift and let the celebration begin.</p><audio ref={finaleRef} src={finaleAudio} loop /> <button className="grand-gift" onClick={() => setForever(true)} aria-label="Open the final Raksha Bandhan gift"><span className="grand-gift-lid">open me</span><span className="grand-gift-body"><span className="grand-gift-ribbon" /></span></button><p className="gift-hint">tap the gift</p><button
      className="ultimate-gift-button"
      onClick={() => {
        setUltimateOpen(true);
        setVideoStarted(false);
        setVideoFinished(false);
      }}
      type="button"
    >
      <span className="ultimate-gift-glow"></span>

      <span className="ultimate-gift-icon">
        <Play size={17} fill="currentColor" />
      </span>

      <span className="ultimate-gift-content">
        <span className="ultimate-gift-label">
          one last surprise
        </span>

        <span className="ultimate-gift-title">
          Ultimate Video Gift
        </span>
      </span>

      <span className="ultimate-gift-arrow">
        →
      </span>

      <span className="ultimate-gift-sparkle sparkle-1">✦</span>
      <span className="ultimate-gift-sparkle sparkle-2">✧</span>
      <span className="ultimate-gift-sparkle sparkle-3">✦</span>
    </button></section>{(forever || ultimateOpen) && <div className="celebration" role="dialog" aria-modal="true" aria-label="Raksha Bandhan celebration"><button className="celebration-home" onClick={() => { setUltimateOpen(false); setVideoStarted(false); setVideoFinished(false);   setPlaying(false); scrollTo('top') }} aria-label="Return home"><RotateCcw size={15} /> return home</button>{ultimateOpen && <section className={`ultimate-video funny-theme ${videoStarted ? 'video-playing' : ''}`} aria-label="Ultimate final gift"><span className="comic-badge">WARNING: sibling nonsense</span><p className="chapter-kicker">the very ultimate gift</p>{!videoStarted && !videoFinished && <><h2>Wait…<br /><em>one last plot twist.</em></h2><p>After years of fights, stolen snacks, and dramatic eye rolls…<br /><strong>your brother presents: peak sibling comedy.</strong></p></>}{!videoStarted && !videoFinished && <button className="primary-button video-launch-button" onClick={() => { const video = document.querySelector('.ultimate-video video') as HTMLVideoElement | null; video?.play() }}><Play size={16} fill="currentColor" /> play my final gift</button>}<div className="video-frame"><video src={ultimateVideo} controls playsInline preload="metadata" poster="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/%F0%9F%98%8D-YvudOaL9nxbriWvWFMWMPwimiwD7kZ.jpeg" onPlay={() => { setVideoStarted(true); setPlaying(false) }} onEnded={() => setVideoFinished(true)} aria-label="A funny Raksha Bandhan message from your brother" /></div>{videoFinished && <div className="video-finished"><h3>Thank you for watching.</h3><p>And if you ever forget how much you mean to me… come back here.</p><p>This little world will always be waiting for you.</p><strong>Happy Raksha Bandhan, Sis.</strong><button className="secondary-button" onClick={() => { setVideoFinished(false); setVideoStarted(false) }}>replay final gift</button><button className="text-button" onClick={() => { setUltimateOpen(false); setVideoFinished(false); setVideoStarted(false) }}>back to one last gift</button></div>}</section>}<div className="celebration-sky"><span className="balloon b1" /><span className="balloon b2" /><span className="balloon b3" /><span className="balloon b4" /><span className="confetti c1" /><span className="confetti c2" /><span className="confetti c3" /><span className="confetti c4" /><span className="confetti c5" /><span className="burst burst-one" /><span className="burst burst-two" /><span className="flower-shower f1">✦</span><span className="flower-shower f2">✿</span><span className="flower-shower f3">✦</span><span className="flower-shower f4">✿</span></div><div className="floating-memory-universe">{memories.map((memory, i) => <img key={memory.src} className={`float-photo float-photo-${i % 8}`} src={memory.src} alt="" aria-hidden="true" loading="lazy" />)}</div><div className="celebration-lyrics"><span>Jivan ke dukho se</span><span>Yun darate nahi hai</span><span>Ek hazaron mein</span><span>Sari umar hame sang rehna hai</span></div><div className="celebration-content"><div className="celebration-diyas">•　·　•</div><p className="celebration-kicker">with all my love</p><h2>HAPPY<br /><em>RAKSHA BANDHAN</em></h2><h3>To You</h3><p>You are my favourite person to fight with 😊, laugh with, and love forever ❤️. No distance, no drama, no silly fight can change that.🥰 </p><div className="celebration-heart"><Heart size={30} fill="currentColor" /></div><span className="celebration-sign">— your forever annoying...</span><div className="celebration-actions"><button className="celebration-back" onClick={() => { scrollTo('memories') }}>back to memories</button></div></div></div>}
    <footer><span>made with too much love ❤️ & one shared brain cell</span><button onClick={() => scrollTo('top')} aria-label="Back to top"><RotateCcw size={15} /></button></footer>
    {selected !== null && <div className="lightbox" role="dialog" aria-modal="true" aria-label="Memory scene"><button className="close-lightbox" onClick={() => setSelected(null)} aria-label="Close image"><X /></button><button className="lightbox-arrow left" onClick={() => setSelected((selected - 1 + memories.length) % memories.length)} aria-label="Previous image"><ChevronLeft /></button><div className="memory-scene"><img src={memories[selected].src} alt={memories[selected].caption} /><p className="tiny-label">{memories[selected].year}</p><h3>{memories[selected].caption}</h3><p>{memories[selected].detail}</p><span className="scene-spark">♥</span></div><button className="lightbox-arrow right" onClick={() => setSelected((selected + 1) % memories.length)} aria-label="Next image"><ChevronRight /></button></div>}
  </main>
}
