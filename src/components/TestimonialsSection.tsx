import { useEffect, useState, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, VolumeX, Play } from "lucide-react";

interface YouTubePlayer {
  pauseVideo: () => void;
  playVideo: () => void;
  stopVideo: () => void;
  mute: () => void;
  unMute: () => void;
  destroy: () => void;
}

interface YouTubePlayerEvent {
  target: YouTubePlayer;
  data: number;
}

interface YouTubeNamespace {
  Player: new (
    element: HTMLElement,
    options: {
      videoId: string;
      width: string;
      height: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady: (event: YouTubePlayerEvent) => void;
        onStateChange: (event: YouTubePlayerEvent) => void;
      };
    }
  ) => YouTubePlayer;
  PlayerState: {
    PLAYING: number;
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT: YouTubeNamespace;
    onYouTubeIframeAPIReady: () => void;
  }
}

interface Testimonial {
  videoId: string;
  name: string;
  profession: string;
}

interface PlayerState {
  player: YouTubePlayer;
  isMuted: boolean;
  isPlaying: boolean;
}

const testimonials: Testimonial[] = [
  {
    videoId: "h-0DmlDpA4o",
    name: "Isuru Prabath",
    profession: "Pharmaceutical Professional",
  },
  {
    videoId: "3BeZ08bBo9o",
    name: "Gimhani Amodya",
    profession: "BSc Management Student",
  },
  {
    videoId: "xscyFIouk9o",
    name: "Sandiv Dissanayaka",
    profession: "Architecture Student",
  },
  {
    videoId: "4ZVW4XkAZek",
    name: "Bodhika Wickramanayake",
    profession: "Realtor",
  },
  {
    videoId: "8FhnAbAPxGM",
    name: "P.A.A. Abhisheka Pathiraja",
    profession: "Student",
  },
  {
    videoId: "cCN0XFvmzB8",
    name: "Natasha Wijerathna",
    profession: "Business Development Executive",
  },
];

const TestimonialsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [players, setPlayers] = useState<Map<number, PlayerState>>(new Map());
  const [currentPlayingIndex, setCurrentPlayingIndex] = useState<number>(-1);
  const [apiReady, setApiReady] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const playerRefs = useRef<Map<number, HTMLDivElement>>(new Map());
  const playersRef = useRef<Map<number, PlayerState>>(new Map());

  useEffect(() => {
    if (window.YT) {
      setApiReady(true);
      return;
    }

    const tag = document.createElement("script");
    tag.src = "https://www.youtube.com/iframe_api";
    tag.async = true;
    const firstScriptTag = document.getElementsByTagName("script")[0];
    firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

    window.onYouTubeIframeAPIReady = () => {
      setApiReady(true);
    };
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: "100px" }
    );

    const sectionNode = sectionRef.current;
    if (sectionNode) {
      observer.observe(sectionNode);
    }

    return () => {
      if (sectionNode) {
        observer.unobserve(sectionNode);
      }
    };
  }, []);

  useEffect(() => {
    if (!apiReady || !isVisible) return;

    const newPlayers = new Map<number, PlayerState>();
    const activePlayers = playersRef.current;

    testimonials.forEach((testimonial, index) => {
      const playerElement = playerRefs.current.get(index);
      if (!playerElement || activePlayers.has(index)) return;

      try {
        new window.YT.Player(playerElement, {
          videoId: testimonial.videoId,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 0,
            mute: 1,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            controls: 1,
            fs: 1,
            enablejsapi: 1,
            origin: window.location.origin,
            iv_load_policy: 3,
          },
          events: {
            onReady: (event: YouTubePlayerEvent) => {
              const playerState = {
                player: event.target,
                isMuted: true,
                isPlaying: false,
              };
              newPlayers.set(index, playerState);
              activePlayers.set(index, playerState);
              setPlayers(new Map(newPlayers));
            },
            onStateChange: (event: YouTubePlayerEvent) => {
              const isPlaying = event.data === window.YT.PlayerState.PLAYING;
              const playerState = activePlayers.get(index);
              
              if (playerState) {
                playerState.isPlaying = isPlaying;
                activePlayers.set(index, playerState);
                setPlayers(new Map(activePlayers));
              }

              if (isPlaying) {
                activePlayers.forEach((state, idx) => {
                  if (idx !== index && state.isPlaying) {
                    state.player.pauseVideo();
                  }
                });
                setCurrentPlayingIndex(index);
              }

              if (event.data === window.YT.PlayerState.ENDED) {
                event.target.stopVideo();
                setCurrentPlayingIndex(-1);
              }
            },
          },
        });
      } catch (error) {
        console.error(`Error initializing player ${index}:`, error);
      }
    });

    return () => {
      activePlayers.forEach((state) => {
        try {
          state.player?.destroy();
        } catch (error) {
          console.error("Error destroying player:", error);
        }
      });
      activePlayers.clear();
    };
  }, [apiReady, isVisible]);

  const toggleMute = (index: number) => {
    const playerState = playersRef.current.get(index);
    if (!playerState) return;

    playersRef.current.forEach((state, idx) => {
      if (idx !== index && state.isPlaying) {
        state.player.pauseVideo();
      }
    });

    if (playerState.isMuted) {
      playerState.player.unMute();
      playerState.isMuted = false;
      if (!playerState.isPlaying) {
        playerState.player.playVideo();
      }
    } else {
      playerState.player.mute();
      playerState.isMuted = true;
    }

    playersRef.current.set(index, playerState);
    setPlayers(new Map(playersRef.current));
  };

  const playVideo = (index: number) => {
    const playerState = playersRef.current.get(index);
    if (!playerState) return;

    playersRef.current.forEach((state, idx) => {
      if (idx !== index && state.isPlaying) {
        state.player.pauseVideo();
      }
    });

    playerState.player.playVideo();
  };

  return (
    <section
      ref={sectionRef}
      className="py-6 sm:py-12 md:py-16 bg-background"
      id="testimonials"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 sm:mb-12">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-3 sm:mb-4">
            Student Success Stories
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground font-body max-w-2xl mx-auto">
            Hear from graduates who transformed their careers
          </p>
          <p className="text-sm sm:text-base text-accent font-body mt-2">
            Tap any video to play • Tap speaker icon for sound
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-4 md:gap-6">
          {testimonials.map((testimonial, index) => {
            const playerState = players.get(index);
            const isMuted = playerState?.isMuted ?? true;
            const isPlaying = playerState?.isPlaying ?? false;

            return (
              <Card
                key={testimonial.videoId}
                className="overflow-hidden bg-card border-border hover:border-accent/50 transition-all duration-300"
              >
                <CardContent className="p-0">
                  <div className="relative aspect-video bg-muted">
                    <div
                      ref={(el) => {
                        if (el) playerRefs.current.set(index, el);
                      }}
                      id={`player-${index}`}
                      className="absolute inset-0"
                    />
                    
                    {!isPlaying && (
                      <button
                        onClick={() => playVideo(index)}
                        className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors z-10 group"
                        aria-label={`Play ${testimonial.name}'s testimonial`}
                      >
                        <div className="bg-accent rounded-full p-4 sm:p-6 group-hover:scale-110 transition-transform">
                          <Play className="w-6 h-6 sm:w-8 sm:h-8 text-black fill-black" />
                        </div>
                      </button>
                    )}

                    {isPlaying && (
                      <Button
                        onClick={() => toggleMute(index)}
                        variant="secondary"
                        size="icon"
                        className="absolute top-2 right-2 z-20 bg-black/70 hover:bg-black/90 text-white min-w-[44px] min-h-[44px]"
                        aria-label={isMuted ? "Unmute video" : "Mute video"}
                      >
                        {isMuted ? (
                          <VolumeX className="w-5 h-5" />
                        ) : (
                          <Volume2 className="w-5 h-5" />
                        )}
                      </Button>
                    )}
                  </div>

                  <div className="p-4 sm:p-6">
                    <h3 className="text-base sm:text-lg font-display font-semibold text-foreground mb-1">
                      {testimonial.name}
                    </h3>
                    <p className="text-sm sm:text-base text-muted-foreground font-body">
                      {testimonial.profession}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
